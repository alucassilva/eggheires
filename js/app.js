(() => {
  const $ = (id) => document.getElementById(id);
  const audio = $("musica"), video = $("midia-video"), img = $("midia-img");
  const prato = $("prato"), braco = $("braco");
  let lista = [], i = 0, espera, x0 = null;

  function tela(id) {
    document.querySelectorAll(".tela").forEach((t) => {
      const on = t.id === "tela-" + id;
      t.style.display = on ? "grid" : "none";
      t.classList.remove("ativa");
      if (on) requestAnimationFrame(() => t.classList.add("ativa"));
    });
  }
  const tocar = () => audio.play().catch(() => {});

  $("texto-carta").textContent = DADOS.carta;
  audio.loop = true;

  $("tela-capa").onclick = () => {
    const c = document.querySelector(".capa-wrap");
    if (c.classList.contains("abrindo")) return;
    c.classList.add("abrindo");
    setTimeout(() => { prato.classList.add("girando"); tela("lados"); }, 1500);
  };

  DADOS.musicas.forEach((m) => {
    const b = document.createElement("button");
    b.className = "lado";
    b.innerHTML = `<span class="lado-letra">${m.lado}</span><span class="lado-info">
      <span class="lado-titulo">${m.titulo}</span><span class="lado-artista">${m.artista}</span></span>`;
    b.onclick = () => {
      clearTimeout(espera);
      $("etiqueta-titulo").textContent = m.titulo;
      $("etiqueta-artista").textContent = m.artista;
      audio.src = m.arquivo;
      tocar();
      prato.classList.remove("parado");
      braco.classList.add("tocando");
      lista = DADOS.momentos.filter((x) => x[1] === m.lado);
      i = 0;
      espera = setTimeout(() => { if (lista.length) { tela("momentos"); mostrar(); } }, 1600);
    };
    $("lista-lados").appendChild(b);
  });

  function mostrar() {
    const [arq, , data, legenda] = lista[i];
    const ehVideo = arq.endsWith(".mp4");
    video.pause();
    img.classList.toggle("ativa", !ehVideo);
    video.classList.toggle("ativa", ehVideo);
    if (ehVideo) {
      video.muted = true;
      video.loop = true;
      video.src = "assets/" + arq;
      video.play().catch(() => {});
    } else {
      video.removeAttribute("src");
      img.src = "assets/" + arq;
    }
    tocar();
    $("momento-data").textContent = data;
    $("momento-legenda").textContent = legenda;
    $("indicador").textContent = `${i + 1} de ${lista.length}`;
  }

  function sair() {
    clearTimeout(espera);
    audio.pause();
    video.pause();
    braco.classList.remove("tocando");
    prato.classList.add("parado");
    tela("lados");
  }
  function passar(d) {
    if (i + d >= lista.length) return sair();
    i = Math.max(0, i + d);
    mostrar();
  }
  $("btn-next").onclick = () => passar(1);
  $("btn-prev").onclick = () => passar(-1);
  $("btn-fechar-lado").onclick = $("btn-voltar").onclick = sair;
  $("btn-carta").onclick = () => { sair(); tela("carta"); };
  $("envelope").onclick = (e) => e.currentTarget.classList.add("aberta");

  const palco = document.querySelector(".palco");
  palco.ontouchstart = (e) => (x0 = e.changedTouches[0].clientX);
  palco.ontouchend = (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) passar(dx < 0 ? 1 : -1);
  };
})();
