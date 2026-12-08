{
  const news = [
    { feat: true, img: "assets/foto-parana-faz-ciencia.webp", alt: "Protótipo a hidrogênio do GCEE em exposição no Paraná Faz Ciência", date: "11 nov. 2026", src: "Unioeste",
      title: "Veículo movido a hidrogênio da Unioeste é destaque no Paraná Faz Ciência",
      text: "O GCEE apresentou o carro a hidrogênio verde no evento e relembrou o 1º lugar no Brasil e o 3º lugar em Indianápolis.",
      url: "https://www.unioeste.br/portal/central-de-noticias/86348-veiculo-movido-a-hidrogenio-da-unioeste-e-destaque-no-parana-faz-ciencia" },
    { art: ["3º", "Indianápolis 2026"], date: "abr. 2026", src: "100fronteiras",
      title: "Equipe de Foz conquista 3º lugar mundial em eficiência energética",
      text: "GCEE sobe ao pódio do Conceito Urbano a hidrogênio na Shell Eco-marathon Americas.",
      url: "https://100fronteiras.com/inovacao/noticia/equipe-de-foz-conquista-3o-lugar-mundial-em-eficiencia-energetica/" },
    { art: ["EUA", "rumo a Indianápolis"], date: "31 mar. 2026", src: "Agência Estadual de Notícias",
      title: "Equipe de estudantes da Unioeste participa de maratona de tecnologia nos EUA",
      text: "Delegação de nove integrantes leva o único Conceito Urbano a hidrogênio da América Latina.",
      url: "https://www.parana.pr.gov.br/aen/Noticia/Equipe-de-estudantes-da-Unioeste-participa-de-maratona-de-tecnologia-nos-EUA" },
    { img: "assets/foto-equipe-vitoria.webp", alt: "Equipe do GCEE com o cheque de campeã do Conceito Urbano a hidrogênio", date: "ago. 2025", src: "Unioeste",
      title: "Unioeste é campeã na Shell Eco-marathon com carro movido a hidrogênio",
      text: "Vitória no Conceito Urbano garante a vaga para a etapa internacional de 2026.",
      url: "https://www.unioeste.br/portal/central-de-noticias/81305-unioeste-e-campea-na-shell-eco-marathon-com-carro-movido-a-hidrogenio" },
    { art: ["1ª", "da América Latina"], date: "9 abr. 2025", src: "Agência Estadual de Notícias",
      title: "Carro a hidrogênio de alunos da Unioeste tem classificação inédita no Shell Eco-Marathon",
      text: "Primeira equipe latino-americana aprovada na inspeção técnica da categoria em Indianápolis.",
      url: "https://www.parana.pr.gov.br/aen/Noticia/Carro-hidrogenio-de-alunos-da-Unioeste-tem-classificacao-inedita-no-Shell-Eco-Marathon" }
  ];
  const partners = [
    ["Shell", "shell", "https://www.shell.com.br/"],
    ["Itaipu Binacional", "itaipu", "https://www.itaipu.gov.br/"],
    ["Itaipu Parquetec", "pti", "https://www.pti.org.br/"],
    ["Governo do Paraná", "gov-pr", "https://www.pr.gov.br/"],
    ["XBRI Pneus", "xbri", "https://www.xbri.com.br/"],
    ["Swagelok", "swagelok", "https://www.swagelok.com/"],
    ["Horizon Fuel Cell", "horizon", "https://www.horizonfuelcell.com/"],
    ["Leser", "leser", "https://www.leser.com/"],
    ["H2 Helium", "h2helium", ""],
    ["Unila", "unila", "https://portal.unila.edu.br/"],
    ["Fundep", "fundep", ""],
    ["Labmaker Iguaçu", "labmaker", ""],
    ["LabIoT Unioeste", "labiot", ""],
    ["Receita Federal", "receita-federal", "https://www.gov.br/receitafederal/pt-br"],
    ["Altair Cycles", "altair-cycles", ""],
    ["3Di Engenharia", "", ""]
  ];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.getElementById("news").innerHTML = news.map(n => `
    <a class="post${n.feat ? " feat" : ""} reveal" href="${esc(n.url)}">
      ${n.img ? `<div class="pic"><img src="${esc(n.img)}" alt="${esc(n.alt)}" loading="lazy"></div>`
              : `<div class="pic art" aria-hidden="true"><b>${esc(n.art[0])}<small>${esc(n.art[1])}</small></b></div>`}
      <div class="body">
        <div class="meta"><time>${esc(n.date)}</time><span>· ${esc(n.src)}</span></div>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.text)}</p>
        <span class="more">Ler matéria →</span>
      </div>
    </a>`).join("");

  document.getElementById("logos").innerHTML = partners.map(([name, file, url]) => {
    const inner = file ? `<img src="assets/parceiros/${esc(file)}.png" alt="${esc(name)}" loading="lazy">` : `<span class="t">${esc(name)}</span>`;
    const label = file ? `<span class="nm">${esc(name)}</span>` : "";
    return url ? `<a class="logo" href="${esc(url)}" title="${esc(name)}">${inner}${label}</a>` : `<div class="logo" title="${esc(name)}">${inner}${label}</div>`;
  }).join("");

  const car = document.getElementById("galeria");
  if (car) {
    const track = car.querySelector(".slides"), slides = [...track.children], dotBox = car.querySelector(".dots");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    dotBox.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Ir para a foto ${i + 1} de ${slides.length}"></button>`).join("");
    const dots = [...dotBox.children];
    let cur = 0, raf = 0, timer = 0, hover = false, visible = false;
    const go = i => {
      cur = (i + slides.length) % slides.length;
      track.scrollTo({ left: cur * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
    };
    const mark = () => {
      cur = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach((d, k) => d.setAttribute("aria-current", k === cur ? "true" : "false"));
    };
    const restart = () => {
      clearInterval(timer);
      if (!reduce) timer = setInterval(() => { if (!hover && visible && !document.hidden) go(cur + 1); }, 5000);
    };
    track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(mark); }, { passive: true });
    car.querySelector(".prev").addEventListener("click", () => { go(cur - 1); restart(); });
    car.querySelector(".next").addEventListener("click", () => { go(cur + 1); restart(); });
    dots.forEach((d, k) => d.addEventListener("click", () => { go(k); restart(); }));
    track.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); restart(); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); restart(); }
    });
    car.addEventListener("mouseenter", () => { hover = true; });
    car.addEventListener("mouseleave", () => { hover = false; });
    car.addEventListener("focusin", () => { hover = true; });
    car.addEventListener("focusout", () => { hover = false; });
    track.addEventListener("touchstart", restart, { passive: true });
    window.addEventListener("resize", () => track.scrollTo({ left: cur * track.clientWidth }));
    const seen = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    seen.observe(car);
    mark();
    restart();
  }

  document.getElementById("yr").textContent = new Date().getFullYear();

  const burger = document.getElementById("burger"), menu = document.getElementById("menu");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

  const links = [...menu.querySelectorAll('a[href^="#"]:not(.cta)')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id)); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

  const rev = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(el => rev.observe(el));
}
