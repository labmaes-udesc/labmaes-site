#!/usr/bin/env node
// Gera as composições de módulos da marca (spec da Fase 2, seção 2.3) em design-systems/marca/modulos/.
// Uso, da raiz do repositório: node tools/ds/gerar-modulos.mjs
// Todo desenho sai de uma primitiva só: o retângulo em unidades de 100, com cada canto reto ou em
// quarto de círculo, como nos módulos do Manual de Marca (assets/graphics/module-labmaes-*.svg).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SAIDA = "design-systems/marca/modulos";
const U = 100;
const COR = {
  azul: "#302A66", vermelho: "#B10000", verde: "#00523C",
  laranja: "#F44F21", rosa: "#F4BEBE", gelo: "#F0F0FF",
};

/** Caminho de um módulo: posição e tamanho em unidades; cantos [se, sd, id, ie] em unidades de raio. */
function caminho(x, y, l, a, [se, sd, id, ie]) {
  const n = (v) => +(v * U).toFixed(2);
  const arco = (r, dx, dy) => (r ? `a${n(r)} ${n(r)} 0 0 1 ${n(dx)} ${n(dy)}` : "");
  return [
    `M${n(x + se)} ${n(y)}`, `H${n(x + l - sd)}`, arco(sd, sd, sd),
    `V${n(y + a - id)}`, arco(id, -id, id), `H${n(x + ie)}`, arco(ie, -ie, -ie),
    `V${n(y + se)}`, arco(se, se, -se), "Z",
  ].join("");
}

const m = (cor, x, y, l, a, cantos = [0, 0, 0, 0]) => ({ cor, x, y, l, a, cantos });

// Entrada do hero: os módulos se encaixam uma vez, em cascata leve (spec 2.5). Parada com movimento reduzido.
const ENTRADA = `<style>
.e{animation:e .62s cubic-bezier(.3,1.25,.5,1) both;transform-box:fill-box;transform-origin:center}
@keyframes e{from{opacity:0;transform:translateY(22px) scale(.95)}}
@media (prefers-reduced-motion:reduce){.e{animation:none}}
</style>`;

