// Resize test: a plain image map (coords never rescaled) and an SVG overlay.
// 100% is the image's natural 960px width, where both line up perfectly.
{
  const $ = s => document.querySelector(s);
  const size = $('#size');
  const setSize = () => {
    $('#size-out').textContent = size.value + '%';
    // Real pixel widths, even on phones: the .pan wrapper scrolls sideways when the image is wider than the screen.
    $('#raw').style.width = $('#vec').style.width = `${960 * size.value / 100}px`;
  };
  size.addEventListener('input', setSize);
  setSize();

  document.querySelectorAll('#raw-map area').forEach(a => {
    const box = $(`#raw .hs[data-id="${a.dataset.id}"]`);
    a.addEventListener('mouseenter', () => box.classList.add('hot'));
    a.addEventListener('mouseleave', () => box.classList.remove('hot'));
    a.addEventListener('click', e => { e.preventDefault(); $('#raw-hit').textContent = a.alt; });
  });
  document.querySelectorAll('#vec a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    $('#vec-hit').textContent = a.getAttribute('aria-label');
  }));
}
