import { equipment } from "@/data/equipment";
import { documents } from "@/data/documents";
import { history } from "@/data/history";
import { maintenanceChecklist } from "@/data/maintenance";
import { errorCodes } from "@/data/errorCodes";

import { tube } from "@/data/components/tube";
import { detector } from "@/data/components/detector";
import { generator } from "@/data/components/generator";
import { gantry } from "@/data/components/gantry";
import { table } from "@/data/components/table";
import { console as consoleComponent } from "@/data/components/console";
import { slipRing } from "@/data/components/slipRing";
import { reconstruction } from "@/data/components/reconstruction";

const components = [
  tube,
  detector,
  generator,
  gantry,
  table,
  consoleComponent,
  slipRing,
  reconstruction,
];

export function buildKnowledge(question: string): string {

  const q = question.toLowerCase();

  let context = `
Tu es BRAIN, un assistant biomédical.

Réponds uniquement avec les informations fournies lorsque c'est possible.

`;

  // ==============================
  // Scanner
  // ==============================

  Object.values(equipment).forEach((scanner) => {

    if (
      q.includes(scanner.name.toLowerCase()) ||
      q.includes("scanner")
    ) {

      context += `

===== SCANNER =====

Nom : ${scanner.name}

Fabricant : ${scanner.manufacturer}

Type : ${scanner.type}

Nombre de coupes : ${scanner.slices}

Version : ${scanner.version}

Installation : ${scanner.installation}

`;

    }

  });

  // ==============================
  // Composants
  // ==============================

  components.forEach((component: any) => {

    if (
      q.includes(component.name.toLowerCase())
    ) {

      context += `

===== COMPOSANT =====

Nom : ${component.name}

Fonction :

${component.function}

Principe :

${component.principle}

Composition :

${component.composition.join("\n")}

Maintenance :

${component.maintenance.join("\n")}

Pannes :

${component.failures.join("\n")}

`;

    }

  });

  // ==============================
  // Codes d'erreur
  // ==============================

  errorCodes.forEach((error) => {

    if (
      q.includes(error.code) ||
      q.includes(error.component.toLowerCase())
    ) {

      context += `

===== CODE D'ERREUR =====

Code : ${error.code}

Composant :

${error.component}

Description :

${error.description}

Causes :

${error.causes.join("\n")}

Diagnostic :

${error.diagnostics.join("\n")}

Solution :

${error.solution}

Documentation :

${error.manual}

`;

    }

  });

  // ==============================
  // Documentation
  // ==============================

  documents.forEach((doc) => {

    if (
      q.includes(doc.title.toLowerCase()) ||
      q.includes("documentation") ||
      q.includes("manuel")
    ) {

      context += `

===== DOCUMENT =====

Titre :

${doc.title}

Description :

${doc.description}

Type :

${doc.type}

`;

    }

  });

  // ==============================
  // Maintenance
  // ==============================

  if (

    q.includes("maintenance") ||

    q.includes("calibration") ||

    q.includes("inspection")

  ) {

    context += `

===== MAINTENANCE =====

Checklist :

${maintenanceChecklist.join("\n")}

`;

  }

  // ==============================
  // Historique
  // ==============================

  if (
    q.includes("historique") ||
    q.includes("intervention")
  ) {

    history.forEach((item) => {

      context += `

===== HISTORIQUE =====

Date :

${item.date}

Type :

${item.type}

Technicien :

${item.technician}

Description :

${item.description}

Statut :

${item.status}

`;

    });

  }

  return context;

}