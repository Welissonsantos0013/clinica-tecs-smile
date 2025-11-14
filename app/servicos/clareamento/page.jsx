import React from "react";
import ServicePage from "@/app/components/ServicePage";

const ClareamentoPage = () => {
  const pageContent = {
    title: "Clareamento Dental",
    description:
      "O clareamento dental é um procedimento estético que utiliza produtos químicos para branquear os dentes, removendo manchas e descolorações. Na Tec Smile, oferecemos duas modalidades principais: o clareamento de consultório, que utiliza um gel de alta concentração e pode ser ativado por luz (laser ou LED), proporcionando resultados rápidos em uma ou poucas sessões, e o clareamento caseiro, onde o paciente utiliza uma moldeira personalizada com um gel de menor concentração por algumas horas diárias, conforme a orientação do dentista. Ambos os métodos são seguros e eficazes quando realizados com acompanhamento profissional.",
    imagePath:
      "https://images.pexels.com/photos/4269493/pexels-photo-4269493.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    benefits: [
      "Resultados visíveis em pouco tempo, especialmente no clareamento de consultório.",
      "Técnica segura, indolor e não invasiva.",
      "Melhora significativa na estética do sorriso, aumentando a autoconfiança.",
      "Efeito rejuvenescedor, pois dentes brancos estão associados à juventude e saúde.",
      "Remove manchas extrínsecas causadas por café, chá, vinho, refrigerantes e tabaco.",
      "Pode ser combinado com outros tratamentos estéticos para uma harmonização facial completa.",
      "Manutenção simples para prolongar os resultados obtidos.",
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

export default ClareamentoPage;
