import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/fbq";
import ba1 from "@/assets/transform/before-after-1.webp";
import ba2 from "@/assets/transform/before-after-2.webp";
import ba3 from "@/assets/transform/before-after-3.webp";
import ba4 from "@/assets/transform/before-after-4.webp";
import tr1 from "@/assets/desafio/transformacao-1.webp";
import tr2 from "@/assets/desafio/transformacao-2.webp";
import tr3 from "@/assets/desafio/transformacao-3.webp";
import tr4 from "@/assets/desafio/transformacao-4-new.webp";
import tr5 from "@/assets/desafio/transformacao-5-new.webp";
import tr6 from "@/assets/desafio/transformacao-6.webp";
import tr7 from "@/assets/desafio/transformacao-7-new.webp";
import dep1 from "@/assets/desafio/testimonial-1.webp";
import dep2 from "@/assets/desafio/testimonial-2.webp";
import dep3 from "@/assets/desafio/testimonial-3.webp";
import dep4 from "@/assets/desafio/testimonial-4.webp";
import fotoDay from "@/assets/desafio/authority-photo.webp";
import body1 from "@/assets/bodies/body-1.png";
import body2 from "@/assets/bodies/body-2.png";
import body3 from "@/assets/bodies/body-3.png";
import body4 from "@/assets/bodies/body-4.png";

/**
 * Quiz v2 — "Desafio Tanajura 30 dias" (rota /desafio).
 * Modelo dos quizzes validados (Time Híbrido / Queima Pochete):
 * sem pedir contato antes do resultado, prova social cedo, perguntas de dor e
 * de perda, "montando seu plano" + projeção semana 1–4, oferta com 2 planos.
 * O quiz v1 (rota /) fica intacto — tag git quiz-v1-original.
 */

// TODO(Victor): links das ofertas novas na Kiwify (R$ 19,90 e R$ 27,90).
const CHECKOUT_COMPLETO = "https://pay.kiwify.com.br/TTVVC9J";

const CHAVES_RASTREIO = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "src", "sck"];
const CHAVE_SESSAO = "rastreio_anuncio";
function paramsRastreio(): string {
  if (typeof window === "undefined") return "";
  try {
    const atual = new URLSearchParams(window.location.search);
    const p = new URLSearchParams();
    for (const k of CHAVES_RASTREIO) {
      const v = atual.get(k);
      if (v) p.set(k, v);
    }
    const qs = p.toString();
    if (qs) {
      sessionStorage.setItem(CHAVE_SESSAO, qs);
      return qs;
    }
    return sessionStorage.getItem(CHAVE_SESSAO) ?? "";
  } catch {
    return "";
  }
}
paramsRastreio();

const semEmoji = (t: string) => t.replace(/[\p{Extended_Pictographic}️‍]/gu, "").trim();

type Opcao = { txt: string; img?: string };
type Pergunta = { id: string; q: string; sub?: string; opcoes: Opcao[]; multi?: boolean };

