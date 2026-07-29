export const tube = {

  name: "Tube RX",

  function:
    "Produit les rayons X nécessaires à l'acquisition.",

  principle:
    "Les électrons accélérés frappent l'anode pour produire les rayons X.",

  composition: [
    "Cathode",
    "Filament",
    "Cupule",
    "Anode",
    "Rotor",
    "Stator",
    "Enveloppe",
    "Fenêtre"
  ],

  specifications: {
    manufacturer: "Siemens",
    model: "STRATON MX Sigma",
    voltage: "70–140 kV",
    current: "Jusqu'à 666 mA"
  },

  failures: [
    "Rotor bloqué",
    "Filament coupé",
    "Surchauffe"
  ],

  maintenance: [
    "Contrôle température",
    "Calibration",
    "Contrôle heures tube"
  ],

  documentation: [
    "Operator Manual",
    "Service Manual",
    "Maintenance Manual"
  ]

};