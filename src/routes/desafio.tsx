import { createFileRoute } from "@tanstack/react-router";
import QuizDesafio from "@/components/desafio/QuizDesafio";

export const Route = createFileRoute("/desafio")({
  head: () => ({
    meta: [
      { title: "Desafio Tanajura 30 dias | Por que seu glúteo não cresce?" },
      { name: "description", content: "Teste grátis de 1 minuto: descubra por que só a coxa cresce e receba seu plano de 30 dias." },
    ],
  }),
  component: QuizDesafio,
});