function svg({ l, a, fundo, modulos, foto, entrada }) {
  const partes = [];
  if (fundo) partes.push(`<rect width="${l * U}" height="${a * U}" fill="${COR[fundo]}"/>`);
  modulos.forEach((p, i) => {
    const d = caminho(p.x, p.y, p.l, p.a, p.cantos);
    const anim = entrada ? ` class="e" style="animation-delay:${80 + i * 35}ms"` : "";
    if (p.cor === "foto") {
      const dados = readFileSync(foto).toString("base64");
      partes.push(
        `<clipPath id="f"><path d="${d}"/></clipPath><g${anim}><image clip-path="url(#f)" x="${p.x * U}" y="${p.y * U}" width="${p.l * U}" height="${p.a * U}" preserveAspectRatio="xMidYMid slice" href="data:image/webp;base64,${dados}"/></g>`,
      );
    } else partes.push(`<path${anim} d="${d}" fill="${COR[p.cor]}"/>`);
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l * U} ${a * U}" width="${l * U}" height="${a * U}">${entrada ? ENTRADA : ""}${partes.join("")}</svg>\n`;
}

const FOTO = "design-systems/marca/fotos/plano-de-acao.webp";

const composicoes = {
  // Hero em galeria: 13 x 3, de ponta a ponta. A foto fica no centro e as laterais podem ser cortadas
  // pela largura da tela, então nada essencial mora nas bordas.
  "hero-galeria": {
    l: 13, a: 3, entrada: true, foto: FOTO,
    modulos: [
      m("foto", 5, 0, 3, 3, [1.5, 0, 1.5, 0]),
      m("vermelho", 4, 1, 1, 2, [1, 0, 0, 0]),
      m("laranja", 8, 1, 2, 2, [1, 1, 0, 1]),
      m("verde", 3, 0, 2, 1, [0, 1, 0, 1]),
      m("azul", 8, 0, 2, 1, [1, 0, 1, 0]),
      m("rosa", 3, 1, 1, 1, [0, 0, 0, 1]),
      m("rosa", 10, 0, 1, 3, [0.5, 0.5, 0, 0]),
      m("azul", 3, 2, 1, 1, [0, 1, 0, 0]),
      m("azul", 1, 0, 2, 2, [1, 1, 1, 0]),
      m("vermelho", 11, 0, 1, 1, [0, 1, 0, 0]),
      m("laranja", 1, 2, 2, 1, [1, 0, 1, 0]),
      m("verde", 11, 1, 2, 2, [1, 1, 1, 0]),
      m("rosa", 0, 0, 1, 3, [0.5, 0.5, 0, 0]),
      m("laranja", 12, 0, 1, 1, [0, 0, 0, 1]),
    ],
  },
  // Hero em tablet e celular: 5 x 4, a foto no centro e módulos em volta
  "hero-galeria-alta": {
    l: 5, a: 4, entrada: true, foto: FOTO,
    modulos: [
      m("foto", 1, 0, 3, 3, [1.5, 0, 1.5, 0]),
      m("rosa", 0, 0, 1, 2, [0.5, 0.5, 0, 0]),
      m("verde", 4, 0, 1, 1, [0, 0, 1, 0]),
      m("vermelho", 0, 2, 1, 1, [0, 0, 0, 1]),
      m("azul", 4, 1, 1, 2, [1, 0, 0, 0]),
      m("azul", 0, 3, 1, 1, [0, 1, 0, 0]),
      m("laranja", 1, 3, 2, 1, [1, 0, 1, 0]),
      m("rosa", 3, 3, 1, 1, [0, 0, 0, 1]),
      m("vermelho", 4, 3, 1, 1, [1, 0, 0, 0]),
    ],
  },
  // Momento do Laboratório: três quadros 4 x 3
  ensino: {
    l: 4, a: 3, fundo: "rosa",
    modulos: [
      m("vermelho", 0, 2, 1, 1, [1, 0, 0, 0]),
      m("azul", 1, 1, 1, 2, [1, 0, 0, 0]),
      m("verde", 2, 0, 1, 3, [1, 0, 0, 0]),
      m("laranja", 3, 0, 1, 1, [0.5, 0.5, 0.5, 0.5]),
      m("azul", 3, 1, 1, 2, [0.5, 0.5, 0, 0]),
    ],
  },
  pesquisa: {
    l: 4, a: 3, fundo: "verde",
    modulos: [
      m("gelo", 0, 0, 3, 3, [1.5, 1.5, 0, 1.5]),
      m("azul", 0.5, 0.5, 2, 2, [1, 1, 0, 1]),
      m("laranja", 1, 1, 1, 1, [0.5, 0.5, 0, 0.5]),
      m("rosa", 3, 2, 1, 1, [0, 0, 1, 0]),
      m("vermelho", 3, 0, 1, 1, [0, 0, 0, 1]),
    ],
  },
  extensao: {
    l: 4, a: 3, fundo: "azul",
    modulos: [
      m("laranja", 0, 0, 3, 1, [1, 0, 1, 0]),
      m("rosa", 1, 1, 3, 1, [1, 0, 1, 0]),
      m("vermelho", 0, 2, 3, 1, [1, 0, 1, 0]),
      m("verde", 3, 0, 1, 1, [0, 0, 0, 1]),
      m("verde", 0, 1, 1, 1, [0, 0, 1, 0]),
      m("laranja", 3, 2, 1, 1, [0, 1, 0, 0]),
    ],
  },
  // Produções: 3 x 2, sobre o bloco de cor do item
  anais: { l: 3, a: 2, modulos: [
    m("rosa", 0, 0, 3, 0.5, [0.5, 0, 0.5, 0]), m("gelo", 0, 0.5, 3, 0.5, [0.5, 0, 0.5, 0]),
    m("laranja", 0, 1, 3, 0.5, [0.5, 0, 0.5, 0]), m("gelo", 0, 1.5, 3, 0.5, [0.5, 0, 0.5, 0]),
  ] },
  livro: { l: 3, a: 2, modulos: [
    m("laranja", 0, 0, 1.5, 2, [1, 0, 0, 0]), m("gelo", 1.5, 0, 1.5, 2, [0, 1, 0, 0]),
    m("rosa", 1.5, 1, 1, 1, [0, 1, 0, 0]),
  ] },
  revista: { l: 3, a: 2, modulos: [
    m("gelo", 0, 0, 1, 1, [1, 0, 0, 0]), m("rosa", 1, 0, 1, 1, [0, 0, 1, 0]), m("laranja", 2, 0, 1, 1, [0, 1, 0, 0]),
    m("vermelho", 0, 1, 1, 1, [0, 0, 0, 1]), m("gelo", 1, 1, 1, 1, [1, 0, 0, 0]), m("rosa", 2, 1, 1, 1, [0, 0, 1, 0]),
  ] },
  // Projetos: 5 x 2, encostados no fim do bloco
  "projeto-docencia": { l: 5, a: 2, modulos: [
    m("azul", 0, 0, 2, 2, [1, 1, 1, 0]), m("laranja", 2, 0, 1, 1, [0, 0, 1, 0]),
    m("verde", 2, 1, 1, 1, [1, 0, 0, 0]), m("vermelho", 3, 0, 2, 2, [1, 0, 1, 1]),
  ] },
  "projeto-saberes": { l: 5, a: 2, modulos: [
    m("rosa", 0, 0, 1, 2, [0.5, 0.5, 0, 0]), m("laranja", 1, 1, 1, 1, [0, 1, 0, 0]),
    m("gelo", 2, 0, 1, 2, [0.5, 0.5, 0, 0]), m("rosa", 3, 1, 1, 1, [0, 1, 0, 0]),
    m("laranja", 4, 0, 1, 2, [0.5, 0.5, 0, 0]),
  ] },
  // Pessoa sem foto: 4 x 5, cabeça e ombros em módulos
  "pessoa-a": { l: 4, a: 5, fundo: "verde", modulos: [m("rosa", 1, 1, 2, 2, [1, 1, 1, 0]), m("laranja", 0, 3, 4, 2, [2, 2, 0, 0])] },
  "pessoa-b": { l: 4, a: 5, fundo: "rosa", modulos: [m("azul", 1, 1, 2, 2, [1, 1, 0, 1]), m("vermelho", 0, 3, 4, 2, [2, 2, 0, 0])] },
  // Ícone da aba
  icone: { l: 2, a: 2, modulos: [m("vermelho", 0, 0, 2, 2, [1, 1, 1, 0])] },
  "pessoa-c": { l: 4, a: 5, fundo: "azul", modulos: [m("laranja", 1, 1, 2, 2, [0, 1, 1, 1]), m("rosa", 0, 3, 4, 2, [2, 2, 0, 0])] },
};

mkdirSync(SAIDA, { recursive: true });
for (const [nome, c] of Object.entries(composicoes)) writeFileSync(`${SAIDA}/${nome}.svg`, svg(c));
console.log(`${Object.keys(composicoes).length} composições em ${SAIDA}/`);
