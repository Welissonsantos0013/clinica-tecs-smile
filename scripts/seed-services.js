import { getDb } from '../lib/db.js';

const servicesData = [
  {
    slug: 'clareamento',
    title: 'Clareamento Dental',
    description:
      'O clareamento dental é um procedimento estético que utiliza produtos químicos para branquear os dentes, removendo manchas e descolorações. Na Tec Smile, oferecemos duas modalidades principais: o clareamento de consultório, que utiliza um gel de alta concentração e pode ser ativado por luz (laser ou LED), proporcionando resultados rápidos em uma ou poucas sessões, e o clareamento caseiro, onde o paciente utiliza uma moldeira personalizada com um gel de menor concentração por algumas horas diárias, conforme a orientação do dentista. Ambos os métodos são seguros e eficazes quando realizados com acompanhamento profissional.',
    imagePath:
      'https://images.pexels.com/photos/4269493/pexels-photo-4269493.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    benefits: JSON.stringify([
      'Resultados visíveis em pouco tempo, especialmente no clareamento de consultório.',
      'Técnica segura, indolor e não invasiva.',
      'Melhora significativa na estética do sorriso, aumentando a autoconfiança.',
      'Efeito rejuvenescedor, pois dentes brancos estão associados à juventude e saúde.',
      'Remove manchas extrínsecas causadas por café, chá, vinho, refrigerantes e tabaco.',
      'Pode ser combinado com outros tratamentos estéticos para uma harmonização facial completa.',
      'Manutenção simples para prolongar os resultados obtidos.',
    ]),
  },
  {
    slug: 'implantes',
    title: 'Implantes Dentários',
    description:
      'Implantes dentários são soluções eficazes e duradouras para a substituição de dentes perdidos. Consistem em pinos de titânio inseridos cirurgicamente no osso maxilar ou mandibular, que funcionam como raízes artificiais. Sobre esses implantes, são fixadas próteses (coroas, pontes ou dentaduras), restaurando a função mastigatória, a estética do sorriso e a autoconfiança do paciente. Na Tec Smile, utilizamos tecnologia de ponta e materiais biocompatíveis para garantir o sucesso e a longevidade do tratamento.',
    imagePath:
      'https://images.pexels.com/photos/3845642/pexels-photo-3845642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    benefits: JSON.stringify([
      'Restauração completa da função mastigatória.',
      'Melhora significativa da estética e harmonia do sorriso.',
      'Preservação da estrutura óssea e prevenção da reabsorção óssea.',
      'Durabilidade e longevidade, podendo durar a vida toda com os devidos cuidados.',
      'Conforto e segurança, eliminando a necessidade de próteses removíveis.',
      'Não afeta os dentes vizinhos, como ocorre em pontes fixas tradicionais.',
      'Aumento da autoconfiança e qualidade de vida.',
    ]),
  },
  {
    slug: 'ortodontia',
    title: 'Ortodontia',
    description:
      'A ortodontia é a especialidade odontológica que corrige a posição dos dentes e dos ossos maxilares que estão posicionados de forma inadequada. Dentes tortos ou que não se encaixam corretamente são difíceis de limpar, podendo ser perdidos precocemente, devido à cárie e à doença periodontal. Também causam um estresse adicional aos músculos de mastigação que pode levar a dores de cabeça, síndrome da ATM e dores na região do pescoço, dos ombros e das costas. Os dentes apinhados ou mal posicionados também comprometem a aparência. Na Tec Smile, oferecemos diversas opções de tratamento ortodôntico, incluindo aparelhos fixos metálicos, estéticos (safira, porcelana) e alinhadores transparentes (Invisalign), para atender às necessidades e expectativas de cada paciente.',
    imagePath:
      'https://images.pexels.com/photos/3845642/pexels-photo-3845642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    benefits: JSON.stringify([
      'Melhora da estética do sorriso e da harmonia facial.',
      'Correção da mordida, facilitando a mastigação e a fala.',
      'Prevenção de problemas periodontais e cáries, devido à melhor higienização.',
      'Alívio de dores de cabeça e problemas na articulação temporomandibular (ATM).',
      'Aumento da autoconfiança e bem-estar.',
      'Diversas opções de tratamento, incluindo aparelhos discretos e alinhadores transparentes.',
      'Resultados duradouros com a manutenção adequada.',
    ]),
  },
];

async function seedServices() {
  try {
    const db = await getDb();
    for (const service of servicesData) {
      await db.run(
        'INSERT INTO services (slug, title, description, imagePath, benefits) VALUES (?, ?, ?, ?, ?)',
        service.slug,
        service.title,
        service.description,
        service.imagePath,
        service.benefits
      );
    }
    console.log('Services seeded successfully.');
  } catch (error) {
    console.error('Error seeding services:', error);
  }
}

seedServices();
