// The image map works without this file. It only adds three optional things:
// 1. rescales <area> coords whenever the image is not shown at its 960px size (see pitfall.html)
// 2. highlights the hotspot under the pointer or keyboard focus
// 3. powers the "Show areas" toggle
{
  const BASE_W = 960;
  const img = document.getElementById('solar-img');
  const areas = [...document.querySelectorAll('#solar-map area')];
  areas.forEach(a => a.dataset.coords = a.coords);

  const rescale = () => {
    const k = img.clientWidth / BASE_W;
    areas.forEach(a => {
      a.coords = a.dataset.coords.split(',').map(n => Math.round(n * k)).join(',');
    });
  };
  const ro = new ResizeObserver(rescale);
  ro.observe(img);

  const hot = (id, on) =>
    document.querySelector(`.overlay .hs[data-id="${id}"]`)?.classList.toggle('hot', on);
  areas.forEach(a => {
    const id = a.dataset.id;
    a.addEventListener('mouseenter', () => hot(id, true));
    a.addEventListener('mouseleave', () => hot(id, false));
    a.addEventListener('focus', () => hot(id, true));
    a.addEventListener('blur', () => hot(id, false));
  });
}

// "Show areas" toggle: outlines every hotspot.
document.getElementById('show').addEventListener('change', e =>
  document.getElementById('sky').classList.toggle('show', e.target.checked));
