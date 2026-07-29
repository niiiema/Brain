import { documents } from "@/data/documents";

export interface DocumentationResult {
  id: number;
  title: string;
  description: string;
  type: string;
  file: string;
}

export function searchDocumentation(
  question: string
): DocumentationResult | null {

  const q = question.toLowerCase().trim();

  // Recherche directe par titre
  for (const document of documents) {

    if (
      q.includes(document.title.toLowerCase())
    ) {
      return document;
    }

  }

  // Recherche par mots-clés
  if (
    q.includes("documentation") ||
    q.includes("manuel") ||
    q.includes("manual") ||
    q.includes("guide") ||
    q.includes("document") ||
    q.includes("pdf")
  ) {

    // Manuel opérateur
    if (
      q.includes("operator") ||
      q.includes("utilisation") ||
      q.includes("opérateur") ||
      q.includes("operateur")
    ) {
      return documents.find(
        (doc) => doc.title === "Operator Manual"
      ) || null;
    }

    // Manuel de maintenance
    if (
      q.includes("maintenance") ||
      q.includes("service")
    ) {
      return documents.find(
        (doc) => doc.title === "Service Manual"
      ) || null;
    }

    // Schéma électrique
    if (
      q.includes("electrical") ||
      q.includes("électrique") ||
      q.includes("electrique") ||
      q.includes("schema")
    ) {
      return documents.find(
        (doc) => doc.title === "Electrical Diagram"
      ) || null;
    }

    // Catalogue des pièces
    if (
      q.includes("pièce") ||
      q.includes("piece") ||
      q.includes("spare")
    ) {
      return documents.find(
        (doc) => doc.title === "Spare Parts Catalog"
      ) || null;
    }

    // Si aucune précision → premier document
    return documents[0];
  }

  return null;
}