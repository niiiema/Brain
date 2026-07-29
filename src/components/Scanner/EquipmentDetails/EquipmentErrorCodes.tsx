"use client";

import { useState } from "react";

import { errorCodes } from "@/data/errorCodes";

export default function EquipmentErrorCodes() {

  const [selectedCode, setSelectedCode] =
    useState(errorCodes[0]);

  return (

    <div className="grid grid-cols-2 gap-8">

      <div>

        <h1 className="text-4xl font-bold mb-6">

          ⚠️ Codes d'erreur

        </h1>

        <div className="space-y-4">

          {errorCodes.map((code)=>(

            <button

              key={code.code}

              onClick={()=>setSelectedCode(code)}

              className="w-full text-left bg-white rounded-2xl border border-pink-100 p-5 hover:bg-pink-50"

            >

              <h2 className="font-bold">

                Error {code.code}

              </h2>

              <p>

                {code.component}

              </p>

            </button>

          ))}

        </div>

      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8">

        <h1 className="text-4xl font-bold text-pink-600">

          Error {selectedCode.code}

        </h1>

        <div className="mt-8 space-y-6">

          <div>

            <h2 className="font-bold">
              Composant
            </h2>

            <p>
              {selectedCode.component}
            </p>

          </div>

          <div>

            <h2 className="font-bold">
              Description
            </h2>

            <p>
              {selectedCode.description}
            </p>

          </div>

          <div>

            <h2 className="font-bold">
              Causes probables
            </h2>

            <ul className="list-disc ml-6">

              {selectedCode.causes.map((item)=>(

                <li key={item}>
                  {item}
                </li>

              ))}

            </ul>

          </div>

          <div>

            <h2 className="font-bold">
              Diagnostic
            </h2>

            <ul className="list-disc ml-6">

              {selectedCode.diagnostics.map((item)=>(

                <li key={item}>
                  {item}
                </li>

              ))}

            </ul>

          </div>

          <div>

            <h2 className="font-bold">
              Solution
            </h2>

            <p>
              {selectedCode.solution}
            </p>

          </div>

          <div>

            <h2 className="font-bold">
              Documentation
            </h2>

            <p>
              {selectedCode.manual}
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}