
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

const titulos = [
  'A importância da tecnologia no cotidiano',
  'Como a internet aproxima pessoas',
  'O impacto da inovação na sociedade',
  'A comunicação na era digital',
  'Tecnologia e transformação social',
  'O futuro da informação digital',
  'A importância do conhecimento',
  'Conectividade e novas oportunidades',
  'A evolução da comunicação',
  'Inovação para um mundo melhor'
];

const conteudos = [
  'A tecnologia está presente em diversas atividades do nosso dia a dia, facilitando tarefas e conectando pessoas.',
  'A internet permite compartilhar informações, trocar experiências e manter contato com pessoas de diferentes lugares.',
  'A inovação contribui para o desenvolvimento da sociedade e oferece novas possibilidades para o futuro.',
  'A comunicação digital tornou o acesso à informação mais rápido e facilitou a interação entre pessoas.',
  'As ferramentas tecnológicas ajudam a transformar a maneira como estudamos, trabalhamos e nos comunicamos.'
];

export async function getPosts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Erro ao buscar publicações');
  }

  const data = await response.json();

  return data.map((post) => ({
    ...post,
    title: titulos[(post.id - 1) % titulos.length],
    body: conteudos[(post.id - 1) % conteudos.length]
  }));
}
