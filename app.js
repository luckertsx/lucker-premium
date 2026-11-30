/* ====== MOTOR PREMIUM · Lucker.dev ======
   Lê window.NEGOCIO (config.js da pasta do cliente) + window.TEMAS[tema] (temas.js)
   e monta o site inteiro: abertura, topo, cardápio/serviços, módulo interativo,
   horários, mapa, sacola e pedido/agendamento pelo WhatsApp. */
(() => {
  const N = window.NEGOCIO, T = window.TEMAS[N.tema];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = (tag, attrs = {}, html = "") => { const e = document.createElement(tag); Object.assign(e, attrs); if (html) e.innerHTML = html; return e; };
  const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const foto = f => `${window.FOTOS || "../premium/fotos"}/${N.tema}/${f}.jpg`;
  const zap = txt => window.open(`https://wa.me/${N.tel}?text=${encodeURIComponent(txt)}`, "_blank");
  const pedido = T.modo === "pedido";
  const sigla = N.sigla || N.nome.replace(/[^A-Za-zÀ-ú ]/g, "").split(/\s+/).filter(w => w.length > 2 && !/^(de|da|do|dos|das|e)$/i.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase() || N.nome[0];

  /* ---------- CORES ---------- */
  const r = document.documentElement.style, c = T.cores;
  const lum = hex => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; };
  Object.entries({ bg: c.bg, bg2: c.bg2, ink: c.ink, suave: c.suave, ac: c.ac, ac2: c.ac2, dark: c.dark, onDark: c.onDark, onAc: lum(c.ac) > .62 ? "#111" : "#fff" })
    .forEach(([k, v]) => r.setProperty("--" + k, v));
  r.setProperty("--disp", `"${T.fonte}", Georgia, serif`);
  document.body.classList.toggle("escuro", !!T.escuro);
  if (T.fonte === "Anton") document.body.classList.add("anton");
  document.body.classList.add({ lava: "forma-quad", mec: "forma-quad", lanche: "forma-quad" }[N.tema] || "forma-arco");

  /* ---------- HORÁRIOS ---------- */
  const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  const min = t => { const m = t.match(/(\d+)h(\d+)?/); return m ? +m[1] * 60 + (+m[2] || 0) : null; };
  const faixas = txt => {
    if (!txt || /fechado/i.test(txt)) return [];
    if (/24/.test(txt) && !/às/.test(txt)) return [[0, 1440]];
    return txt.split(" e ").map(p => p.split(" às ").map(min)).filter(p => p[0] != null && p[1] != null).map(([a, b]) => [a, b <= a ? b + 1440 : b]);
  };
  const horDe = idx => { const d = (N.hor || []).find(x => x[0] === DIAS[idx]); return d ? d[1] : null; };
  function abertoAgora() {
    const now = new Date(), m = now.getHours() * 60 + now.getMinutes(), d = now.getDay();
    if (faixas(horDe(d)).some(([a, b]) => m >= a && m < b)) return true;
    return faixas(horDe((d + 6) % 7)).some(([a, b]) => b > 1440 && m < b - 1440);
  }

  /* ---------- ESTRUTURA ---------- */
  const app = $("#app");
  const nota = N.nota ? `<span class="nota-g"><b>★★★★★</b>${N.nota} no Google${N.aval ? ` · ${N.aval} avaliações` : ""}</span>` : "";
  const modTitulo = T.modulo.titulo;
  app.innerHTML = `
  <header id="topo">
    <a href="#inicio" class="logo"><span class="selo mini"><span>${esc(sigla)}</span></span><b>${esc(N.nome)}</b></a>
    <nav><a href="#cardapio">${pedido ? "Cardápio" : "Serviços"}</a><a href="#modulo">${esc(modTitulo)}</a><a href="#visite">Contato</a></nav>
    <button class="acao-topo" id="btnTopo">${pedido
      ? `<svg viewBox="0 0 24 24"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg><span class="txt">Sacola</span><span class="n" id="qtdSacola">0</span>`
      : `<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg><span class="txt">Agendar</span><span class="n" id="qtdSacola">0</span>`}</button>
  </header>

  <section id="inicio" class="hero">
    <div class="hero-marca" aria-hidden="true"><span id="heroFundo"></span></div>
    <div class="hero-txt">
      <span class="eyebrow">${esc(T.eyebrow)} · ${esc(N.cidade || "")}</span>
      <h1 id="heroTitulo"></h1>
      <p id="heroTexto"></p>
      <div class="hero-preco"><small id="heroDe"></small><strong id="heroPreco"></strong></div>
      <div class="hero-acoes">
        <button class="btn cheio" id="heroAdd">${pedido ? "Quero esse" : "Agendar esse"}</button>
        <a class="btn linha" href="#cardapio">${pedido ? "Ver cardápio" : "Ver serviços"}</a>
      </div>
      ${nota}
      <div class="miniaturas" id="miniaturas"></div>
    </div>
    <div class="hero-img">
      <div class="arco" id="arco"><img id="heroFoto" alt=""></div>
      <div class="etiqueta"><small id="etqLabel"></small><b id="heroEtiqueta"></b></div>
      <div class="flutua f1">${esc(T.faixa[0])}</div>
      <div class="flutua f2">${esc(T.faixa[3] || T.faixa[1])}</div>
    </div>
  </section>

  <div class="faixa"><div class="faixa-in">${[...T.faixa, ...T.faixa].map(x => `<span>${esc(x)}</span>`).join("")}</div></div>

  <section class="bloco" id="cardapio">
    <div class="titulo-bloco revela"><span class="eyebrow">${pedido ? "Cardápio" : "Serviços"}</span><h2>${pedido ? "Escolha o seu" : "O que a gente faz"}</h2>
      <p>${pedido ? "Toque no + pra colocar na sacola. O pedido chega pronto no nosso WhatsApp." : "Toque no + pra adicionar ao agendamento."}</p></div>
    <div class="categorias revela" id="categorias"></div>
    <div class="filtros revela" id="filtros"></div>
    <div class="produtos" id="produtos"></div>
  </section>

  <section class="destaque revela">
    <div class="destaque-img"><img src="${foto(T.destaque.foto)}" alt="" loading="lazy"></div>
    <div class="destaque-txt"><span class="eyebrow">${esc(T.destaque.eyebrow)}</span><h2>${T.destaque.titulo}</h2><p>${esc(T.destaque.texto)}</p>
      <a href="#modulo" class="btn">${esc(T.destaque.botao)}</a></div>
  </section>

  <section class="bloco" id="modulo">
    <div class="titulo-bloco revela"><span class="eyebrow">Interativo</span><h2>${esc(modTitulo)}</h2><p>${esc(T.modulo.sub)}</p></div>
    <div class="modulo revela" id="moduloBox"></div>
  </section>
  <canvas id="confete"></canvas>

  <section class="bloco info" id="visite">
    <div class="info-card revela">
      <span class="eyebrow">Visite a gente</span>
      <h2>${esc(N.nome)}</h2>
      <div id="statusAberto"></div>
      <ul class="hor" id="listaHor"></ul>
      <div class="contato-btns">
        <a class="btn zap largo" href="https://wa.me/${N.tel}" target="_blank">💬 Chamar no WhatsApp</a>
        <a class="btn linha largo" href="tel:+${N.tel}">📞 Ligar</a>
      </div>
    </div>
    <div class="mapa revela" id="mapa">
      <div class="end"><div><b>📍 Endereço</b><br><small>${esc(N.end || "")}</small></div><a class="btn cheio" href="${N.mapa || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(N.nome + " " + (N.end || ""))}" target="_blank">Rota</a></div>
    </div>
  </section>

  <section class="galeria revela" id="galeria"></section>

  <footer>
    <div class="logo"><span class="selo mini" style="color:var(--ac)"><span>${esc(sigla)}</span></span><b>${esc(N.nome)}</b></div>
    <p>${esc(N.frase || "")}</p>
    ${N.demo ? `<span class="previa-aviso">✨ Modelo de demonstração · fotos e valores ilustrativos</span>` : N.previa ? `<span class="previa-aviso">✨ Prévia · fotos e valores ilustrativos</span>` : ""}
    <small>Site feito por <a href="https://sites-itapema.pages.dev" target="_blank">Lucker.dev</a></small>
  </footer>

  <aside id="gaveta" aria-hidden="true">
    <div class="gaveta-topo"><h3>Sua sacola</h3><button id="fechaSacola" aria-label="Fechar">✕</button></div>
    <div id="itensSacola" class="itens"></div>
    <div class="gaveta-rodape">
      <label>Seu nome<input id="cNome" placeholder="Como te chamamos?"></label>
      <label>Entrega<select id="cEntrega"><option>Retirar no local</option><option>Entrega (taxa a combinar)</option></select></label>
      <label id="lEnd" hidden>Endereço<input id="cEnd" placeholder="Rua, número e bairro"></label>
      <div class="total"><span>Total</span><strong id="totalSacola">R$ 0,00</strong></div>
      <button class="btn zap largo" id="enviarPedido">Enviar pedido no WhatsApp</button>
    </div>
  </aside>
  <div id="veu"></div><div id="toast"></div>
  <a class="zap-fixo" href="https://wa.me/${N.tel}" target="_blank" aria-label="WhatsApp"><svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.8.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4Z"/></svg></a>`;

  /* ---------- ABERTURA ---------- */
  $("#loaderSigla").textContent = sigla;
  $("#loaderNome").textContent = N.nome;
  let pct = 0;
  const imgs = () => $$("img").filter(i => !i.loading || i.loading !== "lazy");
  const tick = setInterval(() => {
    const l = imgs(), ok = l.filter(i => i.complete).length / Math.max(l.length, 1);
    pct = Math.min(100, pct + Math.max(2, (ok * 100 - pct) * .2));
    $(".loader-barra i").style.width = pct + "%"; $("#loaderPct").textContent = Math.round(pct) + "%";
    if (pct >= 100) { clearInterval(tick); setTimeout(() => { $("#loader").classList.add("fora"); document.body.classList.remove("carregando"); auto(); }, 250); }
  }, 40);
  setTimeout(() => pct = 100, 2600);
  addEventListener("scroll", () => $("#topo").classList.toggle("sombra", scrollY > 20), { passive: true });

  /* ---------- HERO ---------- */
  let atual = 0, progT;
  const mins = $("#miniaturas");
  T.destaques.forEach((d, i) => {
    const b = h("button", { className: "mini", ariaLabel: d.nome }, `<img src="${foto(d.foto)}" alt="">`);
    b.onclick = () => { mostrar(i); auto(); };
    mins.appendChild(b);
  });
  function mostrar(i) {
    atual = i;
    const d = T.destaques[i], hero = $(".hero"), im = $("#heroFoto");
    hero.classList.remove("troca"); void hero.offsetWidth; hero.classList.add("troca");
    $("#heroTitulo").innerHTML = d.titulo;
    $("#heroTexto").textContent = d.texto;
    $("#heroPreco").textContent = d.preco ? brl(d.preco) : "Consulte";
    $("#heroDe").textContent = d.preco ? "a partir de" : "";
    const partir = /partir/i.test(d.etiqueta);
    $("#heroEtiqueta").textContent = d.etiqueta.replace(/a partir de\s*/i, "");
    $("#etqLabel").textContent = partir || pedido ? "a partir de" : (d.preco ? "valor" : "");
    $("#heroFundo").textContent = T.fundo.repeat(8);
    im.classList.add("sai");
    setTimeout(() => { im.src = foto(d.foto); const ok = () => im.classList.remove("sai"); im.onload = ok; if (im.complete) ok(); }, 260);
    $$(".mini", mins).forEach((m, j) => m.classList.toggle("ativo", j === i));
  }
  function auto() {
    clearInterval(progT); let p = 0;
    progT = setInterval(() => { p++; const m = mins.children[atual]; if (m) m.style.setProperty("--p", p + "%"); if (p >= 100) { p = 0; mostrar((atual + 1) % T.destaques.length); } }, 60);
  }
  mostrar(0);
  const arco = $("#arco");
  $(".hero-img").addEventListener("mousemove", e => { const b = arco.getBoundingClientRect(); arco.style.transform = `rotateY(${((e.clientX - b.left) / b.width - .5) * 8}deg) rotateX(${-((e.clientY - b.top) / b.height - .5) * 8}deg)`; });
  $(".hero-img").addEventListener("mouseleave", () => arco.style.transform = "");
  $("#heroAdd").onclick = e => {
    const d = T.destaques[atual], p = T.produtos.find(x => x.n === d.nome) || { n: d.nome, p: d.preco, f: d.foto };
    pedido ? addSacola({ id: "p" + p.n, nome: p.n, preco: p.p, foto: foto(p.f) }, e.currentTarget) : (toggleServ(p.n, true), irModulo());
  };

  /* ---------- CARDÁPIO / SERVIÇOS ---------- */
  const filtros = $("#filtros"), grade = $("#produtos");
  T.categorias.forEach(cg => {
    const b = h("button", { className: "cat" }, `<img src="${foto(cg.foto)}" alt="" loading="lazy"><span>${esc(cg.nome)}</span>`);
    b.onclick = () => { filtrar(cg.id); filtros.scrollIntoView({ behavior: "smooth", block: "start" }); };
    $("#categorias").appendChild(b);
  });
  [{ id: "todos", nome: "Todos" }, ...T.categorias].forEach(cg => {
    const b = h("button", { textContent: cg.nome }); b.dataset.id = cg.id; b.onclick = () => filtrar(cg.id); filtros.appendChild(b);
  });
  function filtrar(id) {
    $$("button", filtros).forEach(b => b.classList.toggle("ativo", b.dataset.id === id));
    grade.innerHTML = T.produtos.filter(p => id === "todos" || p.c === id).map((p, i) => `
      <article class="prod" style="animation-delay:${i * 50}ms">
        <div class="prod-img"><img src="${foto(p.f)}" alt="${esc(p.n)}" loading="lazy">${p.tag ? `<span class="prod-tag">${esc(p.tag)}</span>` : ""}</div>
        <div class="prod-txt"><h3>${esc(p.n)}</h3><p>${esc(p.d)}</p>
          <div class="prod-pe"><strong>${pedido ? "" : "a partir de "}${brl(p.p)}</strong><button class="add${!pedido && servSel.has(p.n) ? " on" : ""}" data-n="${esc(p.n)}" aria-label="Adicionar ${esc(p.n)}">+</button></div></div>
      </article>`).join("");
    $$(".add", grade).forEach(b => b.onclick = () => {
      const p = T.produtos.find(x => x.n === b.dataset.n);
      if (pedido) addSacola({ id: "p" + p.n, nome: p.n, preco: p.p, foto: foto(p.f) }, b);
      else { const on = toggleServ(p.n); b.classList.toggle("on", on); toast(on ? `${p.n} adicionado ✓` : `${p.n} removido`); }
    });
  }

  /* ---------- MÓDULOS ---------- */
  const box = $("#moduloBox"), M = T.modulo;
  const irModulo = () => $("#modulo").scrollIntoView({ behavior: "smooth" });
  const servSel = new Set();
  let toggleServ = () => false;

  function confete(origem) {
    const cv = $("#confete"), ctx = cv.getContext("2d"); cv.width = innerWidth; cv.height = innerHeight;
    const b = (origem || box).getBoundingClientRect(), cores = [c.ac, c.ac2, "#fff", "#ffd43b", "#ff6b9a"];
    const ps = Array.from({ length: 140 }, () => ({ x: b.left + b.width / 2, y: b.top + b.height / 3, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, c: cores[Math.random() * cores.length | 0], a: Math.random() * 6, va: (Math.random() - .5) * .4 }));
    let f = 0;
    (function loop() { ctx.clearRect(0, 0, cv.width, cv.height); ps.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }); if (++f < 150) requestAnimationFrame(loop); else ctx.clearRect(0, 0, cv.width, cv.height); })();
  }
  const pills = (lista, ativo, fn, cls = "") => { const w = h("div", { className: "pills " + cls }); lista.forEach((it, i) => { const b = h("button", { className: "pill" + (i === ativo ? " ativo" : "") }, `${esc(it.n)}${it.d ? `<small>${esc(it.d)}</small>` : ""}`); b.onclick = () => { $$(".pill", w).forEach(x => x.classList.toggle("ativo", x === b)); fn(i); }; w.appendChild(b); }); return w; };
  const resumoHTML = (id, btn) => `<div class="resumo"><div><small id="${id}S"></small><strong id="${id}T">R$ 0,00</strong></div><button class="btn cheio" id="${id}B">${btn}</button></div>`;

  /* caixa de doces */
  const MODS = {
    caixa() {
      let tam = M.caixas[0], cx = [];
      const bola = s => `<span class="bola" style="--b:${s.base};--t:${s.topo}"></span>`;
      box.innerHTML = `<div><div class="passo-t">Tamanho</div><div id="mTam"></div><div class="passo-t">Sabores</div><div class="grade-sab" id="mSab"></div></div>
        <div><div class="caixa-box" id="cxBox"><div class="tampa">${esc(N.nome)}</div><div class="covas" id="covas"></div><div class="laco"><i></i><i></i><b></b></div></div>
        <div class="progresso"><i id="prog"></i></div>${resumoHTML("cx", "Adicionar à sacola")}<button class="btn-txt" id="cxLimpa">Esvaziar caixa</button></div>`;
      $("#mTam").appendChild(pills(M.caixas.map(n => ({ n: `Caixa com ${n}`, d: n === 6 ? "pra presentear" : "pra dividir" })), 0, i => { tam = M.caixas[i]; cx = cx.slice(0, tam); draw(); }));
      M.sabores.forEach(s => { const b = h("button", { className: "sabor" }, `${bola(s)}<small>${esc(s.n)}</small><em>${brl(s.p)}</em>`); b.onclick = () => { if (cx.length >= tam) return toast("Caixa cheia! Toque num doce pra tirar 😉"); cx.push(s); draw(true); }; $("#mSab").appendChild(b); });
      function draw(novo) {
        const g = $("#covas"); g.className = "covas" + (tam === 12 ? " g12" : ""); g.innerHTML = "";
        for (let i = 0; i < tam; i++) { const cv = h("div", { className: "cova" }); if (cx[i]) { cv.innerHTML = bola(cx[i]); if (novo && i === cx.length - 1) cv.firstChild.classList.add("cai"); cv.onclick = () => { cx.splice(i, 1); draw(); }; } g.appendChild(cv); }
        const tot = cx.reduce((a, s) => a + s.p, 0), falta = tam - cx.length;
        $("#prog").style.width = cx.length / tam * 100 + "%"; $("#cxT").textContent = brl(tot);
        $("#cxS").textContent = falta ? `Faltam ${falta} doce${falta > 1 ? "s" : ""}` : "Caixa completa e fechada com laço!";
        $("#cxB").disabled = !!falta;
        const bx = $("#cxBox"); if (!falta && !bx.classList.contains("cheia")) { bx.classList.add("cheia"); confete(bx); } if (falta) bx.classList.remove("cheia");
      }
      draw();
      $("#cxLimpa").onclick = () => { cx = []; draw(); };
      $("#cxB").onclick = e => { const res = Object.entries(cx.reduce((a, s) => (a[s.n] = (a[s.n] || 0) + 1, a), {})).map(([n, q]) => `${q}x ${n}`).join(", "); addSacola({ id: "cx" + Date.now(), nome: `Caixa com ${tam}`, desc: res, preco: cx.reduce((a, s) => a + s.p, 0), ic: "🎁" }, e.currentTarget); cx = []; draw(); };
    },

    /* monte seu lanche */
    lanche() {
      let camadas = [];
      box.innerHTML = `<div id="mGrupos"></div><div><div class="palco"><div class="burger" id="burger"></div></div><div class="tags-ing" id="tagsIng"></div>${resumoHTML("lc", "Adicionar à sacola")}<button class="btn-txt" id="lcLimpa">Recomeçar</button></div>`;
      M.grupos.forEach(g => {
        $("#mGrupos").insertAdjacentHTML("beforeend", `<div class="passo-t">${esc(g.nome)}</div>`);
        const w = h("div", { className: "pills" });
        g.itens.forEach(it => { const b = h("button", { className: "pill" }, `<span class="ing"><i style="background:${it.cor}"></i>${esc(it.n)}</span><small>+ ${brl(it.p)}</small>`); b.onclick = () => { if (camadas.length >= 9) return toast("Opa, já tá alto demais! 😅"); camadas.push(it); draw(true); }; w.appendChild(b); });
        $("#mGrupos").appendChild(w);
      });
      const classe = n => /queijo|cheddar|mussarela|catupiry/i.test(n) ? "queijo" : /alface/i.test(n) ? "folha" : /bacon/i.test(n) ? "bacon" : "";
      function draw(novo) {
        const b = $("#burger"); b.innerHTML = `<div class="camada pao-b"></div>`;
        camadas.forEach((it, i) => { const d = h("div", { className: "camada " + classe(it.n), title: "Tirar " + it.n }); d.style.cssText = `height:${it.h}px;background-color:${it.cor};${novo && i === camadas.length - 1 ? "" : "animation:none"}`; d.onclick = () => { camadas.splice(i, 1); draw(); }; b.appendChild(d); });
        b.insertAdjacentHTML("beforeend", `<div class="camada pao-t" style="animation:none"></div>`);
        $("#tagsIng").innerHTML = camadas.map(x => `<span>${esc(x.n)}</span>`).join("");
        const tot = M.base + camadas.reduce((a, x) => a + x.p, 0);
        $("#lcT").textContent = brl(tot); $("#lcS").textContent = camadas.length ? `${camadas.length} ingredientes + pão brioche` : "Pão brioche · escolha os ingredientes";
        $("#lcB").disabled = !camadas.some(x => M.grupos[0].itens.includes(x));
      }
      draw();
      $("#lcLimpa").onclick = () => { camadas = []; draw(); };
      $("#lcB").onclick = e => { addSacola({ id: "lc" + Date.now(), nome: "Lanche montado", desc: camadas.map(x => x.n).join(", "), preco: M.base + camadas.reduce((a, x) => a + x.p, 0), ic: "🍔" }, e.currentTarget); confete(); camadas = []; draw(); };
    },

    /* pizza meio a meio */
    pizza() {
      let tam = 1, metades = [null, null], lado = 0;
      box.innerHTML = `<div><div class="passo-t">Tamanho</div><div id="mTam"></div><div class="passo-t">Sabor da metade <span id="ladoTxt">esquerda</span></div><div class="pills" id="mSab"></div></div>
        <div class="pizza-wrap"><div class="pizza" id="pz"><div class="metade e sel" data-l="0"><div class="molho"></div><div class="top"></div></div><div class="metade d" data-l="1"><div class="molho"></div><div class="top"></div></div><i class="corte"></i></div>
        <div class="legenda-pz"><span id="lgE">Metade 1: —</span><span id="lgD">Metade 2: —</span></div>${resumoHTML("pz", "Adicionar à sacola")}</div>`;
      $("#mTam").appendChild(pills(M.tamanhos.map(t => ({ n: t.n, d: `${t.d} · ${brl(t.p)}` })), 1, i => { tam = i; $("#pz").style.transform = `scale(${[.8, .9, 1][i]})`; draw(); }));
      $("#pz").style.transform = "scale(.9)";
      M.sabores.forEach(s => { const b = h("button", { className: "pill" }, `<span class="sabor-pz"><i style="--c:${s.cor};--t:${s.top}"></i>${esc(s.n)}</span>${s.p ? `<small>+ ${brl(s.p)}</small>` : ""}`); b.onclick = () => { metades[lado] = s; if (lado === 0 && !metades[1]) lado = 1; draw(true); }; $("#mSab").appendChild(b); });
      $$(".metade").forEach(m => m.onclick = () => { lado = +m.dataset.l; draw(); });
      function draw(anima) {
        $$(".metade").forEach((m, i) => { const s = metades[i]; m.classList.toggle("sel", i === lado); m.querySelector(".molho").style.setProperty("--cor", s ? s.cor : "#e9c27a"); m.querySelector(".top").style.setProperty("--top", s ? s.top : "transparent"); });
        if (anima) { const p = $("#pz"); p.animate([{ transform: p.style.transform + " rotate(0)" }, { transform: p.style.transform + " rotate(8deg)" }, { transform: p.style.transform + " rotate(0)" }], { duration: 400 }); }
        $("#ladoTxt").textContent = lado ? "direita" : "esquerda";
        $("#lgE").textContent = "½ " + (metades[0] ? metades[0].n : "—"); $("#lgD").textContent = "½ " + (metades[1] ? metades[1].n : "—");
        const tot = M.tamanhos[tam].p + Math.max(0, ...metades.filter(Boolean).map(s => s.p));
        $("#pzT").textContent = brl(tot); $("#pzS").textContent = `Pizza ${M.tamanhos[tam].n} · ${M.tamanhos[tam].d}`;
        $("#pzB").disabled = !metades[0];
      }
      draw();
      $("#pzB").onclick = e => { const s = metades.filter(Boolean).map(x => x.n); const desc = s.length === 2 && s[0] !== s[1] ? `½ ${s[0]} + ½ ${s[1]}` : s[0]; addSacola({ id: "pz" + Date.now(), nome: `Pizza ${M.tamanhos[tam].n}`, desc, preco: M.tamanhos[tam].p + Math.max(0, ...metades.filter(Boolean).map(x => x.p)), ic: "🍕" }, e.currentTarget); confete(); metades = [null, null]; lado = 0; draw(); };
    },

    /* monte sua marmita */
    marmita() {
      let tam = 1, esc_ = M.divisorias.map(() => null), at = 0;
      box.innerHTML = `<div><div class="passo-t">Tamanho</div><div id="mTam"></div><div class="passo-t" id="divT"></div><div class="pills" id="mIt"></div></div>
        <div><div class="bandeja" id="band"></div><div class="progresso"><i id="prog"></i></div>${resumoHTML("mm", "Adicionar à sacola")}</div>`;
      $("#mTam").appendChild(pills(M.tamanhos.map(t => ({ n: "Marmita " + t.n, d: `${t.d} · ${brl(t.p)}` })), 1, i => { tam = i; draw(); }));
      function itens() {
        const d = M.divisorias[at]; $("#divT").textContent = `${at + 1}. ${d.nome}`; const w = $("#mIt"); w.innerHTML = "";
        d.itens.forEach(it => { const b = h("button", { className: "pill" + (esc_[at] === it ? " ativo" : "") }, `<span class="ing"><i style="background:${it.cor}"></i>${esc(it.n)}</span>${it.p ? `<small>+ ${brl(it.p)}</small>` : ""}`); b.onclick = () => { esc_[at] = it; const prox = esc_.findIndex(x => !x); if (prox >= 0) at = prox; draw(true); }; w.appendChild(b); });
      }
      function draw() {
        const band = $("#band"); band.innerHTML = "";
        M.divisorias.forEach((d, i) => { const el = h("div", { className: "div" + (i === at ? " sel" : "") }, `${esc_[i] ? `<i class="comida" style="--cor:${esc_[i].cor}"></i>` : ""}<span>${esc(esc_[i] ? esc_[i].n : d.nome)}</span>`); el.onclick = () => { at = i; draw(); }; band.appendChild(el); });
        itens();
        const ok = esc_.filter(Boolean).length, tot = M.tamanhos[tam].p + esc_.reduce((a, x) => a + (x && x.p || 0), 0);
        $("#prog").style.width = ok / esc_.length * 100 + "%"; $("#mmT").textContent = brl(tot);
        $("#mmS").textContent = ok < esc_.length ? `Faltam ${esc_.length - ok} divisórias` : "Marmita pronta! 🍱"; $("#mmB").disabled = ok < esc_.length;
      }
      draw();
      $("#mmB").onclick = e => { addSacola({ id: "mm" + Date.now(), nome: "Marmita " + M.tamanhos[tam].n, desc: esc_.map(x => x.n).join(", "), preco: M.tamanhos[tam].p + esc_.reduce((a, x) => a + (x.p || 0), 0), ic: "🍱" }, e.currentTarget); confete(); esc_ = M.divisorias.map(() => null); at = 0; draw(); };
    },

    /* monte seu buquê */
    buque() {
      let fl = [], papel = 0;
      box.innerHTML = `<div><div class="passo-t">Flores</div><div class="pills" id="mFl"></div><div class="passo-t">Papel</div><div id="mPap"></div>
        <div class="cartao"><div class="passo-t">Cartão</div><textarea id="cartao" placeholder="Escreva sua mensagem…"></textarea></div></div>
        <div><div class="buque"><div class="flores" id="flores"></div><div class="cone" id="cone"></div></div><div class="progresso"><i id="prog"></i></div>${resumoHTML("bq", "Adicionar à sacola")}<button class="btn-txt" id="bqLimpa">Recomeçar</button></div>`;
      M.flores.forEach(f => { const b = h("button", { className: "pill" }, `${f.e} ${esc(f.n)}<small>${brl(f.p)} a haste</small>`); b.onclick = () => { if (fl.length >= M.max) return toast("Buquê cheio! 💐"); fl.push(f); draw(true); }; $("#mFl").appendChild(b); });
      $("#mPap").appendChild(pills(M.papeis.map(p => ({ n: p.n })), 0, i => { papel = i; draw(); }));
      function draw(novo) {
        $("#cone").style.setProperty("--papel", M.papeis[papel].cor);
        const w = $("#flores"); w.innerHTML = "";
        fl.forEach((f, i) => { const ang = i * 2.4, rad = 14 + Math.sqrt(i) * 24, x = 50 + Math.cos(ang) * rad / 1.25, y = 60 + Math.sin(ang) * rad / 1.6 - i * .6; const s = h("span", { textContent: f.e, title: "Tirar" }); s.style.cssText = `left:${x}%;top:${y}%;--r:${(i * 37 % 40) - 20}deg;${novo && i === fl.length - 1 ? "" : "animation:none"}`; s.onclick = () => { fl.splice(i, 1); draw(); }; w.appendChild(s); });
        const tot = 25 + fl.reduce((a, f) => a + f.p, 0);
        $("#prog").style.width = fl.length / M.max * 100 + "%"; $("#bqT").textContent = brl(tot);
        $("#bqS").textContent = fl.length ? `${fl.length} flores · papel ${M.papeis[papel].n.toLowerCase()} + montagem` : "Toque nas flores pra montar"; $("#bqB").disabled = fl.length < 3;
      }
      draw();
      $("#bqLimpa").onclick = () => { fl = []; draw(); };
      $("#bqB").onclick = e => { const res = Object.entries(fl.reduce((a, f) => (a[f.n] = (a[f.n] || 0) + 1, a), {})).map(([n, q]) => `${q}x ${n}`).join(", "); const ct = $("#cartao").value.trim(); addSacola({ id: "bq" + Date.now(), nome: "Buquê montado", desc: res + ` · papel ${M.papeis[papel].n}` + (ct ? ` · cartão: "${ct}"` : ""), preco: 25 + fl.reduce((a, f) => a + f.p, 0), ic: "💐" }, e.currentTarget); confete(); fl = []; $("#cartao").value = ""; draw(); };
    },

    /* agendamento */
    agenda() {
      box.classList.add("ag");
      let opc = 0, extra = false, dia = null, hora = null, cor = M.cores ? M.cores[0] : null;
      const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
      const dias = Array.from({ length: 12 }, (_, i) => new Date(hoje.getTime() + i * 864e5));
      box.innerHTML = `<div>
          <div class="passo-t">1. Serviços</div><div class="servs" id="servs"></div>
          ${M.opcao ? `<div class="passo-t">2. ${esc(M.opcao.nome)}</div><div id="mOpc"></div>` : ""}
          ${M.cores ? `<div class="passo-t">Cor do esmalte</div><div class="unhas" id="unhas"><i></i><i></i><i></i><i></i><i></i></div><div class="cores-esm" id="coresEsm"></div>` : ""}
          ${M.extra ? `<label class="check"><input type="checkbox" id="extra"> ${esc(M.extra.txt)}</label>` : ""}
          <div class="passo-t">${M.opcao ? 3 : 2}. Dia</div><div class="dias" id="dias"></div>
          <div class="passo-t">${M.opcao ? 4 : 3}. Horário</div><div class="horas" id="horas"><small style="color:var(--suave)">Escolha um dia</small></div>
          <label class="campo">Seu nome<input id="agNome" placeholder="Como te chamamos?"></label>
        </div>
        <div><div class="ticket" id="ticket"><h3>Seu agendamento</h3><div class="t-sub">${esc(N.nome)}</div><ul id="tLista"></ul><div class="t-linha"></div>
          <div class="t-quando"><div>Dia<b id="tDia">—</b></div><div>Horário<b id="tHora">—</b></div></div>
          <div class="t-total"><span>Total estimado</span><strong id="tTot">R$ 0,00</strong></div>
          <button class="btn largo" id="agB">Confirmar no WhatsApp</button></div></div>`;
      T.produtos.forEach(p => {
        const b = h("button", { className: "serv" }, `<img src="${foto(p.f)}" alt="" loading="lazy"><div><b>${esc(p.n)}</b><small>${esc(p.d)}</small></div><em>${brl(p.p)}</em><i>✓</i>`);
        b.dataset.n = p.n; b.onclick = () => toggleServ(p.n); $("#servs").appendChild(b);
      });
      toggleServ = (n, forcar) => { const on = forcar ? true : !servSel.has(n); on ? servSel.add(n) : servSel.delete(n); draw(); return on; };
      if (M.opcao) $("#mOpc").appendChild(pills(M.opcao.itens, 0, i => { opc = i; draw(); }));
      if (M.cores) M.cores.forEach((cr, i) => { const b = h("button", { className: i ? "" : "ativo", ariaLabel: "cor" }); b.style.background = cr; b.onclick = () => { cor = cr; $$("#coresEsm button").forEach(x => x.classList.toggle("ativo", x === b)); draw(); }; $("#coresEsm").appendChild(b); });
      if (M.extra) $("#extra").onchange = e => { extra = e.target.checked; draw(); };
      const nomes = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
      dias.forEach(d => {
        const fx = faixas(horDe(d.getDay())), sem = !N.hor || !N.hor.length;
        const b = h("button", { className: "dia", disabled: !sem && !fx.length }, `<small>${d.getTime() === hoje.getTime() ? "Hoje" : nomes[d.getDay()]}</small><b>${d.getDate()}</b>`);
        b.onclick = () => { dia = d; hora = null; $$(".dia").forEach(x => x.classList.toggle("ativo", x === b)); horas(); draw(); };
        $("#dias").appendChild(b);
      });
      function horas() {
        const w = $("#horas"); w.innerHTML = "";
        let fx = faixas(horDe(dia.getDay())); if (!N.hor || !N.hor.length) fx = [[540, 1080]];
        const passo = ["lava", "mec", "lavand"].includes(N.tema) ? 60 : 30, agora = new Date(), ehHoje = dia.getTime() === hoje.getTime();
        const slots = []; fx.forEach(([a, b]) => { for (let m = Math.ceil(a / passo) * passo; m <= Math.min(b, 1440) - passo; m += passo) slots.push(m); });
        if (!slots.length) { w.innerHTML = `<small style="color:var(--suave)">Sem horários nesse dia</small>`; return; }
        slots.forEach((m, i) => {
          const t = `${String(m / 60 | 0).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
          const ocupado = ((dia.getDate() * 7 + i * 3) % 5) === 0; // simula horários já preenchidos
          const b = h("button", { className: "hora", textContent: t, disabled: ocupado || (ehHoje && m <= agora.getHours() * 60 + agora.getMinutes() + 30) });
          b.onclick = () => { hora = t; $$(".hora").forEach(x => x.classList.toggle("ativo", x === b)); draw(); };
          w.appendChild(b);
        });
      }
      function total() { const m = M.opcao ? M.opcao.itens[opc].m : 1, base = [...servSel].reduce((a, n) => a + T.produtos.find(p => p.n === n).p, 0); return (N.tema === "lavand" ? base * m : base * (m || 1)) + (extra ? M.extra.p : 0); }
      function draw() {
        $$(".serv").forEach(b => b.classList.toggle("ativo", servSel.has(b.dataset.n)));
        $$(".add").forEach(b => b.classList.toggle("on", servSel.has(b.dataset.n)));
        if (M.cores) $("#unhas").style.setProperty("--esm", cor), $$("#unhas i").forEach(i => i.style.background = cor);
        $("#tLista").innerHTML = servSel.size ? [...servSel].map(n => `<li><span>${esc(n)}</span><span>${brl(T.produtos.find(p => p.n === n).p)}</span></li>`).join("") + (M.opcao ? `<li><span>${esc(M.opcao.nome)}</span><span>${esc(M.opcao.itens[opc].n)}</span></li>` : "") + (extra ? `<li><span>${esc(M.extra.nome)}</span><span>${brl(M.extra.p)}</span></li>` : "") : `<li style="opacity:.6">Escolha pelo menos 1 serviço</li>`;
        $("#tDia").textContent = dia ? `${nomes[dia.getDay()]} ${dia.getDate()}/${dia.getMonth() + 1}` : "—";
        $("#tHora").textContent = hora || "—";
        $("#tTot").textContent = brl(total());
        const n = servSel.size, q = $("#qtdSacola"); q.textContent = n; q.classList.toggle("tem", n > 0);
      }
      draw();
      $("#agB").onclick = () => {
        if (!servSel.size) return toast("Escolha pelo menos 1 serviço 🙂");
        if (!dia || !hora) return toast("Escolha o dia e o horário 📅");
        const nome = $("#agNome").value.trim();
        zap(`Olá, ${N.nome}! 📅 Quero agendar${nome ? `, aqui é ${nome}` : ""}:\n\n${[...servSel].map(n => "• " + n).join("\n")}` +
          (M.opcao ? `\n• ${M.opcao.nome}: ${M.opcao.itens[opc].n}` : "") + (M.cores ? `\n• Cor do esmalte: ${cor}` : "") + (extra ? `\n• ${M.extra.nome}` : "") +
          `\n\n🗓️ ${nomes[dia.getDay()]}, ${dia.getDate()}/${dia.getMonth() + 1} às ${hora}\n💰 Total estimado: ${brl(total())}\n\nPode confirmar?`);
        confete($("#ticket"));
      };
    }
  };
  MODS[M.tipo]();
  filtrar("todos");

  /* ---------- SACOLA (pedidos) ---------- */
  let sacola = [];
  const chave = "sacola-" + location.pathname;
  try { if (pedido) sacola = JSON.parse(localStorage.getItem(chave)) || []; } catch (e) {}
  const salvar = () => { try { localStorage.setItem(chave, JSON.stringify(sacola)); } catch (e) {} };
  function addSacola(item, origem) { const ex = sacola.find(x => x.id === item.id); ex ? ex.q++ : sacola.push({ ...item, q: 1 }); salvar(); voar(item, origem); drawSacola(); toast(`${item.nome} na sacola ✓`); }
  function voar(item, o) {
    const alvo = $("#btnTopo"); if (!o || !item.foto) return pular(alvo);
    const a = o.getBoundingClientRect(), d = alvo.getBoundingClientRect(), im = h("img", { src: item.foto, className: "voando" });
    im.style.left = a.left + a.width / 2 - 30 + "px"; im.style.top = a.top + a.height / 2 - 30 + "px"; document.body.appendChild(im);
    requestAnimationFrame(() => requestAnimationFrame(() => { im.style.left = d.left + "px"; im.style.top = d.top - 7 + "px"; im.style.transform = "scale(.3)"; im.style.opacity = ".6"; }));
    setTimeout(() => { im.remove(); pular(alvo); }, 800);
  }
  function pular(el) { el.classList.remove("pulo"); void el.offsetWidth; el.classList.add("pulo"); }
  function drawSacola() {
    if (!pedido) return;
    const n = sacola.reduce((a, x) => a + x.q, 0), q = $("#qtdSacola"); q.textContent = n; q.classList.toggle("tem", n > 0);
    $("#totalSacola").textContent = brl(sacola.reduce((a, x) => a + x.q * x.preco, 0));
    $("#itensSacola").innerHTML = sacola.length ? sacola.map((x, i) => `<div class="item">${x.foto ? `<img src="${x.foto}" alt="">` : `<span class="ic">${x.ic || "⭐"}</span>`}
      <div><h4>${esc(x.nome)}</h4><small>${x.desc ? esc(x.desc) + " · " : ""}${brl(x.preco)}</small></div>
      <div class="qtd"><button data-i="${i}" data-d="-1">−</button>${x.q}<button data-i="${i}" data-d="1">+</button></div></div>`).join("") : `<p class="vazio">Sua sacola está vazia.</p>`;
    $$(".qtd button").forEach(b => b.onclick = () => { const it = sacola[b.dataset.i]; it.q += +b.dataset.d; if (it.q <= 0) sacola.splice(b.dataset.i, 1); salvar(); drawSacola(); });
  }
  drawSacola();
  const abrir = on => { $("#gaveta").classList.toggle("aberta", on); $("#veu").classList.toggle("on", on); };
  $("#btnTopo").onclick = () => pedido ? abrir(true) : irModulo();
  $("#fechaSacola").onclick = $("#veu").onclick = () => abrir(false);
  $("#cEntrega").onchange = e => $("#lEnd").hidden = !/Entrega/.test(e.target.value);
  $("#enviarPedido").onclick = () => {
    if (!sacola.length) return toast("Adicione algum item primeiro 🙂");
    const nome = $("#cNome").value.trim(), ent = $("#cEntrega").value, end = $("#cEnd").value.trim();
    zap(`Olá, ${N.nome}! 🛒 Quero fazer um pedido${nome ? `, aqui é ${nome}` : ""}:\n\n` + sacola.map(x => `• ${x.q}x ${x.nome}${x.desc ? ` (${x.desc})` : ""} — ${brl(x.q * x.preco)}`).join("\n") +
      `\n\n*Total: ${brl(sacola.reduce((a, x) => a + x.q * x.preco, 0))}*\n${ent}${/Entrega/.test(ent) && end ? `: ${end}` : ""}`);
  };

  /* ---------- HORÁRIOS + MAPA ---------- */
  const hojeIdx = new Date().getDay();
  if (N.hor && N.hor.length) {
    const ab = abertoAgora();
    $("#statusAberto").innerHTML = `<span class="aberto ${ab ? "sim" : "nao"}"><i></i>${ab ? "Aberto agora" : "Fechado agora"}</span>`;
    $("#listaHor").innerHTML = N.hor.map(([d, t]) => `<li class="${d === DIAS[hojeIdx] ? "hoje" : ""}"><span>${d}</span><b>${esc(t)}</b></li>`).join("");
  }
  const mapa = $("#mapa"); let mapaOk = false;
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting && !mapaOk) { mapaOk = true; mapa.insertAdjacentHTML("afterbegin", `<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(N.nome + " " + (N.end || N.cidade || ""))}&z=16&output=embed"></iframe>`); o.disconnect(); } }, { rootMargin: "300px" }).observe(mapa);

  /* ---------- GALERIA ---------- */
  const gal = [...new Set(T.produtos.map(p => p.f))].slice(0, 5);
  $("#galeria").innerHTML = gal.map(f => `<img src="${foto(f)}" alt="" loading="lazy">`).join("");

  /* ---------- AVISOS / REVELAR ---------- */
  let tT; function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tT); tT = setTimeout(() => el.classList.remove("on"), 2200); }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".revela").forEach(el => io.observe(el));
})();