const PERGUNTAS: Pergunta[] = [
  { id: "idade", q: "Qual a sua idade?", opcoes: [{ txt: "18 a 24" }, { txt: "25 a 34" }, { txt: "35 a 44" }, { txt: "45+" }] },
  {
    id: "sente",
    q: "Quando você treina perna, onde você mais sente?",
    opcoes: [{ txt: "Na coxa" }, { txt: "Na lombar ou no joelho" }, { txt: "No glúteo" }, { txt: "Não sei dizer" }],
  },
  {
    id: "corpo",
    q: "Qual corpo parece mais com o seu hoje?",
    opcoes: [
      { txt: "Magrinha, corpo reto", img: body1 },
      { txt: "Leve volume, sem definição", img: body2 },
      { txt: "Perna fina e barriguinha", img: body4 },
      { txt: "Com curvas, quero mais glúteo", img: body3 },
    ],
  },
  {
    id: "meta",
    q: "O que você quer ver no espelho daqui a 30 dias?",
    opcoes: [{ txt: "Bumbum maior e mais redondo" }, { txt: "Ganhar massa sem criar barriga" }, { txt: "Ficar bonita nas roupas" }, { txt: "Quero tudo isso" }],
  },
  {
    id: "onde",
    q: "Onde você vai treinar?",
    opcoes: [{ txt: "Em casa" }, { txt: "Na academia" }, { txt: "Um pouco em cada" }],
  },
  {
    id: "tempo",
    q: "Quanto tempo você tem por dia?",
    opcoes: [{ txt: "Até 20 minutos" }, { txt: "De 20 a 40 minutos" }, { txt: "Mais de 40 minutos" }],
  },
  {
    id: "tentou",
    q: "O que você já tentou pra crescer o bumbum?",
    opcoes: [{ txt: "Treino que achei na internet" }, { txt: "Academia por conta própria" }, { txt: "Dieta" }, { txt: "Suplemento" }, { txt: "Ainda não tentei nada" }],
  },
  {
    id: "come",
    q: "Como é sua alimentação hoje?",
    opcoes: [{ txt: "Como pouco e não ganho peso" }, { txt: "Como de tudo, sem horário" }, { txt: "Como salada e frango pra secar" }, { txt: "Não sei o que comer pra crescer" }],
  },
  {
    id: "perda",
    q: "Se continuar do jeito que está, o que mais vai te incomodar?",
    opcoes: [{ txt: "As roupas não ficarem bonitas" }, { txt: "Fugir de foto de biquíni" }, { txt: "Treinar e não ver diferença" }, { txt: "Só a coxa crescer" }],
  },
];

const ANTES_DEPOIS = [
  { img: tr1, nome: "Geovanna Pinheiro", tempo: "60 dias", frase: "Sempre teve glúteo reto e nada funcionava. Em 60 dias começou a ver volume." },
  { img: tr2, nome: "Alana Borges", tempo: "45 dias", frase: "Já tinha desistido de ter curvas. Em 45 dias o glúteo apareceu." },
  { img: tr3, nome: "Beatriz Soares", tempo: "60 dias", frase: "Saiu do corpo reto e ganhou curvas." },
  { img: tr4, nome: "Jenifer Miranda", tempo: "90 dias", frase: "Empinou o bumbum com a ativação de glúteo." },
  { img: tr5, nome: "Luisa Cavalcante", tempo: "6 meses", frase: "Mais definição e 6 cm de glúteo." },
  { img: tr6, nome: "Sheila Brito", tempo: "30 dias", frase: "Bateu a meta dela em 8 semanas." },
  { img: tr7, nome: "Dayane Alves", tempo: "6 meses", frase: "Essa sou eu. Treinava e não evoluía. Com poucos ajustes, o resultado veio." },
  { img: ba1, nome: "Aluna do método", tempo: "", frase: "" },
  { img: ba2, nome: "Aluna do método", tempo: "", frase: "" },
  { img: ba3, nome: "Aluna do método", tempo: "", frase: "" },
  { img: ba4, nome: "Aluna do método", tempo: "", frase: "" },
];
const PRINTS = [dep1, dep2, dep3, dep4];
const NOMES_POPUP = ["Carla", "Ana", "Beatriz", "Mariana", "Júlia", "Sofia", "Larissa", "Patrícia", "Renata", "Camila"];

const ENTREGAVEIS = [
  { icone: "🎥", t: "Treino Tanajura de 30 dias", d: "Aulas gravadas exercício por exercício, com versão pra casa e pra academia.", v: "R$ 47" },
  { icone: "🍑", t: "Guia de ativação do glúteo", d: "O aquecimento que faz você sentir o bumbum trabalhar, e não a coxa.", v: "R$ 19,90" },
  { icone: "✅", t: "Checklist dos 30 dias", d: "Você marca cada dia e vê a evolução semana a semana.", v: "R$ 9,90" },
];
const COMPLETO_EXTRA = [
  { t: "Cardápio de 30 dias pra crescer", v: "R$ 47" },
  { t: "Hipercalóricos caseiros", v: "R$ 27" },
  { t: "Protocolo Aceleração 21 dias", v: "R$ 37" },
  { t: "Grupo de alunas", v: "R$ 27" },
];

