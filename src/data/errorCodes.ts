export const errorCodes = [

  {

    code: "307",

    component: "Tube RX",

    description: "Défaut du rotor du tube RX.",

    causes: [

      "Rotor bloqué",

      "Roulement usé",

      "Température excessive"

    ],

    diagnostics: [

      "Contrôler la température",

      "Contrôler la vitesse du rotor",

      "Contrôler l'alimentation"

    ],

    solution:

      "Réparer ou remplacer le Tube RX.",

    manual:

      "Service Manual - Page 352"

  },

  {

    code:"401",

    component:"Détecteur",

    description:"Calibration incorrecte.",

    causes:[

      "Mauvaise calibration",

      "Carte détecteur"

    ],

    diagnostics:[

      "Relancer calibration",

      "Contrôler détecteur"

    ],

    solution:

      "Recalibrer le détecteur.",

    manual:

      "Service Manual - Page 210"

  },

  {

    code:"512",

    component:"Communication",

    description:"Perte de communication.",

    causes:[

      "Réseau",

      "Console"

    ],

    diagnostics:[

      "Contrôler Ethernet",

      "Redémarrer console"

    ],

    solution:

      "Réinitialiser la communication.",

    manual:

      "Service Manual - Page 110"

  }

];