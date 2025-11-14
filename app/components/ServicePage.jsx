import React from "react";
import Image from "next/image";

const ServicePage = ({ title, description, imagePath, benefits }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">{title}</h1>
      <div className="flex flex-col md:flex-row items-center mb-8">
        <div className="md:w-1/2 mb-4 md:mb-0">
          <Image
            src={imagePath}
            alt={title}
            width={500}
            height={300}
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 md:pl-8">
          <p className="text-lg text-gray-700">{description}</p>
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-bold mb-4">Benefícios</h2>
        <ul className="list-disc list-inside text-lg text-gray-700">
          {benefits.map((benefit, index) => (
            <li key={index} className="mb-2">
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServicePage;