type Etapa = { k: "capa" } | { k: "q"; i: number } | { k: "prova" } | { k: "montando" } | { k: "resultado" } | { k: "oferta" };
const IDX_PROVA = 2; // prova social depois da 2ª pergunta

const btn = "w-full rounded-2xl py-4 px-5 font-bold text-primary-foreground shadow-lg active:scale-[.98] transition";
const grad = { background: "var(--gradient-primary)" };

export default function QuizDesafio() {
  const [etapa, setEtapa] = useState<Etapa>({ k: "capa" });
  const [resp, setResp] = useState<Record<string, string[]>>({});
  const total = PERGUNTAS.length + 3;
  const pos = etapa.k === "capa" ? 0 : etapa.k === "q" ? etapa.i + 1 + (etapa.i >= IDX_PROVA ? 1 : 0) : etapa.k === "prova" ? IDX_PROVA + 1 : total;

  const avancar = (i: number) => {
    if (i + 1 === IDX_PROVA && etapa.k === "q") return setEtapa({ k: "prova" });
    if (i + 1 < PERGUNTAS.length) return setEtapa({ k: "q", i: i + 1 });
    track("Lead", { content_name: "Quiz Desafio concluido" });
    setEtapa({ k: "montando" });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [etapa]);

  return (
    <main className="min-h-screen bg-background">
      {etapa.k !== "capa" && <Popup />}
      <div className="mx-auto max-w-md px-5 pb-16 pt-4">
        {etapa.k !== "capa" && etapa.k !== "oferta" && (
          <div className="h-2 w-full rounded-full bg-muted mb-6 overflow-hidden">
            <div className="h-full rounded-full transition-all" style={{ ...grad, width: `${(pos / total) * 100}%` }} />
          </div>
        )}

        {etapa.k === "capa" && (
          <div className="text-center animate-fade-in pt-6">
            <span className="text-xs font-extrabold tracking-[0.2em] text-primary">DESAFIO TANAJURA 30 DIAS</span>
            <h1 className="text-3xl font-extrabold leading-tight mt-3 text-foreground">
              Por que só a sua <span className="text-primary">coxa cresce</span> e o bumbum não sai do lugar?
            </h1>
            <img src={tr7} alt="Antes e depois da Dayane" className="w-full rounded-3xl my-5 shadow-[var(--shadow-card)]" />
            <p className="text-sm text-muted-foreground -mt-3 mb-4">Mais de 500 alunas já fizeram</p>
            <ul className="text-center mb-6 text-foreground">
              <li>Responda 9 perguntas rápidas e receba o seu plano de 30 dias, com treino e alimentação.</li>
            </ul>
            <button
              className={btn}
              style={grad}
              onClick={() => {
                track("StartQuiz", { content_name: "Quiz Desafio" });
                setEtapa({ k: "q", i: 0 });
              }}
            >
              COMEÇAR O TESTE
            </button>
            <p className="text-xs text-muted-foreground mt-3">Leva 1 minuto e é grátis</p>
          </div>
        )}

        {etapa.k === "q" && (
          <PerguntaView
            key={etapa.i}
            p={PERGUNTAS[etapa.i]}
            onFim={(vals) => {
              const p = PERGUNTAS[etapa.i];
              setResp((r) => ({ ...r, [p.id]: vals }));
              avancar(etapa.i);
            }}
          />
        )}

        {etapa.k === "prova" && (
          <div className="text-center animate-slide-up">
            <h2 className="text-2xl font-bold text-foreground leading-snug mb-4">
              Mais de <span className="text-primary">500 alunas</span> já treinam com a Day
            </h2>
            <Carrossel />
            <p className="text-sm text-muted-foreground my-4">Fotos reais de alunas, enviadas pra Day.</p>
            <button className={btn} style={grad} onClick={() => setEtapa({ k: "q", i: IDX_PROVA })}>
              CONTINUAR
            </button>
          </div>
        )}

        {etapa.k === "montando" && <Montando onFim={() => setEtapa({ k: "resultado" })} />}

        {etapa.k === "resultado" && <Resultado resp={resp} onNext={() => setEtapa({ k: "oferta" })} />}

        {etapa.k === "oferta" && <Oferta resp={resp} />}
      </div>
    </main>
  );
}

