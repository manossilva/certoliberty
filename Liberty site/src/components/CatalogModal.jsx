import { useState } from 'react'
import { ArrowLeft, Books, WhatsappLogo, LockKey } from '@phosphor-icons/react'
import { LINKS } from '../config/links'

const PLACEHOLDER_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%239ca3af'%3ESem Foto%3C/text%3E%3C/svg%3E"

const CATEGORIES = ['Camisas', 'Jaquetas', 'Bonés', 'Uniformes', 'Moletons']

const PRODUCTS = [
  { id: 1, nome: 'Camisa Polo Bordada', categoria: 'Camisas', descricao: 'Camisa polo 100% algodão com bordado personalizado no peito.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 2, nome: 'Camisa Social Empresa', categoria: 'Camisas', descricao: 'Camisa social com logo bordado para uniformes corporativos.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 3, nome: 'Jaqueta Universitária', categoria: 'Jaquetas', descricao: 'Jaqueta com bordado em relevo, perfeita para formaturas e grupos.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 4, nome: 'Jaqueta Corporativa', categoria: 'Jaquetas', descricao: 'Jaqueta bomber com bordado frontal e traseiro personalizável.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 5, nome: 'Boné Snapback', categoria: 'Bonés', descricao: 'Boné aba reta com bordado 3D de alta definição.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 6, nome: 'Boné Trucker', categoria: 'Bonés', descricao: 'Boné trucker com tela traseira e bordado personalizado.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 7, nome: 'Uniforme Operacional', categoria: 'Uniformes', descricao: 'Conjunto de uniforme completo com bordado da empresa.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 8, nome: 'Uniforme Esportivo', categoria: 'Uniformes', descricao: 'Camisa esportiva dry-fit com escudo bordado.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 9, nome: 'Moletom Canguru', categoria: 'Moletons', descricao: 'Moletom com capuz e bordado no peito, ideal para o frio.', foto_url: null, texto_botao: 'Fazer Orçamento' },
  { id: 10, nome: 'Moletom Careca', categoria: 'Moletons', descricao: 'Moletom sem capuz com bordado centralizado.', foto_url: null, texto_botao: 'Fazer Orçamento' },
]

function ProductCard({ prod }) {
  const msg = encodeURIComponent(
    `Olá! Tenho interesse no produto: ${prod.nome} da categoria ${prod.categoria}.`
  )
  const linkWhats = `https://wa.me/${LINKS.whatsappCatalog}?text=${msg}`

  return (
    <div className="bg-white rounded-2xl p-3 shadow-lg hover:shadow-xl transition-shadow border border-brand-blue/5 flex flex-col group">
      <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100 relative">
        <img
          src={prod.foto_url || PLACEHOLDER_SVG}
          alt={prod.nome}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.currentTarget.src = PLACEHOLDER_SVG }}
        />
        <div className="absolute top-2 right-2 bg-brand-light/90 backdrop-blur text-brand-blue text-xs font-bold px-2 py-1 rounded-full">
          {prod.categoria}
        </div>
      </div>
      <h3 className="font-bold text-brand-blue text-lg mb-1 leading-tight">{prod.nome}</h3>
      <p className="text-xs text-brand-blue/70 mb-3 line-clamp-2">{prod.descricao}</p>
      <div className="mt-auto pt-4">
        <a
          href={linkWhats}
          target="_blank"
          rel="noreferrer"
          className="w-full bg-brand-orange/10 text-brand-orange hover:bg-brand-orange hover:text-white transition-colors py-2 rounded-xl flex items-center justify-center gap-2 font-bold text-sm border border-brand-orange/20"
        >
          <WhatsappLogo size={18} weight="fill" />
          {prod.texto_botao}
        </a>
      </div>
    </div>
  )
}

export default function CatalogModal({ open, onClose, onOpenAdmin }) {
  const [currentCategory, setCurrentCategory] = useState('Todos')

  const filtered =
    currentCategory === 'Todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoria === currentCategory)

  return (
    <div className={`modal-overlay fixed inset-0 z-50 flex items-center justify-center ${open ? 'active' : ''}`}>
      <div className="absolute inset-0 glass-dark" onClick={onClose} />

      <div className="modal-box relative w-full h-full bg-brand-light flex flex-col overflow-hidden text-brand-blue">
        {/* Header */}
        <div className="px-6 py-4 border-b border-brand-blue/10 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="p-2 bg-brand-blue/10 hover:bg-brand-blue/20 text-brand-blue rounded-full transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <h2 className="font-heading font-black text-2xl text-brand-blue flex items-center gap-2">
              <Books size={24} weight="fill" className="text-brand-orange" />
              Catálogo
            </h2>
          </div>
          <button
            onClick={onOpenAdmin}
            className="text-xs font-bold text-brand-blue hover:text-brand-orange transition-colors flex items-center gap-1 bg-white border border-brand-blue/10 px-4 py-2 rounded-full shadow-sm hover:shadow"
          >
            <LockKey size={14} weight="fill" />
            Admin
          </button>
        </div>

        {/* Filtros de categoria */}
        <div className="px-6 py-4 bg-brand-light flex gap-2 overflow-x-auto whitespace-nowrap hide-scroll">
          {['Todos', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setCurrentCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                currentCategory === cat
                  ? 'bg-brand-blue text-white'
                  : 'bg-white text-brand-blue border border-brand-blue/20 hover:border-brand-orange'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid de produtos */}
        <div className="p-6 overflow-y-auto flex-1 bg-brand-light">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((prod) => (
              <ProductCard key={prod.id} prod={prod} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
