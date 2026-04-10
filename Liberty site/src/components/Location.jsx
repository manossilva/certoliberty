import { MapPin, Clock } from '@phosphor-icons/react'

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 bg-brand-blue text-brand-light relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center reveal">
        <h2 className="font-heading text-4xl md:text-5xl font-black mb-4 text-white">
          Onde nos <span className="text-brand-orange">Encontrar</span>
        </h2>
        <p className="text-brand-light/70 max-w-2xl mb-12">
          Venha nos visitar e conhecer de perto nossa linha de produção e showroom de produtos finais.
        </p>

        <div className="w-full max-w-4xl bg-white/5 backdrop-blur-md border border-white/10 p-2 md:p-4 rounded-3xl shadow-2xl">
          <div className="w-full h-[400px] rounded-2xl overflow-hidden bg-brand-light relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975766258416!2d-46.65649438440669!3d-23.561349567475146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%20-%20S%C3%A3o%20Paulo%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1679000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(50%) contrast(1.2)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Liberty Bordados"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row gap-8 text-left max-w-4xl w-full justify-center">
          <div className="flex items-start gap-4">
            <div className="bg-brand-orange/20 p-3 rounded-full text-brand-orange">
              <MapPin size={24} weight="fill" />
            </div>
            <div>
              <h4 className="font-bold text-lg text-white">Endereço</h4>
              <p className="text-brand-light/70">Rua Exemplo das Confecções, 123<br />Bairro Industrial - SP</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-brand-orange/20 p-3 rounded-full text-brand-orange">
              <Clock size={24} weight="fill" />
            </div>
            <div>
              <h4 className="font-bold text-lg text-white">Horário de Funcionamento</h4>
              <p className="text-brand-light/70">Segunda a Sexta: 08h às 18h<br />Sábado: 08h às 12h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
