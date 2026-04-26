import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Faltan datos obligatorios" },
        { status: 400 }
      );
    }

    await connectDB();

    // Buscar al usuario
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    // Comparar contraseñas
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return NextResponse.json(
        { message: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { message: "Inicio de sesión exitoso", user: { email: user.email } },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error en login:", error);
    return NextResponse.json(
      { message: "Error en el servidor: " + (error.message || "Error desconocido") },
      { status: 500 }
    );
  }
}