function PerguntaView({ p, onFim }: { p: Pergunta; onFim: (v: string[]) => void }) {
  const [sel, setSel] = useState<string[]>([]);
  const comImg = p.opcoes.some((o) => o.img);
  return (
    <div className="animate-slide-up">
      <h2 className="text-2xl font-bold text-foreground leading-snug mb-1">{p.q}</h2>
      {p.sub && <p className="text-sm text-muted-foreground mb-4">{p.sub}</p>}
      <div className={comImg ? "grid grid-cols-2 gap-3 mt-4" : "flex flex-col gap-3 mt-4"}>
        {p.opcoes.map((o) => {
          const ativo = sel.includes(o.txt);
          return (
            <button
              key={o.txt}
              onClick={() => {
                if (!p.multi) return onFim([o.txt]);
                setSel((s) => (s.includes(o.txt) ? s.filter((x) => x !== o.txt) : [...s, o.txt]));
              }}
              className={`rounded-2xl border-2 bg-card text-left font-medium text-foreground transition ${
                ativo ? "border-primary" : "border-border"
              } ${comImg ? "p-2 text-center text-sm" : "p-4"}`}
            >
              {o.img && <img src={o.img} alt="" className="w-full aspect-[3/4] object-contain mb-2" />}
              {o.txt}
            </button>
          );
        })}
      </div>
      {p.multi && (
        <button className={`${btn} mt-5 disabled:opacity-50`} style={grad} disabled={!sel.length} onClick={() => onFim(sel)}>
          CONTINUAR →
        </button>
      )}
    </div>
  );
}

function Carrossel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % ANTES_DEPOIS.length), 2800);
    return () => clearInterval(t);
  }, []);
  const d = ANTES_DEPOIS[i];
  return (
    <div className="rounded-3xl overflow-hidden bg-card shadow-[var(--shadow-card)]">
      <img src={d.img} alt={`Antes e depois de ${d.nome}`} className="w-full aspect-square object-cover" />
      <div className="p-4 text-left min-h-[88px]">
        <p className="font-bold text-foreground">
          {d.nome} {d.tempo && <span className="text-primary text-sm font-semibold">· {d.tempo} de método</span>}
        </p>
        {d.frase && <p className="text-sm text-muted-foreground mt-1">{d.frase}</p>}
        <p className="text-xs mt-1">⭐⭐⭐⭐⭐</p>
      </div>
      <div className="flex justify-center gap-1.5 pb-3">
        {ANTES_DEPOIS.map((_, k) => (
          <span key={k} className={`h-1.5 rounded-full ${k === i ? "w-5 bg-primary" : "w-1.5 bg-muted"}`} />
        ))}
      </div>
    </div>
  );
}

function Popup() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    const mostra = () => {
      const n = NOMES_POPUP[Math.floor(Math.random() * NOMES_POPUP.length)];
      const op = [`${n} acabou de fazer o teste`, `${n} entrou no Desafio Tanajura`, `${n} começou o plano de 30 dias`];
      setMsg(op[Math.floor(Math.random() * op.length)]);
      setTimeout(() => setMsg(null), 4000);
    };
    const t0 = setTimeout(mostra, 8000);
    const t = setInterval(mostra, 22000);
    return () => {
      clearTimeout(t0);
      clearInterval(t);
    };
  }, []);
  if (!msg) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground shadow-lg border border-border animate-fade-in">
      💗 {msg}
    </div>
  );
}

