"use client";

import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { Sparkles, Mail, Lock } from "lucide-react";

import DataBackground from "../components/Background/DataBackground";

export default function Login() {
  const { user, loading, signInWithEmail, authLoading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasRedirected, setHasRedirected] = useState(false);

  // 🔁 REDIRECIONAMENTO (ANTI LOOP)
  useEffect(() => {
    if (!loading && user && !hasRedirected) {
      setHasRedirected(true);

      const redirect = localStorage.getItem("redirect_after_login");
      localStorage.removeItem("redirect_after_login");

      navigate(redirect || "/", { replace: true });
    }
  }, [user, loading, navigate, hasRedirected]);

  // 🔐 LOGIN
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (authLoading) return;

    if (!email || !password) {
      toast.warning("Preencha email e senha");
      return;
    }

    try {
      await signInWithEmail(email.trim(), password);
      toast.success("Login realizado com sucesso!");
    } catch (error: any) {
      const msg =
        error?.message === "Invalid login credentials"
          ? "Email ou senha inválidos"
          : error?.message;

      toast.error(msg || "Erro ao fazer login");
    }
  };

  // 🔄 LOADING GLOBAL
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#C9948B]">
        <div className="animate-spin h-12 w-12 border-4 border-white border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#C9948B] overflow-hidden px-4">
      <DataBackground />

      <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md p-8 rounded-3xl shadow-2xl space-y-6 border border-white/20">

        {/* HEADER */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-[#C9948B] to-[#D4AF37] shadow-lg">
              <Sparkles className="text-white" size={28} />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-800">
            Entrar na conta
          </h2>
          <p className="text-gray-500 text-sm">
            Faça login para continuar sua compra
          </p>
        </div>

        {/* FORM REAL */}
        <form onSubmit={handleLogin} className="space-y-4">

          {/* EMAIL */}
          <div className="flex items-center gap-2 border rounded-xl px-4 py-3 focus-within:border-[#C9948B] transition">
            <Mail size={18} className="text-[#C9948B]" />
            <input
              type="email"
              placeholder="Seu email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full outline-none text-sm"
              required
            />
          </div>

          {/* SENHA */}
          <div className="flex items-center gap-2 border rounded-xl px-4 py-3 focus-within:border-[#C9948B] transition">
            <Lock size={18} className="text-[#C9948B]" />
            <input
              type="password"
              placeholder="Sua senha"
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full outline-none text-sm"
              required
            />
          </div>

          {/* BOTÃO */}
          <button
            type="submit"
            disabled={authLoading}
            className={`w-full py-3 rounded-xl font-semibold text-white transition-all ${
              authLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#C9948B] hover:bg-[#b87f78] hover:scale-[1.02]"
            }`}
          >
            {authLoading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        {/* LINKS */}
        <div className="flex justify-between text-sm text-gray-500">
          <Link to="/register" className="hover:text-[#C9948B] transition">
            Criar conta
          </Link>

          <Link to="/forgot-password" className="hover:text-[#C9948B] transition">
            Esqueci a senha
          </Link>
        </div>

        <p className="text-xs text-gray-400 text-center">
          Ambiente seguro • Seus dados protegidos
        </p>
      </div>
    </div>
  );
}