// Optional local semantic retrieval. No question is sent to a remote inference service.
// Only model/library/supporting assets may be fetched, and only after explicit initialization.
const originalFetch=self.fetch.bind(self);
const allowedHost=host=>host==='cdn.jsdelivr.net'||host==='huggingface.co'||host.endsWith('.huggingface.co')||host==='hf.co'||host.endsWith('.hf.co');
self.fetch=(input,init={})=>{
  const raw=typeof input==='string'||input instanceof URL?String(input):input.url;
  const url=new URL(raw,self.location.href);
  const method=String(init.method||(typeof input==='object'&&input.method)||'GET').toUpperCase();
  if(url.protocol!=='https:'||!allowedHost(url.hostname)||!['GET','HEAD'].includes(method)||init.body!=null)throw new Error('Remote request not permitted');
  return originalFetch(input,{...init,credentials:'omit',referrerPolicy:'no-referrer'});
};
let encoder=null,index=null,queue=Promise.resolve(),lastPercent=-1;
async function encode(text){const output=await encoder(text,{pooling:'mean',normalize:true});const list=output.tolist();if(!Array.isArray(list))throw new Error('Invalid vector output');return list}
async function initialize(items){
  if(encoder||!Array.isArray(items)||items.length<1||items.length>240||items.some(s=>typeof s!=='string'||s.length>400))throw new Error('Invalid local index');
  postMessage({type:'progress',phase:'library'});
  const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js');
  env.allowLocalModels=false;env.allowRemoteModels=true;env.useBrowserCache=true;env.useFSCache=false;env.backends.onnx.wasm.numThreads=1;
  encoder=await pipeline('feature-extraction','Xenova/paraphrase-multilingual-MiniLM-L12-v2',{
    revision:'2c4055b12046f11709e9df2c122e59ffbdc2f900',dtype:'q8',device:'wasm',
    progress_callback:event=>{
      if(event.status==='progress'&&typeof event.file==='string'&&event.file.endsWith('.onnx')&&Number.isFinite(event.loaded)){
        const total=Number.isFinite(event.total)&&event.total>0?event.total:118308126;
        const percent=Math.max(0,Math.min(100,Math.floor(event.loaded/total*100)));
        if(percent!==lastPercent){lastPercent=percent;postMessage({type:'progress',phase:'model',percent})}
      }
    }
  });
  postMessage({type:'progress',phase:'index'});
  index=[];
  for(let i=0;i<items.length;i+=6)index.push(...await encode(items.slice(i,i+6)));
  if(index.length!==items.length||index.some(v=>!Array.isArray(v)||!v.length||v.some(x=>!Number.isFinite(x))))throw new Error('Invalid local index vectors');
  postMessage({type:'ready',items:index.length});
}
async function query(id,text){
  if(!encoder||!index||!Number.isSafeInteger(id)||typeof text!=='string'||text.length>240)throw new Error('Invalid local question');
  const [q]=await encode([text]);
  if(!Array.isArray(q)||q.length!==index[0]?.length||q.some(x=>!Number.isFinite(x)))throw new Error('Invalid question vector');
  const scores=index.map(v=>v.reduce((sum,n,i)=>sum+n*q[i],0));
  postMessage({type:'result',id,scores});
}
self.onmessage=({data})=>{
  queue=queue.then(async()=>{
    if(data?.type==='init')await initialize(data.items);
    else if(data?.type==='query')await query(data.id,data.text);
    else throw new Error('Invalid local message');
  }).catch(()=>postMessage({type:'error'}));
};
