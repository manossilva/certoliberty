import { Needle, CheckCircle } from '@phosphor-icons/react'

function EmbroideryArt() {
  return (
    <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/5] shadow-2xl bg-[#031c42] flex items-center justify-center">
      <svg
        viewBox="0 0 400 500"
        className="w-full h-full absolute inset-0 opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid de pontos de bordado */}
        {Array.from({ length: 20 }).map((_, row) =>
          Array.from({ length: 16 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 26 + 13}
              cy={row * 26 + 13}
              r="1.5"
              fill="#eae7e4"
            />
          ))
        )}
        {/* Linhas decorativas de bordado */}
        <path d="M 50 100 Q 200 50 350 100 Q 200 150 50 100 Z" fill="none" stroke="#f26522" strokeWidth="1.5" />
        <path d="M 50 200 Q 200 150 350 200 Q 200 250 50 200 Z" fill="none" stroke="#f26522" strokeWidth="1.5" />
        <path d="M 50 300 Q 200 250 350 300 Q 200 350 50 300 Z" fill="none" stroke="#f26522" strokeWidth="1.5" />
        <path d="M 50 400 Q 200 350 350 400 Q 200 450 50 400 Z" fill="none" stroke="#f26522" strokeWidth="1.5" />
      </svg>

      {/* Emblema central */}
      <div className="relative z-10 flex flex-col items-center gap-4 p-8">
        <div className="w-24 h-24 rounded-full bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center">
          <svg viewBox="0 0 60 60" className="w-12 h-12" fill="none">
            <g transform="rotate(-35, 30, 30)">
              <rect x="27" y="6" width="6" height="32" rx="3" fill="#eae7e4" />
              <ellipse cx="30" cy="6" rx="3" ry="4" fill="#eae7e4" />
              <ellipse cx="30" cy="6" rx="1.5" ry="2" fill="#042353" />
              <polygon points="27,38 33,38 30,48" fill="#eae7e4" />
            </g>
            <path d="M 14 50 Q 30 40 46 46" stroke="#f26522" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="text-center">
          <div className="font-heading font-black text-4xl text-white">LIBERTY</div>
          <div className="text-brand-orange text-sm tracking-widest font-bold">BORDADOS</div>
        </div>
        <div className="text-brand-light/50 text-xs tracking-wider text-center">
          Qualidade em cada ponto
        </div>
      </div>

      <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-orange rounded-full mix-blend-multiply blur-2xl opacity-40 z-0" />
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#031c42] relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 reveal relative">
          <EmbroideryArt />
        </div>

        <div className="order-1 md:order-2 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-orange text-sm font-bold tracking-widest uppercase mb-6">
            <Needle weight="fill" />
            Tradição e Tecnologia
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black mb-6 leading-tight text-white">
            Fabricação <span className="text-brand-orange">Própria.</span>
            <br />Qualidade Absoluta.
          </h2>
          <p className="text-lg text-brand-light/80 mb-6 leading-relaxed">
            Na Liberty Bordados, cada fio conta uma história. Combinamos a precisão das mais
            modernas máquinas industriais com o cuidado do acabamento artesanal.
          </p>
          <p className="text-lg text-brand-light/80 mb-8 leading-relaxed">
            Nossa estrutura permite atender de pequenos pedidos a grandes produções corporativas,
            garantindo que a sua marca seja representada com a máxima excelência.
          </p>

          <ul className="space-y-4 font-medium text-brand-light">
            {[
              'Fios de alta durabilidade',
              'Maquinário de última geração',
              'Controle de qualidade rigoroso',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle size={20} weight="fill" className="text-brand-orange flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
