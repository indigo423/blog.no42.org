/*
 * Copyright 2026 Ronny Trommer <ronny@no42.org>
 * SPDX-License-Identifier: CC-BY-NC-SA-4.0
 */

/* Motion for the about page: the career chart tooltip, the timeline filter and the
   build-up of the chart and the timelines when they scroll into view. Without this script the
   page shows everything in its final state. It also moves the close control of the story
   to the end of the text. */
(function () {
  'use strict';

  /* An open story hides its read more link, so the text reads on without a break.
     A show less link after the last paragraph closes it again. */
  document.querySelectorAll('.abt-story').forEach(function (story) {
    var summary = story.querySelector('summary');
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'abt-story-close';
    button.textContent = 'Show less';
    button.addEventListener('click', function () {
      story.open = false;
      summary.focus();
      summary.scrollIntoView({ block: 'center' });
    });
    story.appendChild(button);
    story.classList.add('abt-story-js');
  });

  var timelines = document.querySelectorAll('.abt-tl');
  var charts = document.querySelectorAll('.abt-career');
  if (!timelines.length && !charts.length) { return; }

  /* Colour at position t (0 to 1) on the violet to pink spine. */
  function mix(t) {
    var a = [79, 43, 196], m = [155, 54, 184], b = [229, 151, 181];
    var from = t < 0.5 ? a : m, to = t < 0.5 ? m : b, f = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    return 'rgb(' + from.map(function (v, i) { return Math.round(v + (to[i] - v) * f); }).join(',') + ')';
  }

  /* Lays out the visible entries of a timeline. Entries alternate left and right.
     Each entry draws its own piece of the spine: --abt-p and --abt-n are the
     colours where it meets its neighbours, --abt-a is the colour of its dot. */
  function layout(tl) {
    var evs = Array.prototype.filter.call(tl.querySelectorAll('.abt-ev'), function (ev) { return !ev.hidden; });
    var last = Math.max(evs.length - 1, 1);
    function at(i) { return mix(Math.min(Math.max(i, 0), last) / last); }
    evs.forEach(function (ev, i) {
      ev.classList.toggle('abt-l', i % 2 === 0);
      ev.classList.toggle('abt-r', i % 2 === 1);
      ev.classList.toggle('abt-first', i === 0);
      ev.classList.toggle('abt-last', i === evs.length - 1);
      ev.style.setProperty('--abt-p', at(i - 0.3));
      ev.style.setProperty('--abt-a', at(i));
      ev.style.setProperty('--abt-n', at(i + 0.7));
    });
  }

  timelines.forEach(function (tl) {
    layout(tl);

    /* The key in front of the timeline filters it to one category. */
    var legend = tl.previousElementSibling;
    if (!legend || !legend.classList.contains('abt-legend')) { return; }
    var buttons = legend.querySelectorAll('.abt-f');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var cat = button.dataset.cat;
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === button ? 'true' : 'false'); });
        tl.querySelectorAll('.abt-ev').forEach(function (ev) {
          ev.hidden = !!cat && !ev.classList.contains('abt-k-' + cat);
        });
        layout(tl);
      });
    });
    legend.hidden = false;
  });

  charts.forEach(function (chart) {
    var bars = chart.querySelectorAll('.abt-bar');
    var tip = chart.querySelector('.abt-tip');

    function show(bar) {
      var lane = bar.closest('.abt-lane');
      tip.style.setProperty('--abt-c', lane.style.getPropertyValue('--abt-c'));
      tip.textContent = '';
      [['abt-k', 'span', bar.dataset.lane], ['', 'b', bar.dataset.name], ['abt-y', 'span', bar.dataset.years], ['abt-d', 'span', bar.dataset.detail]].forEach(function (p) {
        var el = document.createElement(p[1]);
        if (p[0]) { el.className = p[0]; }
        el.textContent = p[2];
        tip.appendChild(el);
      });
      var cb = chart.getBoundingClientRect(), bb = bar.getBoundingClientRect();
      var mid = bb.left - cb.left + bb.width / 2;
      var left = Math.max(0, Math.min(cb.width - tip.offsetWidth, mid - tip.offsetWidth / 2));
      tip.style.left = left + 'px';
      tip.style.top = (bb.top - cb.top - tip.offsetHeight - 12) + 'px';
      tip.style.setProperty('--abt-ax', (mid - left) + 'px');
      tip.classList.add('abt-on');
    }

    function hide() { tip.classList.remove('abt-on'); }

    bars.forEach(function (bar, i) {
      bar.style.setProperty('--abt-i', i);
      bar.addEventListener('mouseenter', function () { show(bar); });
      bar.addEventListener('focus', function () { show(bar); });
      bar.addEventListener('mouseleave', hide);
      bar.addEventListener('blur', hide);
    });

    /* Once the bars have grown, drop the animation so the hover effect can take over. */
    if (bars.length) {
      bars[bars.length - 1].addEventListener('animationend', function () { chart.classList.add('abt-done'); });
    }
  });

  if (!('IntersectionObserver' in window)) { return; }

  /* Charts build once as a whole. Timeline entries build one by one as they scroll
     into view, so a long timeline never animates out of sight. */
  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) { return; }
      e.target.style.setProperty('--abt-s', n++);
      e.target.classList.add('abt-go');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  charts.forEach(function (chart) { chart.classList.add('abt-anim'); io.observe(chart); });
  timelines.forEach(function (tl) {
    tl.classList.add('abt-anim');
    tl.querySelectorAll('.abt-ev').forEach(function (ev) { io.observe(ev); });
  });
})();
