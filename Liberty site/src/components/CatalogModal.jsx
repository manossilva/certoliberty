import { useState, useEffect, useCallback } from 'react'
import { ArrowLeft, Books, WhatsappLogo, LockKey } from '@phosphor-icons/react'
import { supabase } from '../config/supabase'
import { LINKS } from '../config/links'

// Converte links do Google Drive para URL de thumbnail confiável
function resolveImageUrl(url) {
  if (!url) return null
  try {
    if (url.includes('drive.google.com/file/d/')) {
      const id = url.split('/d/')[1].split('/')[0]
      return `https://drive.google.com/thumbnail?id=${id}&sz=w400`
    }
    if (url.includes('drive.google.com/open?id=')) {
      const id = new URLSearchParams(url.split('?')[1]).get('id')
      if (id) return `https://drive.google.com/thumbnail?id=${id}&sz=w400`
    }
  } catch (_) {}
  return url
}

// SVG placeholder inline para quando a imagem falhar
const PLACEHOLDER_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%239ca3af'%3ESem Foto%3C/text%3E%3C/svg%3E"

function ProductCard({ prod }) {
  const imgUrl = resolveImageUrl(prod.foto_url)
  const msg = encodeURIComponent(
    `Olá! Tenho interesse no produto: ${prod.nome} da categoria ${prod.categoria}.`
  )
  const linkWhats = `https://wa.me/${LINKS.whatsappCatalog}?text=${msg}`

  return (
    <div className="bg-white rounded-2xl p-3 shadow-lg hover:shadow-xl transition-shadow border border-brand-blue/5 flex flex-col group">
      <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100 relative">
        <img
          src={imgUrl || PLACEHOLDER_SVG}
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
      <p className="text-xs text-brand-blue/70 mb-3 line-clamp-2">{prod.descricao || ''}</p>
      <div className="mt-auto pt-4">
        <a
          href={linkWhats}
          target="_blank"
          rel="noreferrer"
          className="w-full bg-brand-orange/10 text-brand-orange hover:bg-brand-orange hover:text-white transition-colors py-2 rounded-xl flex items-center justify-center gap-2 font-bold text-sm border border-brand-orange/20"
        >
          <WhatsappLogo size={18} weight="fill" />
          {prod.texto_botao || 'Fazer Orçamento'}
        </a>
      </div>
    </div>
  )
}

export default function CatalogModal({ open, onClose, onOpenAdmin }) {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [currentCategory, setCurrentCategory] = useState('Todos')
  const [loading, setLoading] = useState(false)

  const loadData = useCallback(async () => {
    setLoading(true)
    const [{ data: cats }, { data: prods }] = await Promise.all([
      supabase.from('categoria').select('*'),
      supabase.from('produto').select('*').order('id', { ascending: false }),
    ])
    setCategories(cats || [])
    setProducts(prods || [])
    setLoading(false)
  }, [])

  useEffect(() => {
    if (open) {
      setCurrentCategory('Todos')
      loadData()
    }
  }, [open, loadData])

  const filtered =
    currentCategory === 'Todos' ? products : products.filter((p) => p.categoria === currentCategory)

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
          {['Todos', ...categories.map((c) => c.nome)].map((cat) => (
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
          {loading ? (
            <div className="text-center text-brand-blue/50 py-10">Carregando catálogo...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center text-brand-blue/50 py-10">Nenhum produto encontrado nesta categoria.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((prod) => (
                <ProductCard key={prod.id} prod={prod} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
