import {
  BookOpenText,
  WhatsappLogo,
  TiktokLogo,
  Handshake,
  ShoppingBag,
} from '@phosphor-icons/react'
import { LINKS } from '../config/links'

export default function Hero({ onOpenCatalog }) {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center py-16 px-6 relative overflow-hidden"
    >
      {/* Decoração de fundo */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-100,200 Q200,50 500,300 T1200,100"
            fill="none" stroke="#eae7e4" strokeWidth="2" strokeDasharray="10 15"
          />
          <path
            d="M-100,500 Q300,700 700,400 T1500,600"
            fill="none" stroke="#f26522" strokeWidth="1" strokeDasharray="5 10"
          />
        </svg>
      </div>

      <div className="max-w-2xl w-full text-center z-10 reveal">
        <div className="mb-10 animate-float flex justify-center w-full max-w-[280px] md:max-w-md mx-auto">
          <img
            src="https://hcdsbawdwzmlujxnxymf.supabase.co/storage/v1/object/public/video%20lp1/download-removebg-preview.png"
            alt="Liberty Bordados"
            className="w-full h-auto object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)]"
          />
        </div>

        <p className="text-lg md:text-xl font-light mb-10 text-brand-light/80 max-w-lg mx-auto">
          Bordados de alta qualidade com tecnologia e precisão. Conecte-se conosco.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          {/* Ver Catálogo */}
          <button
            onClick={onOpenCatalog}
            className="sm:col-span-2 btn-stitch bg-brand-orange text-white py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg hover:bg-[#e05a1b] transition-colors shadow-lg shadow-brand-orange/20"
          >
            <BookOpenText size={28} weight="fill" />
            Ver Todos Produtos
          </button>

          {/* WhatsApp Atacado */}
          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn-stitch bg-white text-brand-blue py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-gray-100 transition-colors"
          >
            <WhatsappLogo size={24} weight="fill" className="text-green-500" />
            Compre no Atacado
          </a>

          {/* TikTok */}
          <a
            href={LINKS.tiktok}
            target="_blank"
            rel="noreferrer"
            className="btn-stitch bg-white text-brand-blue py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-gray-100 transition-colors"
          >
            <TiktokLogo size={24} weight="fill" className="text-black" />
            Compre no TikTok
          </a>

          {/* Mercado Livre */}
          <a
            href={LINKS.mercadolivre}
            target="_blank"
            rel="noreferrer"
            className="btn-stitch bg-white text-brand-blue py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-gray-100 transition-colors"
          >
            <Handshake size={24} weight="fill" className="text-yellow-500" />
            Compre no Mercado Livre
          </a>

          {/* Shopee */}
          <a
            href={LINKS.shopee}
            target="_blank"
            rel="noreferrer"
            className="btn-stitch bg-white text-brand-blue py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-gray-100 transition-colors"
          >
            <ShoppingBag size={24} weight="fill" className="text-brand-orange" />
            Compre na Shopee
          </a>
        </div>
      </div>
    </section>
  )
}
