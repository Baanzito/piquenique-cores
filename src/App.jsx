import { motion } from "framer-motion";
import { CalendarDays, Clock, MapPin, Heart, Sparkles, Palette, PartyPopper } from "lucide-react";
import { useState } from "react";

const CONFIG = {
  titulo: "Piquenique das Cores",
  casal: "Diego ❤",
  data: "2025-08-31",
  hora: "14:30",
  local: "Parque da Cidade Sarah Kubitschek",
  pontoEncontro: "Gramado próximo ao Nicolandia",
  linkMapa: "https://maps.app.goo.gl/7XjK3Y5mZ8vL9wNq7",
  cidade: "Brasília, DF",
};

const coresLanches = [
  { cor: "Vermelho", comida: "Morangos, Doritos, Pringles", bg: "bg-red-500" },
  { cor: "Amarelo", comida: "Cheetos, abacaxi, suco de maracujá", bg: "bg-yellow-400" },
  { cor: "Verde", comida: "Uvas verdes, Snickers, guacamole", bg: "bg-green-500" },
  { cor: "Laranja", comida: "Fanta, suco de laranja, +Cheetos", bg: "bg-orange-500" },
  { cor: "Roxo", comida: "Uvas roxas, Fini, Chocolates", bg: "bg-violet-500" },
];

export default function ConviteRomantico() {
  const [isSending, setIsSending] = useState(false);

  const handleClick = () => {
    setIsSending(true);
    setTimeout(() => setIsSending(false), 2000);
  };

  const mapLink = CONFIG.linkMapa && CONFIG.linkMapa !== "https://maps.app.goo.gl/" ? CONFIG.linkMapa : "#";

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-amber-50 text-stone-800">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-white/70 shadow-sm backdrop-blur text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Convite Especial</span>
            </div>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
              {CONFIG.titulo}
            </h1>
            <p className="mt-2 text-lg text-stone-600">Um convite de {CONFIG.casal}</p>

            <div className="mt-6 space-y-2 text-stone-700">
              <p className="flex justify-center items-center gap-2">
                <CalendarDays className="w-5 h-5" />
                <span>
                  {new Date(`${CONFIG.data}T${CONFIG.hora}:00`).toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
              </p>
              <p className="flex justify-center items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{CONFIG.hora}</span>
              </p>
              <p className="flex justify-center items-center gap-2">
                <MapPin className="w-5 h-5" />
                <a
                  className={`underline underline-offset-4 decoration-dotted ${mapLink === "#" ? "opacity-50 cursor-not-allowed" : "hover:opacity-80"}`}
                  href={mapLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  {CONFIG.local} • {CONFIG.pontoEncontro} – {CONFIG.cidade}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Explicação */}
      <section className="max-w-3xl mx-auto px-6 pb-12 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-lg leading-relaxed text-stone-700"
        >
          Quero te convidar para um momento especial: nosso <strong>Piquenique das Cores</strong>. ❤ <br />
          A ideia é simples e divertida: cada cor vai representar um lanche delicioso que vamos levar e compartilhar juntos.
        </motion.p>
      </section>

      {/* Cores e lanches */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8 flex items-center justify-center gap-2">
          <Palette className="w-6 h-6" /> As cores do nosso piquenique
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {coresLanches.map((item) => (
            <div key={item.cor} className="rounded-3xl bg-white shadow-md border border-stone-200 p-6 flex flex-col items-center text-center">
              <div className={`w-12 h-12 rounded-full ${item.bg} mb-4`} />
              <h3 className="text-lg font-semibold">{item.cor}</h3>
              <p className="mt-2 text-stone-600 text-sm">{item.comida}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Botão Aceitar */}
      <section className="max-w-2xl mx-auto px-6 pb-16 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
          <a
            href="https://wa.me/5561994580082?text=Sim%2C+aceito+ir+ao+nosso+piquenique+das+cores!"
            target="_blank"
            rel="noreferrer"
            onClick={handleClick}
            className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 bg-pink-500 text-white font-medium shadow-lg hover:opacity-90 transition ${isSending ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <PartyPopper className="w-5 h-5" />
            {isSending ? 'Enviando...' : 'Aceito com amor 💕'}
          </a>
        </motion.div>
      </section>

      {/* Rodapé */}
      <footer className="pb-12 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <div className="rounded-3xl bg-white border border-stone-200 shadow-sm p-6 md:p-8 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full grid place-items-center text-white bg-pink-500">
                <Heart className="w-5 h-5" />
              </div>
              <p className="font-semibold">Com amor, Diego</p>
            </div>
            <p className="text-sm text-stone-500">Mal posso esperar para esse momento só nosso 💖</p>
          </div>
        </div>
      </footer>
    </div>
  );
}