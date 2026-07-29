"use client";

import { useState } from "react";

import { maintenanceChecklist } from "@/data/maintenance";

export default function EquipmentMaintenance() {

  const [comment, setComment] = useState("");

  return (

    <div className="space-y-8">

      <h1 className="text-4xl font-bold">
        🛠 Maintenance préventive
      </h1>

      <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8">

        <div className="space-y-5">

          {maintenanceChecklist.map((item) => (

            <label
              key={item}
              className="flex items-center gap-4 text-lg"
            >

              <input
                type="checkbox"
                className="w-5 h-5"
              />

              {item}

            </label>

          ))}

        </div>

      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8">

        <h2 className="text-2xl font-bold mb-6">
          Informations de maintenance
        </h2>

        <div className="grid grid-cols-2 gap-8">

          <div>

            <label className="font-semibold">
              Date
            </label>

            <input
              type="date"
              className="mt-2 w-full border rounded-xl p-3"
            />

          </div>

          <div>

            <label className="font-semibold">
              Technicien biomédical
            </label>

            <input
              type="text"
              placeholder="Nom du technicien"
              className="mt-2 w-full border rounded-xl p-3"
            />

          </div>

        </div>

        <div className="mt-8">

          <label className="font-semibold">
            Commentaires
          </label>

          <textarea

            value={comment}

            onChange={(e)=>setComment(e.target.value)}

            rows={6}

            className="mt-2 w-full border rounded-xl p-4"

          />

        </div>

        <button
          className="mt-8 bg-pink-600 text-white px-8 py-4 rounded-2xl hover:bg-pink-700 transition"
        >
          Enregistrer la maintenance
        </button>

      </div>

    </div>

  );

}