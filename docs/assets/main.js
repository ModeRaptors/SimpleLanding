(function () {
  'use strict';
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  var card = document.getElementById('video-card');
  var v = document.getElementById('hero-video');
  if (!card || !v) return;
  var mute = document.getElementById('vc-mute');
  var pp = document.getElementById('vc-pp');
  var big = document.getElementById('vc-big');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function sync() {
    var muted = v.muted || v.volume === 0;
    mute.setAttribute('aria-pressed', String(!muted));
    mute.setAttribute('aria-label', muted ? 'Unmute video' : 'Mute video');
    mute.querySelector('span').textContent = muted ? 'Unmute' : 'Mute';
    mute.querySelector('.i-muted').hidden = !muted;
    mute.querySelector('.i-sound').hidden = muted;
    pp.setAttribute('aria-pressed', String(!v.paused));
    pp.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
    pp.querySelector('span').textContent = v.paused ? 'Play' : 'Pause';
    pp.querySelector('.i-play').hidden = !v.paused;
    pp.querySelector('.i-pause').hidden = v.paused;
    card.classList.toggle('needs-play', v.paused && !v.ended && v.dataset.started !== '1' ? true : false);
  }
  function play() {
    var p = v.play();
    if (p && p.catch) p.catch(function () { v.dataset.started = '0'; sync(); });
  }
  v.addEventListener('playing', function () { v.dataset.started = '1'; sync(); });
  v.addEventListener('pause', sync);
  v.addEventListener('volumechange', sync);

  mute.addEventListener('click', function () {
    v.muted = !v.muted;
    if (!v.muted && v.volume === 0) v.volume = 1;
    if (v.paused) play();
    sync();
  });
  pp.addEventListener('click', function () { if (v.paused) play(); else v.pause(); });
  big.addEventListener('click', function () { play(); });

  if (reduce) { v.pause(); v.removeAttribute('autoplay'); card.classList.add('needs-play'); }
  else play();
  sync();
})();
