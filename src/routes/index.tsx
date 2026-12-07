import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import pascoalFoto from "@/assets/pascoal-versao-acabada.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pascoal de Mesa — o camaleão assistente com ESP32" },
      { name: "description", content: "Monte o Pascoal: um camaleão de mesa com ESP32 que muda de cor ao toque, mexe a cabeça e o rabo e pisca os olhos." },
      { property: "og:title", content: "Pascoal de Mesa — camaleão com ESP32" },
      { property: "og:description", content: "Peças, montagem em 8 etapas, mapa de pinos e código base." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CORES = [
  { nome: "Verde", hex: "#3bb54a" },
  { nome: "Turquesa", hex: "#2fbfb0" },
  { nome: "Laranja", hex: "#f28a30" },
  { nome: "Amarelo", hex: "#f2c418" },
  { nome: "Rosa", hex: "#ef6fa8" },
  { nome: "Azul", hex: "#3d8bf0" },
];

function Camaleao({ cor, onClick }: { cor: string; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label="Tocar no Pascoal para mudar de cor" className="group w-full max-w-lg cursor-pointer outline-hidden">
      <svg viewBox="0 0 420 300" className="w-full drop-shadow-xl transition-transform group-active:scale-95">
        <g style={{ transition: "fill .6s" }} fill={cor}>
          <g className="anim-tail">
            <path d="M120 170 C60 175 30 210 45 245 C58 275 105 270 105 240 C105 222 85 220 80 232" fill="none" stroke={cor} strokeWidth="26" strokeLinecap="round" style={{ transition: "stroke .6s" }} />
          </g>
          <ellipse cx="200" cy="170" rx="100" ry="62" />
          <rect x="140" y="210" width="22" height="50" rx="11" />
          <rect x="235" y="210" width="22" height="50" rx="11" />
          <g className="anim-head">
            <path d="M270 120 C300 85 370 90 390 135 C400 165 360 190 300 185 C280 180 265 150 270 120Z" />
            <circle cx="330" cy="125" r="24" fill="#fff" />
            <g className="anim-blink"><circle cx="336" cy="125" r="11" fill="#1d3b35" /><circle cx="340" cy="120" r="3.5" fill="#fff" /></g>
            <path d="M345 165 Q370 168 385 155" stroke="#1d3b35" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
        </g>
        <g fill="#f7d33c" opacity="0.9">
          <circle cx="160" cy="150" r="12" /><circle cx="205" cy="135" r="9" /><circle cx="240" cy="165" r="13" /><circle cx="185" cy="185" r="8" /><circle cx="290" cy="150" r="7" />
        </g>
        <rect x="90" y="262" width="240" height="14" rx="7" fill="#1d3b35" opacity="0.15" />
      </svg>
    </button>
  );
}

const FOTO_ACABADA: string = pascoalFoto.url;

const LEGENDA_FOTO = "Pascoal de mesa — versão acabada";

function FotoPascoal({ className = "" }: { className?: string }) {
  if (FOTO_ACABADA) {
    return (
      <img
        src={FOTO_ACABADA}
        alt="Camaleão verde de manchas amarelas, corpo turquesa brilhante e telinha no peito, ao lado do notebook"
        className={className}
      />
    );
  }
  return (
    <div className={`grid place-items-center gap-1 border-2 border-dashed border-primary/50 bg-card/60 p-6 text-center ${className}`}>
      <span className="font-display text-xl font-bold text-primary">Foto real do Pascoal</span>
      <span className="text-sm text-muted-foreground">Envie a foto da versão acabada no chat para ela aparecer aqui.</span>
    </div>
  );
}

const PECAS = [
  ["ESP32 DevKit V1", "R$ 35 – 60"],
  ["2× Servo SG90", "R$ 20 – 40"],
  ["Fita/anel de LEDs WS2812B (8–12 LEDs)", "R$ 15 – 35"],
  ["2 LEDs brancos/azuis 5 mm (olhos) + resistores 220 Ω", "R$ 2 – 5"],
  ["Sensor de toque TTP223", "R$ 3 – 8"],
  ["Fonte 5 V 2 A + cabo USB", "R$ 15 – 30"],
  ["Protoboard, jumpers e capacitor 470 µF", "R$ 15 – 30"],
  ["Corpo: impressão 3D ou biscuit/EVA + tinta", "R$ 15 – 50"],
  ["V2: microfone INMP441 + amplificador MAX98357A + alto-falante 3 W", "R$ 0 – 42"],
];

const ETAPAS = [
  ["Prepare o corpo", "Imprima em 3D ou modele o camaleão em duas metades, deixando espaço oco para eletrônica e furos para olhos, cabeça e rabo."],
  ["Teste o ESP32", "Instale a Arduino IDE com suporte ao ESP32 e carregue o exemplo Blink para confirmar a placa."],
  ["Monte os LEDs de cor", "Ligue a fita WS2812B ao GPIO 5, 5 V e GND, com capacitor de 470 µF na alimentação. Cole por dentro do corpo translúcido."],
  ["Instale os olhos", "LEDs nos GPIO 25 e 26, cada um com resistor de 220 Ω. Encaixe nos furos dos olhos."],
  ["Encaixe os servos", "Servo da cabeça no GPIO 18 e do rabo no GPIO 19. Fixe com parafusos e alimente direto pelos 5 V da fonte."],
  ["Adicione o toque", "Sensor TTP223 no GPIO 4, colado nas costas do camaleão, logo abaixo da pintura."],
  ["Carregue o código", "Envie o código base abaixo e teste: cada toque troca a cor e faz o Pascoal reagir."],
  ["Feche e decore", "Organize os fios, feche o corpo, pinte as manchas amarelas e dê boas-vindas ao Pascoal na sua mesa."],
];

const PINOS = [
  ["GPIO 5", "Dados WS2812B (cor do corpo)", "bg-leaf"],
  ["GPIO 4", "Sensor de toque TTP223", "bg-turq"],
  ["GPIO 18", "Servo da cabeça (PWM)", "bg-sun"],
  ["GPIO 19", "Servo do rabo (PWM)", "bg-sun"],
  ["GPIO 25", "LED olho esquerdo", "bg-coral"],
  ["GPIO 26", "LED olho direito", "bg-coral"],
  ["GPIO 32 / 33 / 14", "V2: microfone INMP441 (SD / WS / SCK)", "bg-secondary"],
  ["GPIO 22 / 21 / 27", "V2: MAX98357A (DIN / LRC / BCLK)", "bg-secondary"],
];

const CODIGO = `#include <Adafruit_NeoPixel.h>
#include <ESP32Servo.h>

#define PIN_LED   5
#define PIN_TOQUE 4
#define PIN_CAB   18
#define PIN_RABO  19
#define OLHO_E    25
#define OLHO_D    26
#define NUM_LEDS  10

Adafruit_NeoPixel fita(NUM_LEDS, PIN_LED, NEO_GRB + NEO_KHZ800);
Servo cabeca, rabo;

// verde, turquesa, laranja, amarelo, rosa, azul
uint32_t cores[] = {
  fita.Color(40,180,60),  fita.Color(30,190,170),
  fita.Color(240,130,30), fita.Color(240,200,20),
  fita.Color(240,90,160), fita.Color(50,130,240)
};
int corAtual = 0;
bool ultimoToque = false;
unsigned long proximaPiscada = 0;

void pintar(uint32_t c) {
  for (int i = 0; i < NUM_LEDS; i++) fita.setPixelColor(i, c);
  fita.show();
}

void piscar() {
  digitalWrite(OLHO_E, LOW); digitalWrite(OLHO_D, LOW);
  delay(120);
  digitalWrite(OLHO_E, HIGH); digitalWrite(OLHO_D, HIGH);
}

void reagir() {
  cabeca.write(60); rabo.write(130); delay(250);
  cabeca.write(120); rabo.write(50); delay(250);
  cabeca.write(90);  rabo.write(90);
}

void setup() {
  pinMode(PIN_TOQUE, INPUT);
  pinMode(OLHO_E, OUTPUT); pinMode(OLHO_D, OUTPUT);
  digitalWrite(OLHO_E, HIGH); digitalWrite(OLHO_D, HIGH);
  cabeca.attach(PIN_CAB); rabo.attach(PIN_RABO);
  cabeca.write(90); rabo.write(90);
  fita.begin(); fita.setBrightness(80);
  pintar(cores[corAtual]);
}

void loop() {
  bool toque = digitalRead(PIN_TOQUE);
  if (toque && !ultimoToque) {
    corAtual = (corAtual + 1) % 6;
    pintar(cores[corAtual]);
    reagir();
    piscar();
  }
  ultimoToque = toque;

  if (millis() > proximaPiscada) {
    piscar();
    proximaPiscada = millis() + random(2500, 6000);
  }
  delay(20);
}`;

function Secao({ id, titulo, kicker, children }: { id: string; titulo: string; kicker: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-display text-sm font-bold tracking-widest text-primary uppercase">{kicker}</p>
      <h2 className="mt-1 text-4xl font-extrabold md:text-5xl">{titulo}</h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Index() {
  const [i, setI] = useState(0);
  const cor = CORES[i] ?? CORES[0]!;
  const [copiado, setCopiado] = useState(false);

  return (
    <div className="font-sans">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="#topo" className="font-display text-2xl font-extrabold text-primary">Pascoal</a>
          <div className="hidden gap-6 text-sm font-semibold md:flex">
            <a href="#o-que-e">O que é</a><a href="#como-funciona">Como funciona</a><a href="#pecas">Peças</a>
            <a href="#montagem">Montagem</a><a href="#pinos">Pinos</a><a href="#codigo">Código</a>
          </div>
        </nav>
      </header>

      <section id="topo" className="relative overflow-hidden bg-linear-to-br from-secondary via-background to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-sun px-4 py-1 text-sm font-bold text-foreground">Projeto maker com ESP32</span>
            <h1 className="mt-5 text-6xl leading-none font-extrabold md:text-7xl">
              Oi, eu sou o <span className="text-primary">Pascoal</span>!
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              Um camaleão assistente de mesa que muda de cor ao toque, mexe a cabeça e o rabo e pisca pra você enquanto trabalha.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#montagem" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-lg transition hover:scale-105">Montar o meu</a>
              <a href="#pecas" className="rounded-full border-2 border-primary px-6 py-3 font-bold text-primary">Ver peças</a>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <Camaleao cor={cor.hex} onClick={() => setI((i + 1) % CORES.length)} />
            <p className="mt-2 text-sm font-semibold text-muted-foreground">Toque em mim! Cor atual: <span style={{ color: cor.hex }}>{cor.nome}</span></p>
            <div className="mt-3 flex gap-2">
              {CORES.map((c, n) => (
                <button key={c.nome} aria-label={c.nome} onClick={() => setI(n)} className={`size-7 rounded-full border-4 transition ${n === i ? "scale-125 border-foreground" : "border-background"}`} style={{ backgroundColor: c.hex }} />
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-16">
          <FotoPascoal className="aspect-[16/9] w-full rounded-3xl border-2 border-primary/20 object-cover shadow-xl" />
        </div>
      </section>

      <Secao id="o-que-e" kicker="O que é" titulo="Um bichinho de estimação eletrônico">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["🦎", "Personagem de mesa", "Verde com manchas amarelas, o Pascoal fica ao lado do teclado fazendo companhia."],
            ["🎨", "Muda de cor", "Seis cores ao toque: verde, turquesa, laranja, amarelo, rosa e azul."],
            ["🗣️", "Versão 2 com voz", "Com microfone e alto-falante, ganha voz e IA para conversar e responder perguntas."],
          ].map(([e, t, d]) => (
            <div key={t} className="rounded-3xl border-2 bg-card p-7 shadow-sm">
              <div className="text-4xl">{e}</div><h3 className="mt-3 text-2xl font-bold">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Secao>

      <Secao id="versao-acabada" kicker="O resultado" titulo="Versão acabada">
        <figure className="mx-auto max-w-4xl">
          <FotoPascoal className="aspect-[16/10] w-full rounded-3xl border-2 border-primary/20 object-cover shadow-xl" />
          <figcaption className="mt-4 text-center font-display text-xl font-bold text-primary">{LEGENDA_FOTO}</figcaption>
        </figure>
      </Secao>

      <div className="bg-secondary">
        <Secao id="como-funciona" kicker="Como funciona" titulo="Toque → cor → movimento">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["1. Toque", "O sensor capacitivo nas costas detecta seu dedo.", "bg-turq"],
              ["2. Cor", "O ESP32 troca a cor da fita de LEDs dentro do corpo.", "bg-leaf"],
              ["3. Movimento", "Dois servos SG90 balançam a cabeça e o rabo.", "bg-sun"],
              ["4. Piscada", "LEDs nos olhos piscam em intervalos aleatórios.", "bg-coral"],
            ].map(([t, d, c]) => (
              <div key={t} className="rounded-3xl bg-card p-6">
                <div className={`mb-4 h-2 w-12 rounded-full ${c}`} />
                <h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-2xl border-2 border-dashed border-primary bg-card p-5 text-sm">
            <strong>Versão 2:</strong> um microfone I2S (INMP441) capta sua voz, o ESP32 envia o áudio via Wi-Fi para um serviço de IA e a resposta toca no alto-falante pelo amplificador MAX98357A.
          </p>
        </Secao>
      </div>

      <Secao id="pecas" kicker="Lista de peças" titulo="Quanto custa o Pascoal">
        <div className="overflow-hidden rounded-3xl border-2">
          <table className="w-full text-left">
            <thead className="bg-primary text-primary-foreground"><tr><th className="p-4">Peça</th><th className="p-4 text-right">Preço estimado</th></tr></thead>
            <tbody>
              {PECAS.map(([p, v]) => (
                <tr key={p} className="border-t even:bg-secondary/50"><td className="p-4">{p}</td><td className="p-4 text-right font-semibold whitespace-nowrap">{v}</td></tr>
              ))}
            </tbody>
            <tfoot><tr className="bg-sun font-display text-xl font-extrabold"><td className="p-4">Total</td><td className="p-4 text-right">R$ 120 – 300</td></tr></tfoot>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Preços aproximados no varejo brasileiro; variam com loja e frete.</p>
      </Secao>

      <div className="bg-secondary">
        <Secao id="montagem" kicker="Passo a passo" titulo="Montagem em 8 etapas">
          <ol className="grid gap-5 md:grid-cols-2">
            {ETAPAS.map(([t, d], n) => (
              <li key={t} className="flex gap-4 rounded-3xl bg-card p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary font-display text-2xl font-extrabold text-primary-foreground">{n + 1}</span>
                <div className="min-w-0"><h3 className="text-xl font-bold">{t}</h3><p className="mt-1 text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </Secao>
      </div>

      <Secao id="pinos" kicker="Ligações" titulo="Mapa de pinos do ESP32">
        <div className="grid gap-3 md:grid-cols-2">
          {PINOS.map(([p, f, c]) => (
            <div key={p} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border-2 bg-card p-4">
              <span className={`rounded-xl px-3 py-2 font-mono text-sm font-bold ${c}`}>{p}</span><span>{f}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Alimente servos e LEDs pelos 5 V da fonte externa e una o GND da fonte ao GND do ESP32.</p>
      </Secao>

      <div className="bg-foreground text-background">
        <Secao id="codigo" kicker="Arduino IDE" titulo="Código base">
          <p className="mb-4 opacity-80">Bibliotecas: <code>Adafruit NeoPixel</code> e <code>ESP32Servo</code>.</p>
          <div className="relative">
            <button onClick={() => { void navigator.clipboard.writeText(CODIGO); setCopiado(true); }} className="absolute top-3 right-3 rounded-full bg-sun px-4 py-1.5 text-sm font-bold text-foreground">
              {copiado ? "Copiado!" : "Copiar"}
            </button>
            <pre className="max-h-[600px] overflow-auto rounded-3xl bg-background/10 p-6 font-mono text-sm leading-relaxed"><code>{CODIGO}</code></pre>
          </div>
        </Secao>
      </div>

      <footer className="py-10 text-center text-sm text-muted-foreground">🦎 Pascoal de Mesa — feito com ESP32 e muito carinho.</footer>
    </div>
  );
}
