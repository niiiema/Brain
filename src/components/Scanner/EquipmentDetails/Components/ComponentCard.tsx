type Props = {
  title: string;
  icon: string;
  onClick: () => void;
};

export default function ComponentCard({
  title,
  icon,
  onClick,
}: Props) {

  return (

    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl border border-pink-100 shadow-lg p-6 hover:shadow-xl hover:border-pink-300 transition"
    >

      <div className="text-5xl text-center mb-5">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-center">
        {title}
      </h3>

      <p className="text-center text-pink-600 mt-4 font-semibold">
        Voir les détails →
      </p>

    </button>

  );

}