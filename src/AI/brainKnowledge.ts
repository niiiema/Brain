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

function arrayToText(value: unknown): string {
  if (Array.isArray(value)) {
    return value.join("\n");
  }

  return "";
}

export function buildKnowledge(question: string): string {
  const q = question.toLowerCase();

  let context = `
Tu es BRAIN.

Tu es un ingénieur biomédical.

Les informations ci-dessous proviennent de la base de connaissances de BRAIN.

Utilise-les en priorité lorsque tu réponds.

`;

  // ==============================
  // Scanner
  // ==============================

  Object.values(equipment).forEach((scanner: any) => {
    if (
      q.includes(scanner.name.toLowerCase()) ||
      q.includes("scanner")
    ) {
      context += `

==============================
SCANNER
==============================

Nom :
${scanner.name}

Fabricant :
${scanner.manufacturer}

Type :
${scanner.type}

Nombre de coupes :
${scanner.slices}

Version :
${scanner.version}

Installation :
${scanner.installation}

`;
    }
  });

  // ==============================
  // Composants
  // ==============================

  components.forEach((component: any) => {
    if (
      q.includes(component.name.toLowerCase()) ||
      q.includes(component.id?.toLowerCase?.() ?? "")
    ) {
      context += `

==============================
COMPOSANT
==============================

Nom :
${component.name ?? ""}

Fonction :
${component.function ?? ""}

Principe :
${component.principle ?? ""}

Composition :
${arrayToText(component.composition)}

Maintenance :
${arrayToText(component.maintenance)}

Pannes :
${arrayToText(component.failures)}

Caractéristiques :
${
  component.specifications
    ? JSON.stringify(component.specifications, null, 2)
    : ""
}

`;
    }
  });

  // ==============================
  // Codes d'erreur
  // ==============================

  errorCodes.forEach((error: any) => {
    if (
      q.includes(error.code) ||
      q.includes(error.component.toLowerCase())
    ) {
      context += `

==============================
CODE D'ERREUR
==============================

Code :
${error.code}

Composant :
${error.component}

Description :
${error.description}

Causes :
${arrayToText(error.causes)}

Diagnostic :
${arrayToText(error.diagnostics)}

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

  documents.forEach((doc: any) => {
    if (
      q.includes(doc.title.toLowerCase()) ||
      q.includes("documentation") ||
      q.includes("manuel")
    ) {
      context += `

==============================
DOCUMENTATION
==============================

Titre :
${doc.title}

Description :
${doc.description}

Type :
${doc.type}

Fichier :
${doc.file ?? ""}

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

==============================
MAINTENANCE
==============================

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
    history.forEach((item: any) => {
      context += `

==============================
HISTORIQUE
==============================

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