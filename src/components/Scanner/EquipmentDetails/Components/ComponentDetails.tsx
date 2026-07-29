import { tube } from "@/data/components/tube";
import { detector } from "@/data/components/detector";
import { generator } from "@/data/components/generator";
import { gantry } from "@/data/components/gantry";
import { table } from "@/data/components/table";
import { console as consoleData } from "@/data/components/console";
import { slipRing } from "@/data/components/slipRing";
import { reconstruction } from "@/data/components/reconstruction";

type Props = {
  selectedComponent: string;
};

export default function ComponentDetails({
  selectedComponent,
}: Props) {

  const components = {
    tube,
    detector,
    generator,
    gantry,
    table,
    console: consoleData,
    slipRing,
    reconstruction,
  };

  const component =
    components[selectedComponent as keyof typeof components];

  if (!component) {

    return (

      <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8">

        <h2 className="text-3xl font-bold">
          Sélectionnez un composant
        </h2>

      </div>

    );

  }

  return (

    <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8">

      <h1 className="text-4xl font-bold text-pink-600 mb-8">
        {component.name}
      </h1>

      <div className="space-y-8">

        <div>

          <h2 className="text-2xl font-bold mb-3">
            Fonction
          </h2>

          <p>
            {component.function}
          </p>

        </div>

        {"principle" in component && (

          <div>

            <h2 className="text-2xl font-bold mb-3">
              Principe
            </h2>

            <p>
              {component.principle}
            </p>

          </div>

        )}

        {"composition" in component && (

          <div>

            <h2 className="text-2xl font-bold mb-3">
              Composition
            </h2>

            <ul className="list-disc ml-6 space-y-2">

              {component.composition.map((item) => (

                <li key={item}>
                  {item}
                </li>

              ))}

            </ul>

          </div>

        )}

        {"specifications" in component && (

          <div>

            <h2 className="text-2xl font-bold mb-3">
              Caractéristiques techniques
            </h2>

            <table className="w-full">

              <tbody>

                {Object.entries(component.specifications).map(
                  ([key, value]) => (

                    <tr
                      key={key}
                      className="border-b"
                    >

                      <td className="py-3 font-semibold">
                        {key}
                      </td>

                      <td>
                        {value as string}
                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

        {"failures" in component && (

          <div>

            <h2 className="text-2xl font-bold mb-3">
              Pannes fréquentes
            </h2>

            <ul className="list-disc ml-6">

              {component.failures.map((failure) => (

                <li key={failure}>
                  {failure}
                </li>

              ))}

            </ul>

          </div>

        )}

        {"maintenance" in component && (

          <div>

            <h2 className="text-2xl font-bold mb-3">
              Maintenance
            </h2>

            <ul className="list-disc ml-6">

              {component.maintenance.map((item) => (

                <li key={item}>
                  {item}
                </li>

              ))}

            </ul>

          </div>

        )}

      </div>

    </div>

  );

}