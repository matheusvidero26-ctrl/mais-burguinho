// Mais Burguinho: o selo dos três mini burgers no espeto (redesenhado em vetor, numa cor só, a partir do logo do
// Instagram @maisburguinho). Ocupa os quatro lugares que na demo eram as poses do mascote: 'em-pe' (logo do cabeçalho),
// 'sentado' (centro do selo redondo), 'lambreta' (o que cruza a tela nos apelidos) e 'deitado' (o círculo do recado).
// Cada um é um caminho preenchido (fill-rule evenodd: o queijo e o gergelim são vazados) que herda a cor do texto.
// O vite.config.js põe os quatro uma vez no HTML (<!-- @marca -->) e cada lugar usa <svg><use href="#capi-<pose>"/></svg>.
// A caixa começa em 0,0: o <use> desenha o símbolo a partir da origem, e alguns lugares cortam o que passa da caixa.
// O desenho original do Capiá continua em arquivos/src/marca/mascote.js.
const SELO = { caixa: [0, 0, 300, 122], d: 'M10 77.6A36 27.6 0 0 1 82 77.6ZM30.9 59.6a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM39.3 54.8a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM47.7 58.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM56.1 54.8a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM62.1 62a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM26.1 65.6a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM52.5 64.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM44.6 50V39.6H47.4V50ZM43.2 36.8a2.8 2.8 0 1 0 5.5 0a2.8 2.8 0 1 0 -5.5 0ZM12.4 80H79.6A3.6 3.6 0 0 1 79.6 87.2H12.4A3.6 3.6 0 0 1 12.4 80ZM38.2 81L53.8 81L46 86.4ZM13 89.6H79Q80.8 89.6 80.8 91.4V95.6Q80.8 104 72.4 104H19.6Q11.2 104 11.2 95.6V91.4Q11.2 89.6 13 89.6ZM218 77.6A36 27.6 0 0 1 290 77.6ZM238.9 59.6a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM247.3 54.8a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM255.7 58.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM264.1 54.8a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM270.1 62a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM234.1 65.6a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM260.5 64.4a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0ZM252.6 50V39.6H255.4V50ZM251.2 36.8a2.8 2.8 0 1 0 5.5 0a2.8 2.8 0 1 0 -5.5 0ZM220.4 80H287.6A3.6 3.6 0 0 1 287.6 87.2H220.4A3.6 3.6 0 0 1 220.4 80ZM246.2 81L261.8 81L254 86.4ZM221 89.6H287Q288.8 89.6 288.8 91.4V95.6Q288.8 104 280.4 104H227.6Q219.2 104 219.2 95.6V91.4Q219.2 89.6 221 89.6ZM90 74A60 46 0 0 1 210 74ZM147.6 28V10.6H152.4V28ZM145.4 6a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0ZM94 78H206A6 6 0 0 1 206 90H94A6 6 0 0 1 94 78ZM137 79.6L163 79.6L150 88.6ZM95 94H205Q208 94 208 97V104Q208 118 194 118H106Q92 118 92 104V97Q92 94 95 94ZM0 82H8V84.4H0ZM292 82H300V84.4H292Z' };
export const MASCOTE = {
  'em-pe': SELO,
  'sentado': SELO,
  'lambreta': SELO,
  'deitado': SELO,
};
