export const casa = {
  nome: 'Cafofo do Beto',
  slogan: 'Paraíso das Dunas',
  endereco: 'R. do Caju, 50 — Barreirinhas/MA',
  whatsapp: '5598989120740',
  whatsappDisplay: '(98) 98912-0740',
  instagram: '@cafofodobeto',
  instagramUrl: 'https://www.instagram.com/cafofodobeto/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cafofo+do+Beto+R.+do+Caju+50+Barreirinhas+MA',
};

export const wa = (texto) =>
  `https://wa.me/${casa.whatsapp}?text=${encodeURIComponent(texto)}`;

export const suites = [
  {
    nome: 'Suíte 1',
    img: '/images/suite.webp',
    alt: 'Suíte do Cafofo do Beto com cama queen e cama de solteiro',
    itens: ['Ar-condicionado', 'Cama queen', 'Cama de solteiro', 'Espaço para duas redes'],
  },
  {
    nome: 'Suíte 2',
    img: '/images/varanda-redes.webp',
    alt: 'Varanda com redes armadas no Cafofo do Beto',
    itens: ['Ar-condicionado', 'Cama queen', 'Cama de solteiro', 'Espaço para duas redes', 'TV'],
  },
];

export const lazer = [
  { titulo: 'Piscina com cascata', texto: 'Para relaxar depois do passeio nas dunas, com espreguiçadeiras e guarda-sol.' },
  { titulo: 'Terraço coberto', texto: 'Amplo e arejado, com espaço para até 7 redes e mesa de madeira para confraternizar.' },
  { titulo: 'Churrasqueira', texto: 'Área de lazer com churrasqueira, freezer e bebedouro para o grupo todo.' },
  { titulo: 'Cozinha completa', texto: 'Cozinha equipada e sala de jantar — não precisa trazer nada de casa.' },
  { titulo: 'Sala de estar', texto: 'Sofá retrátil e televisão smart para descansar o corpo e relaxar a mente.' },
  { titulo: 'Lavanderia', texto: 'Tanque e tanquinho para cuidar das roupas durante a temporada.' },
];

export const galeria = [
  { src: '/images/hero-terraco.webp', alt: 'Terraço coberto com mesa de madeira e vista para a piscina' },
  { src: '/images/varanda-redes.webp', alt: 'Varanda com redes coloridas armadas' },
  { src: '/images/suite.webp', alt: 'Suíte com cama queen e cama de solteiro' },
  { src: '/images/terraco-mesa.webp', alt: 'Mesa de madeira do terraço com vista da piscina' },
  { src: '/images/piscina-vista.webp', alt: 'Piscina azul vista do terraço' },
  { src: '/images/lagoa.webp', alt: 'Lagoa entre as dunas dos Lençóis Maranhenses' },
];
