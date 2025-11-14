import React from "react";
import ServicePage from "@/app/components/ServicePage";

const ImplantesPage = () => {
  const pageContent = {
    title: "Implantes Dentários",
    description:
      "Os implantes dentários são a solução mais moderna e duradoura para a substituição de dentes perdidos. Consistem em pinos de titânio, biocompatíveis, que são cirurgicamente inseridos no osso maxilar, funcionando como raízes artificiais. Sobre esses pinos, são fixadas as próteses (coroas), que se assemelham perfeitamente aos dentes naturais em aparência e função. O procedimento é seguro, previsível e devolve a confiança para sorrir, falar e mastigar sem preocupações.",
    imagePath:
      "https://laserodonto.com.br/wp-content/uploads/2021/08/implante-dentario-de-porcelana-01.jpg",
    benefits: [
      "Restauração completa da função mastigatória e da fala.",
      "Resultado estético natural, indistinguível dos dentes originais.",
      "Previne a perda óssea na região do dente ausente.",
      "Solução de longa duração, com altas taxas de sucesso.",
      "Não desgasta os dentes vizinhos, como pontes fixas convencionais.",
      "Melhora a qualidade de vida e a autoestima.",
      "Fácil higienização, similar à de um dente natural.",
    ],
  };

  return <ServicePage {...pageContent} />;
};

export default ImplantesPage;
