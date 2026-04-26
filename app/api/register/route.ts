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

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "El usuario ya existe" },
        { status: 400 }
      );
    }

    // Hasear la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear el usuario
    await User.create({ email, password: hashedPassword });

    return NextResponse.json(
      { message: "Usuario registrado con éxito" },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error en registro:", error);
    return NextResponse.json(
      { message: "Error en el servidor: " + (error.message || "Error desconocido") },
      { status: 500 }
    );
  }
}
