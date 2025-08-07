type CardProps = {
  title: string;
  description: string;
};

export default function Card({ title, description }: CardProps) {
  return (
    <div className="bg-white border-l-4 border-purple-500 rounded-lg shadow p-4 transform transition duration-300 hover:scale-105 hover:shadow-xl">

      <h2 className="text-md font-semibold text-gray-800 mb-2">{title}</h2>
      <p className="text-gray-600 italic">"{description}"</p>
    </div>
    
  );
  
}

