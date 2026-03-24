const WIKI_DATA = {
  characters: [
    {
      id: "bojack",
      name: "BoJack Horseman",
      actor: "Will Arnett",
      description: "Um cavalo de meia-idade, ex-estrela do seriado dos anos 90 'Horsin' Around'. Luta contra depressão, alcoolismo e o peso de um passado glorioso que não volta mais.",
      status: "Principal",
      seasons: "1–6",
      image: "https://upload.wikimedia.org/wikipedia/en/8/84/BoJack_Horseman_character.png",
      tags: ["Protagonista", "Cavalo", "Ator"]
    },
    {
      id: "diane",
      name: "Diane Nguyen",
      actor: "Alison Brie",
      description: "Escritora idealista e intelectual, ghostwriter das memórias de BoJack. Busca seu lugar no mundo enquanto navega entre relacionamentos e sua própria identidade.",
      status: "Principal",
      seasons: "1–6",
      image: "https://upload.wikimedia.org/wikipedia/en/4/4d/Diane_Nguyen.png",
      tags: ["Deuteragonista", "Humana", "Escritora"]
    },
    {
      id: "princess-carolyn",
      name: "Princess Carolyn",
      actor: "Amy Sedaris",
      description: "Gata ambiciosa e workaholic, agente e ex-namorada de BoJack. Sua vida pessoal sempre ficou em segundo plano diante da carreira.",
      status: "Principal",
      seasons: "1–6",
      image: "https://upload.wikimedia.org/wikipedia/en/7/79/Princess_Carolyn.png",
      tags: ["Suporte", "Gata", "Agente"]
    },
    {
      id: "todd",
      name: "Todd Chavez",
      actor: "Aaron Paul",
      description: "Humano despreocupado que mora de favor na casa de BoJack. Sem rumo na vida, mas com um coração imenso e ideias mirabolantes.",
      status: "Principal",
      seasons: "1–6",
      image: "https://upload.wikimedia.org/wikipedia/en/5/5d/Todd_Chavez.png",
      tags: ["Suporte", "Humano", "Assexual"]
    },
    {
      id: "mr-peanutbutter",
      name: "Mr. Peanutbutter",
      actor: "Paul F. Tompkins",
      description: "Labrador dourado eternamente otimista, rival (e inadvertidamente amigo) de BoJack. Ex-marido de Diane e estrela do seu próprio seriado.",
      status: "Principal",
      seasons: "1–6",
      image: "https://upload.wikimedia.org/wikipedia/en/3/3e/Mr._Peanutbutter.png",
      tags: ["Suporte", "Cachorro", "Ator"]
    },
    {
      id: "herb-kazzaz",
      name: "Herb Kazzaz",
      actor: "Stanley Tucci",
      description: "Criador de 'Horsin' Around' e melhor amigo de BoJack nos anos 90. Sua história com BoJack é um dos arcos mais impactantes da série.",
      status: "Recorrente",
      seasons: "1–2",
      image: "",
      tags: ["Recorrente", "Humano", "Roteirista"]
    }
  ],

  seasons: [
    {
      number: 1,
      year: 2014,
      episodes: 12,
      synopsis: "BoJack tenta ressuscitar a carreira escrevendo suas memórias com a ajuda de Diane. A temporada apresenta o mundo e os traumas de Hollywoo.",
      highlight: "BoJack Horseman: The BoJack Horseman Story, Chapter One"
    },
    {
      number: 2,
      year: 2015,
      episodes: 12,
      synopsis: "BoJack filma 'Secretariat' e lida com o reencontro com Herb Kazzaz. Explora temas de redenção, arrependimento e segunda chances.",
      highlight: "Let's Find Out"
    },
    {
      number: 3,
      year: 2016,
      episodes: 12,
      synopsis: "A temporada do Oscar. BoJack tenta ganhar a estatueta enquanto a série atinge novos níveis de profundidade emocional.",
      highlight: "Fish Out of Water"
    },
    {
      number: 4,
      year: 2017,
      episodes: 12,
      synopsis: "BoJack visita sua cidade natal e descobre segredos da família. Foco na relação com a mãe Beatrice e no legado de traumas geracionais.",
      highlight: "Time's Arrow"
    },
    {
      number: 5,
      year: 2018,
      episodes: 12,
      synopsis: "BoJack protagoniza a série 'Philbert' enquanto cai mais fundo no vício. A linha entre ficção e realidade se dissolve.",
      highlight: "Free Churro"
    },
    {
      number: 6,
      year: 2019,
      episodes: 16,
      synopsis: "A temporada final. BoJack vai para reabilitação enquanto seus erros passados voltam à tona. Um final ao mesmo tempo brutal e honesto.",
      highlight: "The View From Halfway Down"
    }
  ],

  gallery: [
    {
      id: 1,
      title: "BoJack em Hollywoo",
      caption: "A famosa placa de Hollywoo — sem o D desde a 1ª temporada",
      category: "Cenário",
      color: "#F4C430",
      image: "../img/Bojack%20horseman.jpg"
    },
    {
      id: 2,
      title: "Horsin' Around",
      caption: "O sitcom dos anos 90 que definiu (e destruiu) a carreira de BoJack",
      category: "Série dentro da série",
      color: "#4A90D9",
      image: "../img/horsing.jpg"
    },
    {
      id: 3,
      title: "A casa de BoJack",
      caption: "A mansão nas colinas — símbolo de glória e solidão",
      category: "Cenário",
      color: "#8B4513",
      image: "../img/Bojack%20house.jpg"
    },
    {
      id: 4,
      title: "Secretariat",
      caption: "O papel dos sonhos de BoJack na 2ª temporada",
      category: "Filme",
      color: "#2E8B57",
      image: "../img/Secretariat.jpg"
    },
    {
      id: 5,
      title: "Fish Out of Water",
      caption: "O episódio quase sem diálogos, um dos melhores da série",
      category: "Episódio Especial",
      color: "#1E3A5F",
      image: "../img/fish.jpg"
    },
    {
      id: 6,
      title: "Free Churro",
      caption: "BoJack faz um discurso no velório da mãe — 22 minutos de monólogo",
      category: "Episódio Especial",
      color: "#5C3D2E",
      image: "../img/churrio.jpg"
    }
  ]
};
