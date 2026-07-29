import { history } from "@/data/history";

export interface HistoryResult {
  id: number;
  date: string;
  type: string;
  technician: string;
  description: string;
  status: string;
}

export function searchHistory(
  question: string
): HistoryResult[] | null {

  const q = question.toLowerCase().trim();

  // ============================
  // Recherche générale
  // ============================

  if (
    q.includes("historique") ||
    q.includes("intervention") ||
    q.includes("maintenance précédente") ||
    q.includes("maintenance precedente") ||
    q.includes("ancienne maintenance") ||
    q.includes("dernière maintenance") ||
    q.includes("derniere maintenance")
  ) {
    return history;
  }

  // ============================
  // Recherche par description
  // ============================

  const results = history.filter((item) => {

    const text = `
      ${item.type}
      ${item.description}
      ${item.technician}
      ${item.status}
    `.toLowerCase();

    return text.includes(q);

  });

  if (results.length > 0) {
    return results;
  }

  // ============================
  // Recherche par composant
  // ============================

  const keywords = [
    "tube",
    "tube rx",
    "détecteur",
    "detecteur",
    "gantry",
    "console",
    "table",
    "scanner",
    "générateur",
    "generateur",
    "rotor",
    "calibration",
  ];

  for (const keyword of keywords) {

    if (q.includes(keyword)) {

      const componentResults = history.filter((item) => {

        const description = item.description.toLowerCase();

        return description.includes(keyword);

      });

      if (componentResults.length > 0) {
        return componentResults;
      }

    }

  }

  return null;
}