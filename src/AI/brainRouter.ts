import { searchError } from "./searchError";
import { searchComponent } from "./searchComponent";
import { searchEquipment } from "./searchEquipment";
import { searchMaintenance } from "./searchMaintenance";
import { searchDocumentation } from "./searchDocumentation";
import { searchHistory } from "./searchHistory";

export type BrainRoute =
  | {
      source: "error";
      data: any;
    }
  | {
      source: "component";
      data: any;
    }
  | {
      source: "equipment";
      data: any;
    }
  | {
      source: "maintenance";
      data: any;
    }
  | {
      source: "documentation";
      data: any;
    }
  | {
      source: "history";
      data: any;
    }
  | {
      source: "gpt";
      data: string;
    };

export async function brainRouter(
  question: string
): Promise<BrainRoute> {

  const q = question.toLowerCase().trim();

  // ===========================
  // Codes d'erreur
  // ===========================

  const error = searchError(q);

  if (error) {
    return {
      source: "error",
      data: error,
    };
  }

  // ===========================
  // Scanner
  // ===========================

  const equipment = searchEquipment(q);

  if (equipment) {
    return {
      source: "equipment",
      data: equipment,
    };
  }

  // ===========================
  // Composants
  // ===========================

  const component = searchComponent(q);

  if (component) {
    return {
      source: "component",
      data: component,
    };
  }

  // ===========================
  // Maintenance
  // ===========================

  const maintenance = searchMaintenance(q);

  if (maintenance) {
    return {
      source: "maintenance",
      data: maintenance,
    };
  }

  // ===========================
  // Documentation
  // ===========================

  const documentation = searchDocumentation(q);

  if (documentation) {
    return {
      source: "documentation",
      data: documentation,
    };
  }

  // ===========================
  // Historique
  // ===========================

  const history = searchHistory(q);

  if (history) {
    return {
      source: "history",
      data: history,
    };
  }

  // ===========================
  // Sinon → GPT
  // ===========================

  return {
    source: "gpt",
    data: question,
  };
}