"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const manejarRegistro = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Cuenta creada con éxito. Ahora puedes iniciar sesión.");
        // Podrías redirigir al login: window.location.href = "/";
      } else {
        alert(data.message || "Error al registrarse");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error de conexión");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans antialiased text-white">
      <header className="w-full h-20 bg-neutral-900/50 backdrop-blur-md border-b border-white/5 fixed top-0 z-20 flex items-center justify-center">
        <Link href="/" className="text-4xl font-bold tracking-tighter bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent">
          FRANCO
        </Link>
      </header>

      <main className="flex h-screen pt-20">
        <section className="hidden lg:flex flex-1 bg-gradient-to-br from-indigo-600 to-purple-900 items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.2),transparent)]" />
          <div className="relative z-10 text-center">
            <h1 className="text-8xl font-black tracking-tighter text-white opacity-20">ÚNETE</h1>
            <p className="text-indigo-100/60 font-medium tracking-widest uppercase mt-4">Comienza tu viaje hoy</p>
          </div>
        </section>

        <section className="flex-1 flex flex-col justify-center items-center bg-neutral-950 px-8 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="w-full max-w-md relative z-10">
            <div className="text-center mb-10">
              <span className="text-indigo-500 font-semibold tracking-widest uppercase text-xs">Crea tu cuenta</span>
              <h2 className="text-4xl font-bold text-white mt-2">Registrarse</h2>
              <p className="text-zinc-500 mt-2">¿Ya tienes cuenta? <Link href="/" className="text-indigo-500 hover:underline">Inicia sesión</Link></p>
            </div>

            <div className="bg-neutral-900/50 p-8 rounded-2xl border border-white/5 shadow-2xl backdrop-blur-sm">
              <form onSubmit={manejarRegistro} className="flex flex-col gap-5">
                <div className="space-y-2">
                  <label className="text-zinc-400 text-sm font-medium ml-1">Correo Electrónico</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-4 bg-neutral-800/50 border border-white/5 text-white rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all placeholder:text-zinc-600" 
                    placeholder="tu@email.com" 
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-zinc-400 text-sm font-medium ml-1">Contraseña</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-4 bg-neutral-800/50 border border-white/5 text-white rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all placeholder:text-zinc-600" 
                    placeholder="••••••••" 
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-zinc-400 text-sm font-medium ml-1">Confirmar Contraseña</label>
                  <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full p-4 bg-neutral-800/50 border border-white/5 text-white rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all placeholder:text-zinc-600" 
                    placeholder="••••••••" 
                    required 
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-600/20 mt-2"
                >
                  Crear Cuenta
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