function Montando({ onFim }: { onFim: () => void }) {
  const [pct, setPct] = useState(0);
  const passos = ["Lendo suas respostas", "Separando o treino pro seu corpo", "Montando o cardápio", "Pronto"];
  useEffect(() => {
    const t = setInterval(() => setPct((p) => Math.min(100, p + 2)), 90);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (pct >= 100) {
      const t = setTimeout(onFim, 500);
      return () => clearTimeout(t);
    }
  }, [pct, onFim]);
  return (
    <div className="text-center pt-16 animate-fade-in">
      <h2 className="text-2xl font-bold text-foreground mb-6">Montando o seu plano</h2>
      <div className="text-5xl font-extrabold text-primary mb-4">{pct}%</div>
      <div className="h-3 w-full rounded-full bg-muted overflow-hidden mb-6">
        <div className="h-full" style={{ ...grad, width: `${pct}%` }} />
      </div>
      <p className="text-muted-foreground">{passos[Math.min(3, Math.floor(pct / 26))]}</p>
    </div>
  );
}

function montarResultado(r: Record<string, string[]>) {
  const v = (k: string) => semEmoji(r[k]?.[0] ?? "");
  const corpo = v("corpo"), sente = v("sente"), meta = v("meta"), onde = v("onde"), tempo = v("tempo"), come = v("come"), idade = v("idade");
  const tentou = (r.tentou ?? []).map(semEmoji);
  const perda = (r.perda ?? []).map(semEmoji);

  const diag: Record<string, string> = {
    "Na coxa": "Você sente o treino na coxa. Isso quer dizer que a coxa está fazendo o trabalho que era do glúteo, e é por isso que a perna cresce e o bumbum não.",
    "Na lombar ou no joelho": "Você sente na lombar ou no joelho. Sinal de que o glúteo não está segurando o movimento, e o corpo joga a carga pra onde não devia.",
    "No glúteo": "Você já sente o glúteo, o que é ótimo. O que está travando é o treino parado e a comida que não dá material pra ele crescer.",
    "Não sei dizer": "Você não sabe onde sente o treino, e isso já diz muito: o glúteo provavelmente nem está sendo ativado.",
  };
  const perfil: Record<string, string> = {
    "Magrinha, corpo reto": "No seu biotipo, magrinha e de corpo reto, o glúteo só aparece quando o treino e o prato trabalham juntos pra ganhar massa.",
    "Leve volume, sem definição": "Você já tem um pouco de volume. Falta estímulo certo pra dar forma e deixar o bumbum mais redondo.",
    "Perna fina e barriguinha": "Com perna fina e barriguinha, o erro mais comum é fazer dieta pra secar. Seu corpo precisa do contrário: comer pra construir.",
    "Com curvas, quero mais glúteo": "Você já tem curvas. O próximo passo é volume no glúteo, com carga subindo semana a semana.",
  };
  const comida: Record<string, string> = {
    "Como pouco e não ganho peso": "Comendo pouco, não sobra nada pra virar músculo. O cardápio do desafio resolve isso sem você precisar comer o dia inteiro.",
    "Como de tudo, sem horário": "Você come de tudo, mas sem ordem. Com o cardápio certo, o que você já come passa a trabalhar a seu favor.",
    "Como salada e frango pra secar": "Salada e frango é comida de quem quer secar. Pra crescer, o prato muda, e é mais gostoso do que parece.",
    "Não sei o que comer pra crescer": "Você não sabe o que comer pra crescer, e é aí que a maioria trava. O cardápio de 30 dias diz o que comer em cada refeição.",
  };
  const local = onde === "Em casa" ? "em casa" : onde === "Na academia" ? "na academia" : "em casa e na academia";
  const linhas = [diag[sente], perfil[corpo], comida[come]].filter(Boolean);
  const tentouTxt = tentou.length && !tentou.includes("Ainda não tentei nada")
    ? `Você já tentou ${tentou.map((t) => t.toLowerCase()).join(", ")} e não deu certo porque nada disso foi montado pro seu caso.`
    : "Como você está começando agora, vai aprender do jeito certo desde o primeiro treino.";
  const medo = perda.length ? `E o que mais te incomoda hoje, ${perda[0].toLowerCase()}, é exatamente o que a gente vai atacar primeiro.` : "";
  return { linhas, tentouTxt, medo, local, tempo, meta, idade };
}

