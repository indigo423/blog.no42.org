// Copyright 2026 Ronny Trommer <ronny@no42.org>
// SPDX-License-Identifier: Apache-2.0
// Figure crosshair: reads the JSON block next to each SVG and shows values on hover or arrow keys.
// GEO must match chartlib.GEO.
(function () {
  var GEO = { padl: 52, padr: 14, w: 960 };
  document.querySelectorAll('.viz-plot').forEach(function (plot) {
    var cfgEl = plot.querySelector('script[type="application/json"]');
    if (!cfgEl) return;
    var cfg = JSON.parse(cfgEl.textContent);
    var svg = plot.querySelector('svg');
    var xline = plot.querySelector('.vx');
    var tip = plot.querySelector('.viz-tip');
    if (!svg || !xline || !tip || !cfg.lb) return;
    var np = cfg.n, idx = -1;
    function show(i) {
      idx = Math.max(0, Math.min(np - 1, i));
      var vx = GEO.padl + (GEO.w - GEO.padl - GEO.padr) * (np > 1 ? idx / (np - 1) : 0.5);
      xline.setAttribute('x1', vx); xline.setAttribute('x2', vx);
      xline.style.visibility = 'visible';
      while (tip.firstChild) tip.removeChild(tip.firstChild);
      var tt = document.createElement('div'); tt.className = 'tt'; tt.textContent = cfg.lb[idx]; tip.appendChild(tt);
      cfg.series.forEach(function (s) {
        var r = document.createElement('div'); r.className = 'tr';
        var k = document.createElement('i'); k.className = 's' + s.s; r.appendChild(k);
        var nm = document.createElement('span'); nm.textContent = s.n; r.appendChild(nm);
        var v = document.createElement('b');
        // ISO 80000-1, the same rule the renderer applies to the prose: en-US digits, then the
        // group commas become narrow no-break spaces. Locale-independent on purpose.
        v.textContent = Number(s.v[idx]).toLocaleString('en-US', { minimumFractionDigits: s.d, maximumFractionDigits: s.d }).replace(/,/g, '\u202f');
        r.appendChild(v); tip.appendChild(r);
      });
      tip.hidden = false;
      var rect = plot.getBoundingClientRect(), sx = rect.width / GEO.w, left = vx * sx + 12;
      if (left + tip.offsetWidth > rect.width - 4) left = vx * sx - tip.offsetWidth - 12;
      tip.style.left = Math.max(0, left) + 'px'; tip.style.top = '18px';
    }
    function hide() { tip.hidden = true; xline.style.visibility = 'hidden'; idx = -1; }
    plot.addEventListener('pointermove', function (ev) {
      var rect = svg.getBoundingClientRect();
      var gx = (ev.clientX - rect.left) / rect.width * GEO.w;
      var i = Math.round((gx - GEO.padl) / (GEO.w - GEO.padl - GEO.padr) * (np - 1));
      if (i < 0 || i > np - 1) { hide(); return; }
      show(i);
    });
    plot.addEventListener('pointerleave', hide);
    plot.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') { show(idx < 0 ? 0 : idx + 1); ev.preventDefault(); }
      else if (ev.key === 'ArrowLeft') { show(idx < 0 ? np - 1 : idx - 1); ev.preventDefault(); }
      else if (ev.key === 'Escape') { hide(); }
    });
    plot.addEventListener('blur', hide);
  });
})();
