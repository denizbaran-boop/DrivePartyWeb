import { NextResponse } from "next/server";
import { FUEL_CALCULATOR_URL } from "@/lib/fuelCalculator";

export async function GET() {
  return NextResponse.json(
    {
      error: "Fuel price API is not available on Drive Party.",
      message: "Use the external fuel calculator for current trip cost planning.",
      calculatorUrl: FUEL_CALCULATOR_URL,
    },
    {
      status: 410,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
