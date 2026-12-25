/* LIGHT THE BRIDGE
   The bridge is a drawing with a row of circles ("bulbs") on top.
   About 20 times a second we ask the chosen show what color each bulb should be.

   A show is a small function that gets:
     p = where the bulb is, from 0 (left end) to 1 (right end)
     t = seconds since the show started
     i = the bulb's number
   and returns a color. To add a show, write one here and add a button
   with the same name in data-show. */
{
  // Blend two [red, green, blue] colors. amount 0 = all a, 1 = all b.
  const mix = (a, b, amount) => 'rgb(' + a.map((v, k) => Math.round(v + (b[k] - v) * amount)) + ')';
  const OFF = '#2b2e52';

  const shows = {
    // Blue and gold blocks that slide along the bridge
    marquette: (p, t) => Math.floor(p * 6 + 60 - t * 0.8) % 2 ? '#ffcc00' : '#3f7fd6',

    // A slow wave that blends from blue to green and back
    jci: (p, t) => mix([32, 110, 210], [80, 200, 120], (Math.sin(p * 9 - t * 1.6) + 1) / 2),

    // A white baseball flies across and turns the blue bridge gold behind it
    brewers: (p, t) => {
      const ball = (t * 0.35) % 1.5;                                      // goes past 1 so the gold holds a moment
      if (Math.abs(p - ball) < 0.035) return '#ffffff';
      return p < ball ? '#ffc52f' : '#2f62c9';
    },

    // Each bulb drifts between deep red and yellow at its own pace
    fire: (p, t, i) => {
      const heat = (Math.sin(t * 2.3 + i * 1.7) + Math.sin(t * 3.7 + i * 2.9) + 2) / 4;
      return mix([200, 30, 10], [255, 190, 50], heat);
    },

    // Fills from the left end to the right, going from cold blue to hot red
    thermometer: (p, t) => {
      const level = (t * 0.22) % 1.35;                                    // holds when full, then starts over
      if (p > level) return OFF;
      return p < 0.5 ? mix([70, 150, 255], [255, 210, 60], p * 2)
                     : mix([255, 210, 60], [255, 50, 40], p * 2 - 1);
    }
  };

  // Work out where the bulbs go: 21 along the arch and 25 along the road
  const spots = [];
  for (let n = 0; n <= 20; n++) {
    const a = n / 20;
    spots.push([-70 + 140 * a, -38 - 224 * a * (1 - a), 2.6]);            // same curve as the arch drawing
  }
  for (let x = -108; x <= 108; x += 9) spots.push([x, -38, 2.2]);

  // Draw one circle per spot, plus a copy in the water
  function addBulbs(group) {
    return spots.map(([x, y, r]) => {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r);
      return group.appendChild(c);
    });
  }
  const bulbs = addBulbs(document.getElementById('bulbs'));
  const mirror = addBulbs(document.getElementById('reflection'));

  const panel = document.querySelector('.shows');
  const pause = document.getElementById('pause');
  let show = 'marquette', time = 0, last = 0, onScreen = false;
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;  // start paused if they prefer less motion

  function paint() {
    spots.forEach(([x], i) => {
      const color = shows[show]((x + 108) / 216, time, i);
      bulbs[i].style.fill = mirror[i].style.fill = color;
    });
  }

  function choose(name) {
    show = name;
    time = playing ? 0 : 2.8;                                             // when paused, show a frame from mid-show
    panel.querySelectorAll('[data-show]').forEach(b => b.setAttribute('aria-pressed', b.dataset.show === name));
    paint();
  }

  panel.addEventListener('click', e => {
    if (e.target.dataset.show) choose(e.target.dataset.show);
    if (e.target === pause) {
      playing = !playing;
      pause.textContent = playing ? 'Pause' : 'Play';
    }
  });

  // Only animate while the bridge is on screen, to save battery
  new IntersectionObserver(seen => onScreen = seen[0].isIntersecting).observe(panel.parentNode);
  function tick(now) {
    if (now - last >= 50) {
      if (playing && onScreen) { time += Math.min(now - last, 100) / 1000; paint(); }
      last = now;
    }
    requestAnimationFrame(tick);
  }
  pause.textContent = playing ? 'Pause' : 'Play';
  choose(show);
  requestAnimationFrame(tick);
}
