/* Odonto Vip — interações do site (desenho C3, 27/11).
   Menu do celular, «Qual unidade?», cabeçalho que fica sólido ao rolar, vídeo, aparição ao rolar e ano do rodapé. */
(function () {
  'use strict';
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ano no rodapé ---------- */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- cabeçalho: sólido ao rolar ---------- */
  var cab = document.getElementById('header');
  function aoRolar() { if (cab) cab.classList.toggle('rolou', window.scrollY > 40); }
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  /* ---------- menu do celular ---------- */
  var botaoMenu = cab && cab.querySelector('.menu');
  function fechaMenu() {
    if (!cab || !botaoMenu) return;
    cab.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu');
  }
  if (botaoMenu) {
    botaoMenu.addEventListener('click', function () {
      var aberto = cab.classList.toggle('aberto');
      botaoMenu.setAttribute('aria-expanded', String(aberto));
      botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
    cab.querySelectorAll('#menu a').forEach(function (a) { a.addEventListener('click', fechaMenu); });
    // fecha com Escape e tocando fora, como o «Qual unidade?»
    document.addEventListener('keydown', function (k) { if (k.key === 'Escape' && cab.classList.contains('aberto')) { fechaMenu(); botaoMenu.focus(); } });
    document.addEventListener('click', function (e) { if (cab.classList.contains('aberto') && !cab.contains(e.target)) fechaMenu(); });
  }

  /* ---------- «Qual unidade?»: todo botão de agendar sem unidade passa por aqui ---------- */
  var escolha = document.getElementById('escolha');
  var links = window.ODONTOVIP_WA || {};
  var volta = null;
  function fechaEscolha() {
    if (!escolha || escolha.hidden) return;
    escolha.hidden = true;
    document.body.classList.remove('sem-rolar');
    if (volta) volta.focus();
  }
  document.querySelectorAll('[data-escolher]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      if (!escolha) return;
      e.preventDefault();
      var motivo = b.getAttribute('data-escolher') || 'agendar';
      escolha.querySelectorAll('[data-unidade]').forEach(function (a) {
        var u = links[a.getAttribute('data-unidade')];
        if (u && u[motivo]) a.href = u[motivo];
      });
      volta = b;
      fechaMenu();
      escolha.hidden = false;
      document.body.classList.add('sem-rolar');
      var primeiro = escolha.querySelector('.contato-cl');
      if (primeiro) primeiro.focus();
    });
  });
  if (escolha) {
    escolha.querySelectorAll('[data-fechar]').forEach(function (x) { x.addEventListener('click', fechaEscolha); });
    escolha.querySelectorAll('.contato-cl').forEach(function (a) { a.addEventListener('click', function () { setTimeout(fechaEscolha, 300); }); });
    document.addEventListener('keydown', function (k) {
      if (escolha.hidden) return;
      if (k.key === 'Escape') fechaEscolha();
      if (k.key === 'Tab') {   // o foco fica dentro da caixa
        var f = escolha.querySelectorAll('a, button');
        var p = f[0], u = f[f.length - 1];
        if (k.shiftKey && document.activeElement === p) { k.preventDefault(); u.focus(); }
        else if (!k.shiftKey && document.activeElement === u) { k.preventDefault(); p.focus(); }
      }
    });
  }

  /* ---------- vídeos ---------- */
  document.querySelectorAll('.video-grande').forEach(function (v) {
    var b = v.querySelector('.play-btn'), video = v.querySelector('video');
    if (!b || !video) return;
    b.addEventListener('click', function () {
      video.controls = true;
      video.preload = 'auto';
      video.play();
      v.classList.add('tocando');
    });
  });
  var fundo = document.querySelector('.hero video');
  if (fundo && quieto) { fundo.removeAttribute('autoplay'); fundo.pause(); }

  /* ---------- aparição ao rolar ---------- */
  var els = document.querySelectorAll('.revela');
  if (quieto || !('IntersectionObserver' in window)) {
    els.forEach(function (x) { x.classList.add('visto'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } });
    }, { threshold: 0.15 });
    els.forEach(function (x) { io.observe(x); });
  }
})();
