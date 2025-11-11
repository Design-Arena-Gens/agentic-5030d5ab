"use client";

import { useState } from "react";

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  investmentRange: string;
  goals: string;
}

const INITIAL_STATE: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  investmentRange: "500k-1M",
  goals: "",
};

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Falha no envio");
      }

      setStatus("success");
      setForm(INITIAL_STATE);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#d3b36f]/40 bg-[#0b1d3f]/30 p-8 backdrop-blur"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          <span className="font-semibold text-[#d3b36f]">Nome completo</span>
          <input
            required
            type="text"
            value={form.name}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, name: event.target.value }))
            }
            className="rounded-xl border border-[#d3b36f]/30 bg-[#0b1d3f]/60 px-4 py-3 text-base text-[#f5f2e6] placeholder:text-[#f5f2e6]/40 focus:border-[#d3b36f] focus:outline-none"
            placeholder="Como prefere ser chamado"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="font-semibold text-[#d3b36f]">E-mail</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, email: event.target.value }))
            }
            className="rounded-xl border border-[#d3b36f]/30 bg-[#0b1d3f]/60 px-4 py-3 text-base text-[#f5f2e6] placeholder:text-[#f5f2e6]/40 focus:border-[#d3b36f] focus:outline-none"
            placeholder="melhor@contato.com"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="font-semibold text-[#d3b36f]">Telefone / WhatsApp</span>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, phone: event.target.value }))
            }
            className="rounded-xl border border-[#d3b36f]/30 bg-[#0b1d3f]/60 px-4 py-3 text-base text-[#f5f2e6] placeholder:text-[#f5f2e6]/40 focus:border-[#d3b36f] focus:outline-none"
            placeholder="+55 (11) 99999-0000"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          <span className="font-semibold text-[#d3b36f]">Montante disponível</span>
          <select
            value={form.investmentRange}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, investmentRange: event.target.value }))
            }
            className="rounded-xl border border-[#d3b36f]/30 bg-[#0b1d3f]/60 px-4 py-3 text-base text-[#f5f2e6] focus:border-[#d3b36f] focus:outline-none"
          >
            <option className="bg-[#0b1d3f]" value="500k-1M">
              €500k — €1M
            </option>
            <option className="bg-[#0b1d3f]" value="1M-2M">
              €1M — €2M
            </option>
            <option className="bg-[#0b1d3f]" value="2M+">
              €2M ou mais
            </option>
          </select>
        </label>
        <label className="sm:col-span-2 flex flex-col gap-2 text-sm">
          <span className="font-semibold text-[#d3b36f]">
            Objetivo principal
          </span>
          <textarea
            rows={4}
            value={form.goals}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, goals: event.target.value }))
            }
            className="rounded-xl border border-[#d3b36f]/30 bg-[#0b1d3f]/60 px-4 py-3 text-base text-[#f5f2e6] placeholder:text-[#f5f2e6]/40 focus:border-[#d3b36f] focus:outline-none"
            placeholder="Proteção patrimonial, plano família, dupla cidadania, etc."
          />
        </label>
      </div>
      <div className="mt-8 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-full bg-[#d3b36f] px-6 py-3 text-base font-semibold text-[#0b1d3f] transition hover:bg-[#e0c580] disabled:cursor-not-allowed disabled:opacity-75"
        >
          {status === "loading" ? "Enviando..." : "Agendar consultoria confidencial"}
        </button>
        {status === "success" && (
          <p className="text-sm text-[#84d1c6]">
            Obrigado! Nossa equipe retornará dentro de 24h.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-300">
            Não foi possível enviar. Tente novamente em instantes.
          </p>
        )}
        <p className="text-xs text-[#f5f2e6]/60">
          Respeitamos a confidencialidade das informações e atuamos em conformidade
          com reguladores europeus e brasileiros.
        </p>
      </div>
    </form>
  );
}
