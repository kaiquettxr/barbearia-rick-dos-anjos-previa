/* Barbearia Rick dos Anjos — interações. Conteúdo em js/dados.js. */
(function () {
  "use strict";
  var D = window.RICK;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var esc = function (t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; };

  /* ---------- Links ---------- */
  [["lk-mapa", "mapa"], ["lk-mapa2", "mapa"], ["lk-zap", "whatsapp"], ["lk-zap2", "whatsapp"], ["lk-zap3", "whatsapp"], ["lk-insta", "instagram"]]
    .forEach(function (p) { var e = document.getElementById(p[0]); if (e) e.href = D.links[p[1]]; });
  $("#consulta").textContent = D.consulta;

  /* ---------- Horários e status de agora ---------- */
  var DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  var hora = function (h) { var p = h.split(":"); return parseInt(p[0], 10) + "h" + (p[1] === "00" ? "" : p[1]); };
  var min = function (h) { var p = h.split(":"); return p[0] * 60 + +p[1]; };
  var agoraRio = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
  var hoje = agoraRio.getDay();
  var corpo = $("#horas tbody");
  [2, 3, 4, 5, 6, 0, 1].forEach(function (d) {
    var h = D.horarios[d];
    var tr = document.createElement("tr");
    if (!h) tr.className = "is-fechado";
    if (d === hoje) tr.classList.add("is-hoje");
    tr.innerHTML = '<th scope="row">' + DIAS[d] + "</th><td>" + (h ? hora(h[0]) + " às " + hora(h[1]) : "Fechado") + "</td>";
    corpo.appendChild(tr);
  });
  (function () {
    var faixa = $(".agora"), txt = $("#status-txt");
    var m = agoraRio.getHours() * 60 + agoraRio.getMinutes();
    var h = D.horarios[hoje];
    if (h && m >= min(h[0]) && m < min(h[1])) {
      faixa.classList.add("is-aberto");
      txt.textContent = "Aberto agora, até as " + hora(h[1]) + ".";
      return;
    }
    faixa.classList.add("is-fechado");
    if (h && m < min(h[0])) { txt.textContent = "Fechado agora. Abre hoje às " + hora(h[0]) + "."; return; }
    for (var i = 1; i <= 7; i++) {
      var d = (hoje + i) % 7;
      if (D.horarios[d]) {
        txt.textContent = "Fechado agora. Abre " + (i === 1 ? "amanhã" : DIAS[d].toLowerCase()) + " às " + hora(D.horarios[d][0]) + ".";
        return;
      }
    }
  })();

  /* ---------- Barbeiros e tabela ---------- */
  var lista = $("#time-lista"), tabela = $("#tabela");
  var bigode = document.createElement("span");
  bigode.className = "bigode"; bigode.setAttribute("aria-hidden", "true");
  D.barbeiros.forEach(function (b, i) {
    var bt = document.createElement("button");
    bt.type = "button"; bt.className = "barb"; bt.id = "aba-" + b.id;
    bt.setAttribute("role", "tab"); bt.setAttribute("aria-controls", "tabela");
    bt.setAttribute("aria-selected", i === 0 ? "true" : "false");
    bt.tabIndex = i === 0 ? 0 : -1;
    bt.innerHTML = '<span class="barb__foto"><img src="' + b.foto + '" width="480" height="480" loading="lazy" alt=""></span><span class="barb__nome">' + esc(b.nome) + "</span>";
    bt.addEventListener("click", function () { mostrar(i, true); });
    lista.appendChild(bt);
  });
  lista.appendChild(bigode);
  var abas = $$(".barb", lista);

  lista.addEventListener("keydown", function (e) {
    var i = abas.indexOf(document.activeElement); if (i < 0) return;
    var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? abas.length - 1 : -1;
    if (n < 0 && e.key !== "ArrowLeft") return;
    e.preventDefault();
    n = (n + abas.length) % abas.length;
    mostrar(n, true); abas[n].focus();
  });

  function moverBigode() {
    var a = abas.filter(function (x) { return x.getAttribute("aria-selected") === "true"; })[0];
    if (!a) return;
    bigode.style.setProperty("--bx", (a.offsetLeft + a.offsetWidth / 2 - 28) + "px");
    bigode.classList.add("is-pronto");
  }

  function mostrar(i, animar) {
    var b = D.barbeiros[i];
    abas.forEach(function (a, k) { a.setAttribute("aria-selected", k === i ? "true" : "false"); a.tabIndex = k === i ? 0 : -1; });
    tabela.setAttribute("aria-labelledby", "aba-" + b.id);
    $("#tabela-nome").textContent = b.nome;
    var ag = $("#tabela-agendar");
    ag.href = b.agenda; ag.textContent = "Agendar com " + b.curto;
    $("#tabela-grupos").innerHTML = b.grupos.map(function (g, k) {
      return '<div class="grupo" style="--i:' + k + '"><h4>' + esc(g.titulo) + "</h4><ul>" + g.itens.map(function (s) {
        return '<li class="serv"><span class="serv__nome">' + esc(s[0]) + '</span><span class="serv__preco">' +
          (s[4] ? "<small>a partir de</small>" : "") + "R$ " + s[1] + "</span>" +
          '<span class="serv__info">' + s[2] + " min" + (s[3] ? ". " + esc(s[3]) : "") + "</span></li>";
      }).join("") + "</ul></div>";
    }).join("");
    moverBigode();
    if (animar && !semMovimento) {
      tabela.classList.remove("is-troca"); void tabela.offsetWidth; tabela.classList.add("is-troca");
      var a = abas[i], l = lista;
      if (a.offsetLeft < l.scrollLeft || a.offsetLeft + a.offsetWidth > l.scrollLeft + l.clientWidth) l.scrollTo({ left: a.offsetLeft - 24, behavior: "smooth" });
    }
  }
  mostrar(0, false);
  addEventListener("resize", moverBigode);
  addEventListener("load", moverBigode);

  /* ---------- Diálogo: escolher barbeiro ---------- */
  var dlg = $("#esc");
  $("#esc-lista").innerHTML = D.barbeiros.map(function (b) {
    return '<a class="esc__b" href="' + b.agenda + '" target="_blank" rel="noopener"><img src="' + b.foto + '" width="58" height="58" alt="">' +
      "<span>" + esc(b.nome) + '</span><svg aria-hidden="true"><use href="#i-seta"/></svg></a>';
  }).join("");
  $$("[data-agendar]").forEach(function (b) { b.addEventListener("click", function () { dlg.showModal(); }); });
  $$("dialog").forEach(function (d) {
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    $$("[data-fechar]", d).forEach(function (b) { b.addEventListener("click", function () { d.close(); }); });
  });

  /* ---------- Galeria ampliada ---------- */
  var luz = $("#luz"), luzImg = $("#luz-img"), luzCont = $("#luz-cont");
  var fotos = $$(".gal__i"), atual = 0, arrastou = false;
  function abrirFoto(i) {
    atual = (i + fotos.length) % fotos.length;
    var im = $("img", fotos[atual]);
    luzImg.src = im.getAttribute("src"); luzImg.alt = im.alt;
    luzCont.textContent = (atual + 1) + " de " + fotos.length;
    if (!luz.open) luz.showModal();
    luzImg.style.animation = "none"; void luzImg.offsetWidth; luzImg.style.animation = "";
  }
  fotos.forEach(function (f, i) { f.style.setProperty("--i", i % 6); f.addEventListener("click", function () { if (!arrastou) abrirFoto(i); }); });
  $("#luz-ant").addEventListener("click", function () { abrirFoto(atual - 1); });
  $("#luz-prox").addEventListener("click", function () { abrirFoto(atual + 1); });
  luz.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") abrirFoto(atual + 1);
    if (e.key === "ArrowLeft") abrirFoto(atual - 1);
  });
  var tx = null;
  luz.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  luz.addEventListener("touchend", function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) abrirFoto(atual + (dx < 0 ? 1 : -1));
  });

  /* ---------- Entradas ao rolar ---------- */
  function aoVer(els, fn, margem) {
    if (!("IntersectionObserver" in window)) { els.forEach(fn); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { fn(en.target); io.unobserve(en.target); } });
    }, { rootMargin: margem || "0px 0px -12% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }
  $$("[data-pintar]").forEach(function (el) {
    var palavras = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = palavras.map(function (p, i) { return '<span class="pal" aria-hidden="true" style="--i:' + i + '">' + esc(p) + "</span>"; }).join(" ");
  });
  aoVer($$("[data-pintar], .rev, .gal__trilho"), function (el) { el.classList.add("is-visto"); });

  /* ---------- Arrastar a galeria com o mouse ---------- */
  var trilho = $("#trilho");
  if (fino) {
    var preso = false, x0 = 0, s0 = 0, vel = 0, ult = 0, inercia = 0;
    trilho.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      preso = true; arrastou = false; x0 = ult = e.clientX; s0 = trilho.scrollLeft; vel = 0; cancelAnimationFrame(inercia);
    });
    addEventListener("pointermove", function (e) {
      if (!preso) return;
      var dx = e.clientX - x0;
      if (Math.abs(dx) > 6 && !arrastou) { arrastou = true; trilho.classList.add("is-arrasto"); }
      if (arrastou) { trilho.scrollLeft = s0 - dx; vel = e.clientX - ult; ult = e.clientX; }
    });
    addEventListener("pointerup", function () {
      if (!preso) return; preso = false;
      if (!arrastou) return;
      (function desliza() {
        vel *= 0.94; trilho.scrollLeft -= vel;
        if (Math.abs(vel) > 0.4) inercia = requestAnimationFrame(desliza);
        else trilho.classList.remove("is-arrasto");
      })();
      setTimeout(function () { arrastou = false; }, 60);
    });
  }

  /* ---------- Faixa: repete e corre, reage à rolagem ---------- */
  var faixa = $("#faixa"), grupo = $(".faixa__grupo", faixa), larg = 0, fx = 0;
  function medirFaixa() {
    $$(".faixa__grupo", faixa).slice(1).forEach(function (g) { g.remove(); });
    larg = grupo.offsetWidth;
    var n = Math.ceil(innerWidth / larg) + 1;
    for (var i = 0; i < n; i++) faixa.appendChild(grupo.cloneNode(true));
  }
  medirFaixa();
  addEventListener("resize", medirFaixa);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { medirFaixa(); moverBigode(); });

  /* ---------- Um único laço de animação ---------- */
  var topo = $("#topo"), led = $("#led"), heroFoto = $(".abre__foto"), casaImgs = $$(".casa__f img");
  var yAnt = scrollY, impulso = 0, mx = 0, my = 0, ax = 0, ay = 0;
  if (fino && !semMovimento) {
    addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  }
  function quadro() {
    var y = scrollY, alt = document.documentElement.scrollHeight - innerHeight;
    topo.classList.toggle("is-rolado", y > 40);
    led.style.setProperty("--p", alt > 0 ? Math.min(1, y / alt).toFixed(4) : 0);
    if (!semMovimento) {
      impulso += (y - yAnt) * 0.06; impulso *= 0.9;
      fx -= 0.6 + Math.abs(impulso);
      if (larg && -fx >= larg) fx += larg;
      faixa.style.transform = "translate3d(" + fx.toFixed(1) + "px,0,0)";
      if (fino && y < innerHeight) {
        ax += (mx - ax) * 0.06; ay += (my - ay) * 0.06;
        heroFoto.style.setProperty("--fx", (ax * -18).toFixed(1) + "px");
        heroFoto.style.setProperty("--fy", (ay * -14).toFixed(1) + "px");
      }
      casaImgs.forEach(function (im) {
        var r = im.parentNode.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        var c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        im.style.setProperty("--py", (c * -22).toFixed(1) + "px");
      });
    }
    yAnt = y;
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
})();
