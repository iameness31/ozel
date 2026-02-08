const envelope = document.getElementById('envelope');
const paper = document.getElementById('paper');

envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  document.body.classList.add('dim'); // arka plan kararır

  setTimeout(() => {
    paper.classList.add('show-paper');
  }, 700);

  setTimeout(() => {
    envelope.classList.add('move-down');
  }, 1100);
});