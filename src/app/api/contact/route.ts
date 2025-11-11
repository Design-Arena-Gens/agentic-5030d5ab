import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    console.info("Novo lead recebido", {
      timestamp: new Date().toISOString(),
      ...data,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Erro ao registrar lead", error);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
