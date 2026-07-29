type CardProps = {
  title: string;
  value: string;
};

export default function Card({ title, value }: CardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-pink-100 p-7">

      <p className="text-gray-500 text-lg">
        {title}
      </p>

      <h1 className="text-5xl font-bold text-pink-500 mt-4">
        {value}
      </h1>

      <p className="text-sm text-gray-400 mt-2">
        Données en temps réel
      </p>

    </div>
  );
}