function Resultado({ resp, onNext }: { resp: Record<string, string[]>; onNext: () => void }) {
  const r = montarResultado(resp);
  const semanas = [
    { s: "Semana 1", t: "Você começa a sentir o glúteo no treino", h: 25 },
    { s: "Semana 2", t: "A carga sobe e a execução fica certa", h: 45 },
    { s: "Semana 3", t: "O bumbum começa a crescer", h: 70 },
    { s: "Semana 4", t: "Você nota a diferença no espelho e nas roupas", h: 95 },
  ];
  return (
    <div className="animate-slide-up">
      <span className="text-xs font-extrabold tracking-[0.2em] text-primary">SEU RESULTADO</span>
      <div className="flex items-center gap-3 mt-3 mb-4">
        <img src={fotoDay} alt="Dayane Alves" className="w-14 h-14 rounded-full object-cover" />
        <p className="text-sm text-foreground">
          <b>Day aqui.</b> Li suas respostas e montei o seu plano. Olha o que eu vi:
        </p>
      </div>
      <div className="space-y-3 text-foreground leading-relaxed">
        {r.linhas.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <p>{r.tentouTxt}</p>
        {r.medo && <p>{r.medo}</p>}
      </div>
      <div className="rounded-3xl bg-card p-4 my-5 text-sm text-foreground shadow-[var(--shadow-card)]">
        <p className="font-bold mb-2">Seu plano</p>
        <p>Treino {r.local}{r.tempo ? `, ${r.tempo.toLowerCase()} por dia` : ""}</p>
        <p>Meta: {r.meta ? r.meta.toLowerCase() : "glúteo maior"}</p>
        <p>Alimentação: cardápio pra ganhar massa</p>
        <p>Duração: 30 dias</p>
      </div>
      <div className="rounded-3xl bg-card p-5 shadow-[var(--shadow-card)] mb-6">
        <p className="font-bold text-foreground mb-4">Como vai ser a sua evolução</p>
        <div className="flex items-end gap-3 h-40">
          {semanas.map((w) => (
            <div key={w.s} className="flex-1 flex flex-col items-center justify-end h-full">
              <div className="w-full rounded-t-xl" style={{ ...grad, height: `${w.h}%` }} />
              <span className="text-[11px] font-bold mt-1 text-foreground">{w.s}</span>
            </div>
          ))}
        </div>
        <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
          {semanas.map((w) => (
            <li key={w.s}>
              <b className="text-foreground">{w.s}:</b> {w.t}
            </li>
          ))}
        </ul>
      </div>
      <button
        className={btn}
        style={grad}
        onClick={() => {
          track("ViewContent", { content_name: "Oferta Desafio" });
          onNext();
        }}
      >
        VER O MEU PLANO
      </button>
    </div>
  );
}

function Oferta({ resp: _resp }: { resp: Record<string, string[]> }) {
  const [rastreio, setRastreio] = useState("");
  useEffect(() => {
    setRastreio(paramsRastreio());
  }, []);
  const clicou = useRef(false);
  const href = (base: string) => (rastreio ? `${base}?${rastreio}` : base);
  const ir = (valor: number) => {
    if (clicou.current) return;
    clicou.current = true;
    track("InitiateCheckout", { content_name: "Desafio Tanajura 30 dias", currency: "BRL", value: valor });
  };
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-extrabold text-foreground leading-snug text-center mb-2">
        Seu <span className="text-primary">Desafio Tanajura 30 dias</span> está pronto
      </h2>
      <p className="text-center text-muted-foreground mb-5">Mais de 500 alunas já treinam com a Day. Olha o que elas mandam pra Day:</p>
      <div className="grid grid-cols-2 gap-2 mt-4">
        {PRINTS.map((src, k) => (
          <img key={k} src={src} alt="Mensagem de aluna" className="w-full rounded-2xl" />
        ))}
      </div>
      <div className="mt-6 rounded-3xl overflow-hidden shadow-[var(--shadow-card)] ring-4 ring-primary/70">
        <div className="px-5 py-4 text-primary-foreground text-center" style={{ background: "var(--gradient-cta)" }}>
          <p className="inline-block rounded-full bg-white/25 px-3 py-1 text-[11px] font-extrabold tracking-[0.15em]">🎄 OFERTA DE FIM DE ANO</p>
          <p className="text-[11px] font-extrabold tracking-[0.2em] opacity-90 mt-2">SEU PLANO ESTÁ PRONTO</p>
          <h3 className="text-[26px] font-extrabold leading-tight mt-1">Desafio Tanajura 30 dias</h3>
          <p className="text-sm opacity-95 mt-1">Treino e alimentação pra fazer o bumbum crescer, não a coxa</p>
        </div>

        <div className="bg-card p-5">
          <p className="text-xs font-extrabold tracking-[0.15em] text-muted-foreground mb-3">O QUE VOCÊ RECEBE</p>
          <ul className="space-y-3">
            {ENTREGAVEIS.map((e) => (
              <li key={e.t} className="flex gap-3 items-start">
                <span className="text-2xl leading-none">{e.icone}</span>
                <div className="flex-1">
                  <div className="flex justify-between gap-2">
                    <p className="font-bold text-foreground text-[15px] leading-snug">{e.t}</p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{e.v}</span>
                  </div>
                  <p className="text-[13.5px] text-muted-foreground leading-snug">{e.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="mx-4 mb-4 rounded-2xl border-2 border-dashed border-primary p-4"
          style={{ background: "color-mix(in oklab, var(--rose) 45%, transparent)" }}
        >
          <p className="text-sm font-extrabold text-primary mb-3">🎁 E DE PRESENTE VOCÊ LEVA {COMPLETO_EXTRA.length} BÔNUS</p>
          <ul className="space-y-2.5">
            {COMPLETO_EXTRA.map((b) => (
              <li key={b.t} className="flex justify-between items-center gap-2">
                <span className="font-semibold text-foreground text-[15px]">{b.t}</span>
                <span className="whitespace-nowrap text-sm">
                  <span className="text-muted-foreground line-through mr-1">{b.v}</span>
                  <b className="rounded-md px-1.5 py-0.5 text-[11px] text-primary-foreground" style={grad}>GRÁTIS</b>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card px-5 pb-6 text-center">
          <p className="text-sm text-muted-foreground">Tudo isso vale <span className="line-through">R$ 214,80</span></p>
          <p className="text-[46px] font-extrabold leading-none text-foreground mt-1">R$ 27,90</p>
          <p className="text-xs text-muted-foreground mt-1">pagamento único, menos de R$ 1 por dia de desafio</p>
          <p className="text-sm font-bold text-primary mt-2">Preço de fim de ano, válido até 31/12. Comece agora e entre em 2027 com o bumbum que você quer.</p>
          <a
            href={href(CHECKOUT_COMPLETO)}
            onClick={() => ir(27.9)}
            className={`${btn} block text-center mt-4 text-lg animate-cta-pulse`}
            style={{ background: "var(--gradient-cta)" }}
          >
            QUERO COMEÇAR O DESAFIO 🍑
          </a>
          <p className="text-xs text-muted-foreground mt-3">🔒 Compra segura pela Kiwify · acesso na hora no seu e-mail</p>
        </div>
      </div>

      <div className="mt-6 space-y-3 text-sm">
        {[
          ["Serve pra quem treina em casa?", "Serve. Tem treino pra casa e pra academia."],
          ["Sou iniciante, consigo?", "Consegue. A primeira semana é só pra aprender a ativar o glúteo."],
          ["Como recebo?", "No seu e-mail, assim que o pagamento cair."],
          ["Preciso de dieta restrita?", "Não. É comida comum, com o que você já tem em casa."],
        ].map(([q, a]) => (
          <details key={q} className="rounded-2xl bg-card p-4">
            <summary className="font-semibold text-foreground cursor-pointer">{q}</summary>
            <p className="text-muted-foreground mt-2">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
