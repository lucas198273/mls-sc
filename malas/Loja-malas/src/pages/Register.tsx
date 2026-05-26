"use client";

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { Sparkles } from "lucide-react";

import DataBackground from "../components/Background/DataBackground";

export default function Register() {
  const { signUpWithEmail } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      toast.warning("Preencha todos os campos");
      return;
    }

    if (password.length < 6) {
      toast.warning("A senha deve ter pelo menos 6 caracteres");
      return;
    }

    try {
      setLoading(true);

      await signUpWithEmail(email, password, { name });

      toast.success("Conta criada com sucesso!");

      navigate("/login");
    } catch (error: any) {
      toast.error(error.message || "Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#C9948B] px-4">

      <DataBackground />

      <div className="relative z-10 w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl space-y-6">

        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-[#C9948B] to-[#D4AF37]">
              <Sparkles className="text-white" size={28} />
            </div>
          </div>

          <h2 className="text-3xl font-bold">Criar conta</h2>
          <p className="text-gray-500 text-sm">
            Cadastre-se para começar
          </p>
        </div>

        <input
          type="text"
          placeholder="Seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 border rounded-xl"
        />

        <input
          type="email"
          placeholder="Seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border rounded-xl"
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 border rounded-xl"
        />

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full py-3 rounded-xl text-white bg-[#C9948B]"
        >
          {loading ? "Criando conta..." : "Criar conta"}
        </button>

        <p className="text-sm text-center text-gray-500">
          Já tem conta?{" "}
          <Link to="/login" className="text-[#C9948B] font-medium">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}