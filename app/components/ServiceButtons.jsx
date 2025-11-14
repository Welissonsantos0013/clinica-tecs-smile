import Link from 'next/link';

const ServiceButtons = () => {
  return (
    <div className="flex justify-center gap-4 mt-8">
      <Link href="/" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Voltar ao Início
      </Link>
      <Link href="/dashboard/scheduling" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
        Agendamento
      </Link>
    </div>
  );
};

export default ServiceButtons;
