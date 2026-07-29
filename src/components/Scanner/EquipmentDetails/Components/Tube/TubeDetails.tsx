export default function TubeOverview() {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8 space-y-8">

      <h1 className="text-4xl font-bold text-pink-600">
        ☢️ Tube RX
      </h1>

      {/* Fonction */}

      <section>

        <h2 className="text-2xl font-bold mb-3">
          Fonction
        </h2>

        <p className="text-gray-700 leading-8">
          Le tube RX est le composant principal du scanner.
          Il produit les rayons X qui traversent le patient afin
          de permettre l'acquisition des données nécessaires à la
          reconstruction des images tomodensitométriques.
        </p>

      </section>

      {/* Principe */}

      <section>

        <h2 className="text-2xl font-bold mb-3">
          Principe de fonctionnement
        </h2>

        <div className="bg-pink-50 rounded-2xl p-6">

          <p>Haute tension</p>

          <div className="text-center text-2xl">↓</div>

          <p>Filament chauffé</p>

          <div className="text-center text-2xl">↓</div>

          <p>Emission des électrons</p>

          <div className="text-center text-2xl">↓</div>

          <p>Anode rotative</p>

          <div className="text-center text-2xl">↓</div>

          <p>Production des rayons X</p>

          <div className="text-center text-2xl">↓</div>

          <p>Patient</p>

        </div>

      </section>

      {/* Composition */}

      <section>

        <h2 className="text-2xl font-bold mb-3">
          Composition
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <div className="bg-gray-50 rounded-xl p-4">
            Cathode
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            Filament
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            Cupule de focalisation
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            Anode rotative
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            Rotor
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            Stator
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            Enveloppe sous vide
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            Fenêtre de sortie
          </div>

        </div>

      </section>

      {/* Caractéristiques */}

      <section>

        <h2 className="text-2xl font-bold mb-3">
          Caractéristiques techniques
        </h2>

        <table className="w-full">

          <tbody>

            <tr className="border-b">
              <td className="py-3 font-semibold">Modèle</td>
              <td>STRATON MX Sigma</td>
            </tr>

            <tr className="border-b">
              <td className="py-3 font-semibold">Constructeur</td>
              <td>Siemens Healthineers</td>
            </tr>

            <tr className="border-b">
              <td className="py-3 font-semibold">Tension</td>
              <td>70 à 140 kV</td>
            </tr>

            <tr className="border-b">
              <td className="py-3 font-semibold">Courant</td>
              <td>Jusqu'à 666 mA</td>
            </tr>

            <tr>
              <td className="py-3 font-semibold">Anode</td>
              <td>Rotative</td>
            </tr>

          </tbody>

        </table>

      </section>

      {/* Pannes */}

      <section>

        <h2 className="text-2xl font-bold mb-3">
          Pannes fréquentes
        </h2>

        <ul className="list-disc ml-6 space-y-2">

          <li>Filament coupé</li>

          <li>Surchauffe du tube</li>

          <li>Défaut du rotor</li>

          <li>Usure de l'anode</li>

          <li>Perte de vide</li>

        </ul>

      </section>

      {/* Maintenance */}

      <section>

        <h2 className="text-2xl font-bold mb-3">
          Maintenance préventive
        </h2>

        <ul className="list-disc ml-6 space-y-2">

          <li>Contrôle de la température</li>

          <li>Contrôle des heures tube</li>

          <li>Calibration</li>

          <li>Contrôle des messages d'erreur</li>

        </ul>

      </section>

    </div>
  );
}