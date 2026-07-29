import Card from "../Cards/Card";

export default function Dashboard() {
  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold">
        Bonjour Niema 
      </h1>

      <p className="text-gray-500 mt-2 text-lg">
        Bienvenue sur votre plateforme BRAIN
      </p>

      <div className="grid grid-cols-4 gap-6 mt-10">

        <Card title="Scanners" value="5"/>

        <Card title="Pannes ouvertes" value="3"/>

        <Card title="Interventions" value="12"/>

        <Card title="Equipements" value="210"/>

      </div>

      <div className="grid grid-cols-2 gap-8 mt-10">

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            Dernières pannes
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">

              <span>Scanner GO.Top</span>

              <span className="text-red-500 font-semibold">
                Critique
              </span>

            </div>

            <div className="flex justify-between">

              <span>IRM Siemens</span>

              <span className="text-orange-500 font-semibold">
                Maintenance
              </span>

            </div>

            <div className="flex justify-between">

              <span>Échographe Philips</span>

              <span className="text-red-500 font-semibold">
                En panne
              </span>

            </div>

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            État des équipements
          </h2>

          <div className="space-y-5">

            <p>🟢 Fonctionnels : <strong>195</strong></p>

            <p>🟡 Maintenance : <strong>10</strong></p>

            <p>🔴 Hors service : <strong>5</strong></p>

          </div>

        </div>

      </div>

    </div>
  );
}