import { Needle, CheckCircle } from '@phosphor-icons/react'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#031c42] relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 reveal relative">
          <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/5] shadow-2xl">
            <div className="absolute inset-0 bg-brand-blue mix-blend-overlay opacity-20 z-10" />
            <img
              src="https://hcdsbawdwzmlujxnxymf.supabase.co/storage/v1/object/public/video%20lp1/Gemini_Generated_Image_q2pdseq2pdseq2pd.png"
              alt="Máquinas de Bordado"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-orange rounded-full mix-blend-multiply blur-2xl opacity-40 z-0" />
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
