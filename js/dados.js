/* ============================================================
   DADOS DO SITE — Silvyheires & Antônio
   Único arquivo de textos e momentos. Fácil de editar.
   ============================================================ */

const DADOS = {
  casal: ["Antônio", "Silvyheires"],
  data: "04/02/2026",

  // Texto exato da carta final (não altere sem combinar com o Antônio)
  carta: "Meu amor,\n\nPor muito tempo estive cego e não enxerguei o quanto estava destruindo a nossa relação. Peço desculpas por todas as vezes que agi por impulso e machuquei você. Nunca quis te machucar, e nunca quis que a gente acabasse.\n\nDesde o dia em que terminamos, penso em todas as formas de te mostrar o quanto te amo e o quanto quero consertar as coisas entre nós.\n\nNão sou muito bom com palavras, nem sempre com atitudes, e às vezes não sei demonstrar o que sinto. Mas eu sinto, e gosto de fazer as coisas por você.\n\nTenho reparado nas atitudes minhas que fizeram você se afastar e decidir terminar. Algumas delas eu repeti e machuquei você, e não quero mais fazer você se sentir assim.\n\nSinto falta do nosso carinho e do nosso cuidado. Sinto falta de todas as vezes em que saímos e fizemos coisas simples que, pela nossa companhia, se tornavam algo maravilhoso.\n\nEu te amo muito, meu amor. Quero viver muitas coisas com você, pelo resto da vida. É você que eu amo.",

  // Três discos / lados. Os tempos são os trechos exatos (segundos).
  musicas: [
    {
      id: "lado-a",
      arquivo: "assets/musicas/lado-a.mp3",
      inicio: 84,
      fim: 113,
      titulo: "Toca Discos",
      artista: "Flora Matos",
      lado: "A",
      trecho: "1:24 → 1:53",
    },
    {
      id: "lado-b",
      arquivo: "assets/musicas/lado-b.mp3",
      inicio: 93,
      fim: 103,
      titulo: "Noite Perfeita",
      artista: "Brandão85",
      lado: "B",
      trecho: "1:33 → 1:43",
    },
    {
      id: "lado-c",
      arquivo: "assets/musicas/lado-c.mp3",
      inicio: 182,
      fim: 205,
      titulo: "Heaven",
      artista: "Bryan Adams",
      lado: "C",
      trecho: "3:02 → 3:25",
    },
  ],

  // MOMENTOS: ["arquivo dentro de assets/", "lado A, B ou C", "data", "legenda"]
  // A ordem das linhas é a ordem na tela. Para mudar de disco, troque a letra A, B ou C.
  // Escreva a legenda entre as últimas aspas.
  momentos: [
    ["videos/360a12edae6a407fba31d723e9ad325e.mp4", "A", "", "O comecinho de toda a nossa história, que saudades de você, amor."],
    ["fotos/IMG_8349.jpg", "A", "29/11/2025", "Nós no seu apartamento aonde adorávamos ir."],
    ["videos/IMG_0152.mp4", "A", "22/12/2025", "Você usando minha camisa do Messi para finalizar o cabelo, kkkk."],
    ["videos/IMG_0369.mp4", "A", "25/12/2025", "Eu, você e Cesar na piscina da sua casa conversando juntos."],
    ["fotos/IMG_0098.jpg", "A", "01/02/2026", "Sair combinando com você era tão bom."],
    ["fotos/IMG_1754.jpg", "A", "01/02/2026", "Nós no seu apartamento depois de passar o dia na piscina f1 e ouvindo música."],
    ["videos/IMG_3326.mp4", "A", "06/04/2026", "Você e Mel juntinhas depois de acordar e, como sempre, eu brincando com você."],
    ["videos/IMG_3506.mp4", "A", "20/04/2026", "Você aqui em casa brincando e resenhando comigo, como sempre."],
    ["fotos/IMG_3790.jpg", "A", "09/05/2026", "Uma das fotos mais lindas, você e Mel juntas de novo kkkkkkkkk."],
    ["fotos/IMG_4627.jpg", "B", "13/06/2026", "Você segurando o buquê que eu te dei. Meus olhos brilharam vendo você segurá-lo com esse sorriso."],
    ["fotos/IMG_5073.jpg", "B", "02/08/2026", "Você fazendo pose depois da gente ter ido no cinema, você estava linda."],
    ["fotos/IMG_5162.jpg", "B", "08/08/2026", "A gente depois de ter acabado de acordar, inventando moda kkkkkkkkkkk"],
    ["fotos/IMG_6286.jpg", "B", "06/09/2026", "Nós depois de ter ido no Vitu Pizza e charradãooooooo kkkkkkk."],
    ["fotos/IMG_6287.jpg", "B", "06/09/2026", "E combinando como sempre."],
    ["fotos/263FA50A-CB14-41E5-91BE-FA5D3586F424.jpg", "B", "07/09/2026", "Mandando foto para mainha em Olinda."],
    ["videos/IMG_6856.mp4", "B", "06/10/2026", "Você charradona encarando o brownie ou algo assim, não lembro kkkkkkkkk."],
    ["fotos/9df47ef1-a506-499a-9580-42d29bd62f1a.jpg", "B", "18/10/2026", "A gente antes de ir para a praia. Que saudades de ir à praia com você."],
    ["videos/3061f73a-b86a-4bfc-9a1f-2a5d72437e23.mp4", "C", "18/10/2026", "Você e eu como sempre muito juntinhos em todos os lugares possíveis. Você maravilhosa como sempre."],
    ["videos/IMG_7830.mp4", "C", "02/11/2026", "Se agarrando depois da praia, mais uma vez kkkkkkkkk."],
    ["videos/IMG_7831.mp4", "C", "02/11/2026", "Que saudades de você, garota."],
    ["fotos/IMG_7841.jpg", "C", "02/11/2026", "A gente ama tirar foto mesmo né kkkkkkkkkk."],
    ["fotos/IMG_7858.jpg", "C", "02/11/2026", "A vista mais linda que existe."],
    ["fotos/IMG_7861.jpg", "C", "02/11/2026", "O sorriso pelo qual me apaixono todas as vezes que vejo."],
  ],
};
