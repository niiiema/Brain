import { history } from "@/data/history";

export default function EquipmentHistory() {

  return (

    <div>

      <h1 className="text-4xl font-bold mb-8">
        📅 Historique des interventions
      </h1>

      <div className="space-y-6">

        {history.map((item) => (

          <div
            key={item.id}
            className="bg-white rounded-3xl shadow-lg border border-pink-100 p-6"
          >

            <div className="flex justify-between items-center">

              <div>

                <h2 className="text-2xl font-bold">
                  {item.type}
                </h2>

                <p className="text-gray-500 mt-2">
                  📅 {item.date}
                </p>

                <p className="mt-3">
                  👨‍🔧 {item.technician}
                </p>

                <p className="mt-4">
                  {item.description}
                </p>

              </div>

              <span className="px-4 py-2 rounded-xl bg-green-100 text-green-700 font-semibold">

                {item.status}

              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}