import { X, LockKey } from '@phosphor-icons/react'

export default function AdminModal({ open, onClose }) {
  return (
    <div className={`modal-overlay fixed inset-0 z-[60] flex items-center justify-center p-4 ${open ? 'active' : ''}`}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="modal-box relative w-full max-w-md bg-white text-brand-blue rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-brand-blue text-white p-6 relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white">
            <X size={20} />
          </button>
          <h3 className="font-heading font-bold text-xl flex items-center gap-2">
            <LockKey size={20} weight="fill" /> Área Restrita
          </h3>
          <p className="text-sm text-white/70 mt-1">Gerenciamento do Catálogo</p>
        </div>

        <div className="p-10 flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center">
            <LockKey size={32} weight="fill" className="text-brand-orange" />
          </div>
          <h4 className="font-heading font-bold text-xl text-brand-blue">Em breve</h4>
          <p className="text-sm text-brand-blue/60 max-w-xs">
            O painel administrativo estará disponível em breve. Em desenvolvimento.
          </p>
          <button
            onClick={onClose}
            className="mt-2 px-6 py-2 bg-brand-blue text-white rounded-xl font-bold hover:bg-[#031c42] transition-colors text-sm"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}
