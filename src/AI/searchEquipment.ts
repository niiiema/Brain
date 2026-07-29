import { equipment } from "@/data/equipment";

export function searchEquipment(question: string) {

  const q = question.toLowerCase();

  const scanners = Object.values(equipment);

  for (const scanner of scanners) {

    if (

      q.includes(scanner.name.toLowerCase()) ||

      q.includes(scanner.manufacturer.toLowerCase()) ||

      q.includes("scanner")

    ) {

      return scanner;

    }

  }

  return null;

}