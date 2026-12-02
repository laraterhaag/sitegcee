# Site do GCEE — Grupo Cataratas de Eficiência Energética

Site estático (HTML + CSS + JavaScript puro, sem dependências nem etapa de build).

## Estrutura

```
index.html                 estrutura e textos de todas as seções
css/style.css              estilos (cores, layout, responsivo, modo escuro)
js/script.js               notícias, parceiros, menu e animações
assets/
  gcee-logo.png            logo colorido (fundo transparente)
  gcee-logo-branco.png     logo para fundos escuros
  gcee-escudo.png          escudo do tucano (também usado como favicon)
  foto-*.webp              fotos da equipe
  parceiros/*.png          logos dos patrocinadores
```

## Como editar

Textos e seções ficam no `index.html`; notícias e parceiros no `js/script.js`; cores no `css/style.css`.

- **Notícias:** em `js/script.js`, edite a lista `news`. Cada notícia tem `date`, `src` (veículo), `title`, `text` e `url`.
  Use `img: "assets/sua-foto.webp"` para mostrar uma foto, ou `art: ["3º", "Indianápolis 2026"]` para um cartão com destaque em texto.
  Coloque `feat: true` em uma só notícia para ela aparecer grande. Mantenha **5 notícias** (ou 8, 11…) para a grade fechar sem buracos.
- **Parceiros:** edite a lista `partners` (`["Nome", "arquivo-do-logo-sem-.png", "https://site"]`). Coloque o logo em `assets/parceiros/`.
  Sem logo, deixe o 2º campo vazio (`""`) e aparece o nome em texto; sem site, deixe o 3º campo vazio.
- **História:** a linha do tempo fica na seção `id="historia"`, um `<li>` por marco. A classe `big` destaca o marco em verde.
- **Cores:** no topo de `css/style.css`: `--navy` (#071B46), `--cyan` (#0DA2E7), `--green` (#21C45D).

## Como publicar no gcee.unioeste.br

1. Hospede a pasta inteira em qualquer serviço de site estático (GitHub Pages, Vercel, Netlify) ou no servidor do NTI da Unioeste.
2. Peça ao NTI para apontar o subdomínio `gcee.unioeste.br` para a nova hospedagem.
3. Recomendado: guardar o código num repositório GitHub de uma conta do próprio grupo, para as próximas equipes terem acesso.

## A conferir antes de publicar

- Incluir um e-mail oficial do grupo no rodapé (hoje o contato é pelo WhatsApp do site antigo e pelas redes).
- A carta de patrocínio do site antigo (`/carta-patrocinio.pdf`) não foi copiada; se quiserem, coloquem o PDF na pasta e adicionem um botão na seção de parceiros.
- Os textos da História e das Notícias vêm de matérias públicas (Unioeste, Agência Estadual de Notícias, 100fronteiras). Vale a equipe revisar datas e colocações.
