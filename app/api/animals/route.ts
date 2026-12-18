import { NextRequest, NextResponse } from "next/server";

import { PaginatedAnimals } from "@/types/animal";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const response = await fetch(
      `${process.env.BACKEND_URL}/animals?${searchParams.toString()}`,
    );

    const data: PaginatedAnimals = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des animaux :", error);

    return NextResponse.json(
      { message: "Erreur lors de la communication avec le serveur" },
      { status: 500 },
    );
  }
}
