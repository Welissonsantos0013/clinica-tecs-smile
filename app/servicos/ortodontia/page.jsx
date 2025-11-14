import React from 'react';
import ServicePage from '@/app/components/ServicePage';

const OrtodontiaPage = () => {
  const pageContent = {
    title: 'Ortodontia',
    description: 'Ortodontia é a especialidade que visa corrigir o posicionamento dos dentes e dos ossos maxilares. Dentes desalinhados, além de afetarem a estética do sorriso, podem causar problemas de mastigação, dores de cabeça e aumentar o risco de cáries e doenças periodontais devido à dificuldade de higienização. Na Tec Smile, oferecemos desde os tradicionais aparelhos fixos (metálicos e estéticos) até os modernos alinhadores invisíveis, que são discretos, confortáveis e removíveis.',
    imagePath: 'https://images.pexels.com/photos/4269700/pexels-photo-4269700.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    benefits: [
      'Conquista de um sorriso mais reto, bonito e harmonioso.',
      'Melhora da função mastigatória e da fala.',
      'Prevenção de problemas bucais como cáries, tártaro e gengivite.',
      'Alívio de dores de cabeça e desconfortos na mandíbula (DTM).',
      'Aumento da autoestima e confiança ao sorrir.',
      'Opções de tratamento discretas como os alinhadores invisíveis.',
      'Melhora da saúde geral, começando pela boca.',
    ],
  };

  return (
    <ServicePage
      title={pageContent.title}
      description={pageContent.description}
      imagePath={pageContent.imagePath}
      benefits={pageContent.benefits}
    />
  );
};

export default OrtodontiaPage;
