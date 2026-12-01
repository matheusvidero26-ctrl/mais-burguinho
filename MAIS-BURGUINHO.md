# Mais Burguinho: o que está no site e o que falta

Montado a partir da demo Capiá (mesma estrutura, mesmo movimento), com as informações públicas do
Instagram @maisburguinho e do linkme.bio/maisburguinho (nov/2026). O guia técnico está no `CLAUDE.md` / `AGENTS.md`.

## Rodar no PC

Node 20.19+ (ou 22.12+). Na pasta: `npm install`, depois `npm run dev` (abre em http://localhost:5173).
Versão final: `npm run build`; a pasta `dist/` vai para a hospedagem.

## Já é do Mais Burguinho

- **Logo**: o selo dos três mini burgers no espeto, redesenhado em vetor numa cor só (`src/marca/mascote.js`;
  cópia solta em `arquivos/logo-mais-burguinho.svg`). Está no cabeçalho, no selo redondo, cruzando a tela nos
  apelidos e no círculo do rodapé.
- **Dados** (`MARCA` em `src/config.js`): São Paulo, Moema, Tatuapé e Imirim; horário do destaque "Horário"
  (seg fechado; ter a qui 17h–23h; sex 17h–0h; sáb 12h–0h; dom 12h–23h); @maisburguinho; WhatsApp (11) 94593-1890
  nos botões "Pedir" e no ícone do rodapé.
- **Textos**: "Mais minis, mais sabor." (sugestão; troque se o cliente tiver slogan), apelidos (Mais, Burguinho,
  Os minis, O rodízio), selos da casa (Mini burgers, Mini dogs, Opção veggie, Shakes fofos, Três casas) e o parágrafo
  da casa, escrito com o que é público: rodízio, mini dogs, entradas, opção vegetariana e shakes fofos.
- **Categorias**: Mini burgers, Entradas, Shakes, Sobremesas.

## Conferir com a fonte instalada ([conferir] no CSS)

- O nome gigante do rodapé ("mais minis. mais sabor.") tem que ir de margem a margem sem cortar: `src/styles/rodape.css`.

## Ainda é da demo

| o quê | onde |
|---|---|
| Itens do cardápio (nomes, ingredientes): são exemplos, combinando com as fotos da demo | `CARDAPIO` em `src/config.js` |
| Fotos dos lanches (recortes com fundo transparente, mesmo ângulo) | `public/img/produtos/` |
| Fotos do lugar (5, 3:2): são da Capiá | `public/img/fotos/` |
| Cartões do mural (mostram "@capia.burger") | `public/img/mural/` |
| Cores (amarelo, vermelho, verde, carvão); a marca usa preto, branco e amarelo | `src/styles/tokens.css` |
| Formulário de e-mail (não envia) | `src/motion/mural.js` |

## Pedir ao cliente

- Cardápio dos minis (nomes de verdade; o rodízio tem 40 a 50 sabores, escolher os 6 que vão para o site)
- Fotos dos minis, das entradas, dos shakes na boia e das três casas
- Endereços completos de Tatuapé e Imirim (o perfil só traz o de Moema: Alameda dos Anapurus, 1991)
- Se o horário vale para as três casas
- Logo em vetor (o do site foi redesenhado a partir da foto de perfil)
- Se quer mostrar o preço do rodízio (ex.: a promoção de quarta, R$ 49,90)

## Valores e horários (dez/2026, passados pelo cliente)

Seção nova `src/sections/valores.html` + `src/styles/valores.css`, entre a casa e o rodapé, com link "Valores" no menu.
Para mudar preço ou horário, edite as tabelas direto no `valores.html`; o horário do rodapé fica em `MARCA.horario`
(`src/config.js`). O botão "Consultar reserva" abre o WhatsApp (11) 94593-1890 com uma mensagem pronta.
Horário do Mais Pizzinha não foi passado: a ficha dele mostra só os valores.
