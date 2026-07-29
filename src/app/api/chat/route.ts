import { NextRequest, NextResponse } from "next/server";

import { brainEngine } from "@/AI/brainEngine";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const question = body.question;

    if (!question || question.trim() === "") {
      return NextResponse.json(
        {
          success: false,
          answer: "Veuillez saisir une question.",
        },
        {
          status: 400,
        }
      );
    }

    const answer = await brainEngine(question);

    return NextResponse.json({
      success: true,
      answer,
    });

  } catch (error) {

    console.error("Erreur API :", error);

    return NextResponse.json(
      {
        success: false,
        answer:
          "Une erreur est survenue lors du traitement de votre demande.",
      },
      {
        status: 500,
      }
    );

  }
}