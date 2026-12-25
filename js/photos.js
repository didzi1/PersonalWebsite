/* PHOTO VIEWER
   Clicking a small preview opens the full photo and its caption (data-cap). */
{
  const box = document.getElementById('photo');
  const picture = box.querySelector('img');
  let set = [];      // the photos in the group that was clicked
  let current = 0;   // which one is showing

  function step(by) {
    current = (current + by + set.length) % set.length;                   // wraps around at either end
    const link = set[current];
    picture.src = link.href;
    picture.alt = link.querySelector('img').alt;
    box.querySelector('p').textContent = link.dataset.cap;
  }

  document.querySelectorAll('.thumbs a').forEach(link => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;                     // still allow "open in new tab"
    e.preventDefault();
    set = [...link.parentNode.children];
    current = set.indexOf(link);
    step(0);
    box.showModal();
  }));

  box.addEventListener('click', e => {
    const go = e.target.dataset.go;                                       // -1 = previous, 1 = next, 0 = close
    if (go === '0' || e.target === box) box.close();
    else if (go) step(Number(go));
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  addEventListener('hashchange', () => { if (box.open) box.close(); });
}
