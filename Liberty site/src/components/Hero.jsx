import {
  BookOpenText,
  WhatsappLogo,
  TiktokLogo,
  Handshake,
  ShoppingBag,
} from '@phosphor-icons/react'
import { LINKS } from '../config/links'

function BrandLogo() {
  return (
    <div className="mb-10 flex flex-col items-center gap-4 select-none">
      <svg viewBox="0 0 120 120" className="w-28 h-28 md:w-36 md:h-36" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer decorative ring */}
        <circle cx="60" cy="60" r="56" stroke="#f26522" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5" />
        {/* Inner circle */}
        <circle cx="60" cy="60" r="46" fill="#042353" stroke="#eae7e4" strokeWidth="0.5" opacity="0.3" />
        {/* Needle */}
        <g transform="rotate(-35, 60, 60)">
          <rect x="57" y="18" width="6" height="54" rx="3" fill="#eae7e4" />
          <ellipse cx="60" cy="18" rx="3" ry="4" fill="#eae7e4" />
          <ellipse cx="60" cy="18" rx="1.5" ry="2" fill="#042353" />
          <polygon points="57,72 63,72 60,84" fill="#eae7e4" />
        </g>
        {/* Thread arc */}
        <path
          d="M 38 90 Q 60 72 82 80 Q 94 84 100 76"
          stroke="#f26522"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M 28 98 Q 50 80 74 88"
          stroke="#f26522"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>

      <div className="text-center">
        <div className="font-heading font-black text-5xl md:text-6xl text-white tracking-tight leading-none">
          LIBERTY
        </div>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex-1 h-px bg-brand-orange/50" />
          <span className="text-brand-orange font-bold tracking-[0.4em] text-xs uppercase">
            Bordados
          </span>
          <div className="flex-1 h-px bg-brand-orange/50" />
        </div>
      </div>
    </div>
  )
}

export default function Hero({ onOpenCatalog }) {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center py-16 px-6 relative overflow-hidden"
    >
      {/* Background decoration */}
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
        <BrandLogo />

        <p className="text-lg md:text-xl font-light mb-10 text-brand-light/80 max-w-lg mx-auto">
          Bordados de alta qualidade com tecnologia e precisão. Conecte-se conosco.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          <button
            onClick={onOpenCatalog}
            className="sm:col-span-2 btn-stitch bg-brand-orange text-white py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg hover:bg-[#e05a1b] transition-colors shadow-lg shadow-brand-orange/20"
          >
            <BookOpenText size={28} weight="fill" />
            Ver Todos Produtos
          </button>

          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn-stitch bg-white text-brand-blue py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-gray-100 transition-colors"
          >
            <WhatsappLogo size={24} weight="fill" className="text-green-500" />
            Compre no Atacado
          </a>

          <a
            href={LINKS.tiktok}
            target="_blank"
            rel="noreferrer"
            className="btn-stitch bg-white text-brand-blue py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-gray-100 transition-colors"
          >
            <TiktokLogo size={24} weight="fill" className="text-black" />
            Compre no TikTok
          </a>

          <a
            href={LINKS.mercadolivre}
            target="_blank"
            rel="noreferrer"
            className="btn-stitch bg-white text-brand-blue py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-gray-100 transition-colors"
          >
            <Handshake size={24} weight="fill" className="text-yellow-500" />
            Compre no Mercado Livre
          </a>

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
