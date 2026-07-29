export const detector = {

  id: "detector",

  name: "Détecteur",

  manufacturer: "Siemens",

  model: "Stellar Detector",

  function:
    "Convertit les rayons X en signaux numériques.",

  principle:
    "Le scintillateur transforme les rayons X en lumière, puis les photodiodes convertissent cette lumière en signal électrique.",

  composition: [
    "Scintillateur",
    "Photodiodes",
    "Électronique de lecture",
    "Carte détecteur"
  ],

  failures: [
    "Pixels défectueux",
    "Mauvaise calibration",
    "Bruit électronique"
  ],

  maintenance: [
    "Calibration",
    "Nettoyage",
    "Contrôle qualité"
  ]

};