const filters = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.project-grid .project');
function selectGroup(group) {
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.group === group));
  cards.forEach(card => {
    const category = ['opsagent','industrial-qa-lab','arenaai'].includes(card.id) ? 'ai' : 'tools';
    card.hidden = group !== 'all' && group !== category;
  });
}
filters.forEach(button => button.addEventListener('click', () => selectGroup(button.dataset.group)));
document.querySelectorAll('.orbit a').forEach(link => link.addEventListener('click', () => selectGroup('all')));
window.addEventListener('hashchange', () => {
  const match = [...cards].find(card => '#' + card.id === location.hash);
  if (match?.hidden) { selectGroup('all'); match.scrollIntoView(); }
});
