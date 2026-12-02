/*
 * Copyright 2026 Ronny Trommer <ronny@no42.org>
 * SPDX-License-Identifier: CC-BY-NC-SA-4.0
 */

/* Draws drifting color waves behind the site header. The waves bend toward the pointer. */
(function () {
  'use strict';

  var header = document.querySelector('header');
  if (!header) return;
  var canvas = document.createElement('canvas');
  var ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.className = 'header-waves';
  canvas.setAttribute('aria-hidden', 'true');
  header.insertBefore(canvas, header.firstChild);

  /* Colors of static/images/nav-background.jpg, left to right. */
  var STOPS = ['#4f2bc4', '#7a2cc0', '#9b36b8', '#e597b5', '#cf63a6', '#a03bb0', '#7a2c9e'];
  var LAYERS = [
    { base: 0.30, amp: 26, k: 0.006, speed: 0.35, phase: 0.0, fill: 'rgba(79,43,196,0.38)' },
    { base: 0.45, amp: 22, k: 0.009, speed: -0.28, phase: 1.7, fill: 'rgba(255,255,255,0.10)' },
    { base: 0.58, amp: 30, k: 0.005, speed: 0.22, phase: 3.1, fill: 'rgba(122,44,192,0.40)' },
    { base: 0.72, amp: 18, k: 0.011, speed: -0.40, phase: 4.4, fill: 'rgba(255,255,255,0.08)' },
    { base: 0.86, amp: 16, k: 0.008, speed: 0.30, phase: 5.2, fill: 'rgba(29,31,56,0.35)' }
  ];

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var width = 0;
  var height = 0;
  var pointer = { x: 0, y: 0, on: false, pull: 0 };
  var inView = true;
  var frameId = 0;

  function draw(t) {
    var gradient = ctx.createLinearGradient(0, 0, width, 0);
    STOPS.forEach(function (color, i) {
      gradient.addColorStop(i / (STOPS.length - 1), color);
    });
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    LAYERS.forEach(function (layer, i) {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (var x = 0; x <= width + 6; x += 6) {
        var y = height * layer.base +
          layer.amp * Math.sin(x * layer.k + t * layer.speed + layer.phase) +
          layer.amp * 0.4 * Math.sin(x * layer.k * 2.3 - t * layer.speed * 1.6);
        var dx = x - pointer.x;
        var near = Math.exp(-dx * dx / (2 * 130 * 130));
        y += (pointer.y - y) * near * pointer.pull * (0.55 - i * 0.06);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = layer.fill;
      ctx.fill();
    });

    if (pointer.pull > 0.01) {
      var glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 160);
      glow.addColorStop(0, 'rgba(255,255,255,' + 0.22 * pointer.pull + ')');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function frame(ms) {
    pointer.pull += ((pointer.on ? 1 : 0) - pointer.pull) * 0.06;
    draw(ms / 1000);
    frameId = requestAnimationFrame(frame);
  }

  function update() {
    cancelAnimationFrame(frameId);
    if (still) {
      draw(0);
    } else if (inView && !document.hidden) {
      frameId = requestAnimationFrame(frame);
    }
  }

  function resize() {
    var ratio = window.devicePixelRatio || 1;
    width = header.clientWidth;
    height = header.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    update();
  }

  new ResizeObserver(resize).observe(header);

  if (still) return;

  new IntersectionObserver(function (entries) {
    inView = entries[entries.length - 1].isIntersecting;
    update();
  }).observe(header);
  document.addEventListener('visibilitychange', update);

  function follow(e) {
    var rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.on = true;
  }
  function release() {
    pointer.on = false;
  }
  var passive = { passive: true };
  header.addEventListener('pointerdown', follow, passive);
  header.addEventListener('pointermove', follow, passive);
  header.addEventListener('pointerleave', release, passive);
  header.addEventListener('pointercancel', release, passive);
  header.addEventListener('pointerup', function (e) {
    if (e.pointerType !== 'mouse') release();
  }, passive);
})();
