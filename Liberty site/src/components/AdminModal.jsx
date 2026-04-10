import { useState, useEffect, useCallback } from 'react'
import { X, LockKey, Eye, EyeSlash, SignOut, Trash, Plus, Check, Spinner } from '@phosphor-icons/react'
import { supabase } from '../config/supabase'

export default function AdminModal({ open, onClose }) {
  const [view, setView] = useState('login') // 'login' | 'success' | 'dashboard'
  const [tab, setTab] = useState('add')
  const [email, setEmail] = useState('libertybordado@gmail.com')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)

  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [newCatName, setNewCatName] = useState('')

  const [form, setForm] = useState({
    nome: '', descricao: '', categoria: '', foto_url: '', texto_botao: 'Fazer Orçamento',
  })
  const [formLoading, setFormLoading] = useState(false)

  const loadData = useCallback(async () => {
    const [{ data: cats }, { data: prods }] = await Promise.all([
      supabase.from('categoria').select('*'),
      supabase.from('produto').select('*').order('id', { ascending: false }),
    ])
    setCategories(cats || [])
    setProducts(prods || [])
  }, [])

  useEffect(() => {
    if (!open) {
      setPassword('')
      setShowPass(false)
      return
    }
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setView('dashboard')
        loadData()
      } else {
        setView('login')
      }
    })
  }, [open, loadData])

  async function handleLogin() {
    if (!email || !password) return alert('Preencha o e-mail e a senha!')
    setLoginLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoginLoading(false)
    if (error) {
      alert('E-mail ou senha incorretos!')
      setPassword('')
      return
    }
    setView('success')
    await loadData()
    setTimeout(() => {
      setView('dashboard')
      setPassword('')
    }, 1500)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    setView('login')
  }

  async function handleAddCategory() {
    const nome = newCatName.trim()
    if (!nome) return
    const { error } = await supabase.from('categoria').insert([{ nome }])
    if (error) return alert('Erro ao salvar categoria: ' + error.message)
    setNewCatName('')
    loadData()
  }

  async function handleDeleteCategory(id) {
    if (!confirm('Tem certeza que deseja deletar esta categoria?')) return
    const { error } = await supabase.from('categoria').delete().eq('id', id)
    if (error) return alert('Erro ao excluir: ' + error.message)
    loadData()
  }

  async function handleDeleteProduct(id) {
    if (!confirm('Tem certeza que deseja deletar este produto?')) return
    const { error } = await supabase.from('produto').delete().eq('id', id)
    if (error) return alert('Erro ao excluir: ' + error.message)
    loadData()
  }

  async function handleProductSubmit(e) {
    e.preventDefault()
    setFormLoading(true)
    const { error } = await supabase.from('produto').insert([form])
    setFormLoading(false)
    if (error) return alert('Erro ao salvar: ' + error.message)
    alert('Produto adicionado com sucesso!')
    setForm({ nome: '', descricao: '', categoria: '', foto_url: '', texto_botao: 'Fazer Orçamento' })
    loadData()
    setTab('manage')
  }

  return (
    <div className={`modal-overlay fixed inset-0 z-[60] flex items-center justify-center p-4 ${open ? 'active' : ''}`}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="modal-box relative w-full max-w-md bg-white text-brand-blue rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-brand-blue text-white p-6 relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white">
            <X size={20} />
          </button>
          <h3 className="font-heading font-bold text-xl flex items-center gap-2">
            <LockKey size={20} weight="fill" /> Área Restrita
          </h3>
          <p className="text-sm text-white/70 mt-1">Gerenciamento do Catálogo</p>
        </div>

        {/* Login */}
        {view === 'login' && (
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-bold text-brand-blue mb-1">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full px-4 py-3 rounded-xl bg-brand-light border-2 border-transparent focus:border-brand-orange focus:outline-none transition-colors text-brand-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-blue mb-1">Senha de Acesso</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-brand-light border-2 border-transparent focus:border-brand-orange focus:outline-none transition-colors pr-12 text-brand-blue"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-blue/50 hover:text-brand-orange transition-colors"
                >
                  {showPass ? <EyeSlash size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            <button
              onClick={handleLogin}
              disabled={loginLoading}
              className="w-full bg-brand-orange text-white py-3 rounded-xl font-bold hover:bg-[#e05a1b] transition-colors flex justify-center items-center gap-2 mt-2 disabled:opacity-60"
            >
              {loginLoading ? <><Spinner size={20} className="animate-spin" /> Verificando...</> : 'Entrar'}
            </button>
          </div>
        )}

        {/* Animação de sucesso */}
        {view === 'success' && (
          <div className="p-6 flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4 animate-[success-pop_0.5s_ease-out]">
              <Check size={32} weight="bold" className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-brand-blue">Acesso Liberado!</h3>
            <p className="text-sm text-brand-blue/60 mt-1">Redirecionando...</p>
          </div>
        )}

        {/* Dashboard */}
        {view === 'dashboard' && (
          <div className="p-6 h-[70vh] flex flex-col">
            <div className="flex justify-between items-center mb-6 border-b border-brand-blue/10 pb-2">
              <div className="flex gap-2">
                <button
                  onClick={() => setTab('add')}
                  className={`text-sm font-bold pb-1 ${tab === 'add' ? 'text-brand-blue border-b-2 border-brand-orange' : 'text-brand-blue/50 hover:text-brand-blue'}`}
                >
                  Novo Produto
                </button>
                <button
                  onClick={() => setTab('manage')}
                  className={`text-sm font-bold pb-1 ${tab === 'manage' ? 'text-brand-blue border-b-2 border-brand-orange' : 'text-brand-blue/50 hover:text-brand-blue'}`}
                >
                  Catálogo
                </button>
              </div>
              <button onClick={handleLogout} className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1">
                <SignOut size={14} /> Sair
              </button>
            </div>

            <div className="overflow-y-auto flex-1 hide-scroll pr-1">
              {tab === 'add' && (
                <>
                  <div className="mb-6 bg-brand-orange/10 p-4 rounded-xl border border-brand-orange/20">
                    <h5 className="text-xs font-bold text-[#d85619] mb-2">Adicionar Nova Categoria</h5>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newCatName}
                        onChange={(e) => setNewCatName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                        placeholder="Ex: Jaquetas"
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-transparent focus:border-brand-orange focus:outline-none text-sm text-brand-blue"
                      />
                      <button
                        onClick={handleAddCategory}
                        className="bg-brand-orange text-white px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-[#e05a1b] transition-colors"
                      >
                        Criar
                      </button>
                    </div>
                  </div>

                  <h4 className="font-bold text-brand-blue mb-4">Adicionar Novo Produto</h4>
                  <form onSubmit={handleProductSubmit} className="space-y-4">
                    {[
                      { label: 'Nome do Produto', id: 'nome', type: 'text', placeholder: 'Ex: Camisa Polo Bordada' },
                      { label: 'Link da Foto (Google Drive ou URL)', id: 'foto_url', type: 'url', placeholder: 'https://...' },
                      { label: 'Texto do Botão', id: 'texto_botao', type: 'text', placeholder: 'Ex: Comprar no WhatsApp' },
                    ].map(({ label, id, type, placeholder }) => (
                      <div key={id}>
                        <label className="block text-sm font-bold text-brand-blue mb-1">{label}</label>
                        <input
                          type={type}
                          required={id !== 'descricao'}
                          value={form[id]}
                          onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
                          placeholder={placeholder}
                          className="w-full px-4 py-2 rounded-xl bg-brand-light border-2 border-transparent focus:border-brand-orange focus:outline-none text-brand-blue"
                        />
                      </div>
                    ))}

                    <div>
                      <label className="block text-sm font-bold text-brand-blue mb-1">Categoria</label>
                      <select
                        required
                        value={form.categoria}
                        onChange={(e) => setForm((f) => ({ ...f, categoria: e.target.value }))}
                        className="w-full px-4 py-2 rounded-xl bg-brand-light border-2 border-transparent focus:border-brand-orange focus:outline-none text-brand-blue"
                      >
                        <option value="" disabled>Selecione uma categoria...</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.nome}>{c.nome}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-brand-blue mb-1">Descrição</label>
                      <textarea
                        rows={2}
                        value={form.descricao}
                        onChange={(e) => setForm((f) => ({ ...f, descricao: e.target.value }))}
                        placeholder="Breve descrição do produto..."
                        className="w-full px-4 py-2 rounded-xl bg-brand-light border-2 border-transparent focus:border-brand-orange focus:outline-none text-sm text-brand-blue"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formLoading}
                      className="w-full bg-brand-orange text-white py-3 rounded-xl font-bold hover:bg-[#e05a1b] transition-colors mt-2 flex justify-center items-center gap-2 disabled:opacity-60"
                    >
                      {formLoading ? <Spinner size={18} className="animate-spin" /> : <Plus size={18} weight="bold" />}
                      Salvar Produto
                    </button>
                  </form>
                </>
              )}

              {tab === 'manage' && (
                <>
                  <h4 className="font-bold text-brand-blue mb-4">Categorias</h4>
                  <div className="space-y-2 mb-8">
                    {categories.length === 0 ? (
                      <span className="text-xs text-gray-400">Nenhuma categoria encontrada.</span>
                    ) : categories.map((cat) => (
                      <div key={cat.id} className="flex justify-between items-center bg-brand-light/50 p-3 rounded-xl border border-brand-blue/5">
                        <span className="text-sm font-bold text-brand-blue">{cat.nome}</span>
                        <button
                          onClick={() => handleDeleteCategory(cat.id)}
                          className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-lg transition-colors"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <h4 className="font-bold text-brand-blue mb-4">Produtos</h4>
                  <div className="space-y-2">
                    {products.length === 0 ? (
                      <span className="text-xs text-gray-400">Nenhum produto encontrado.</span>
                    ) : products.map((prod) => (
                      <div key={prod.id} className="flex justify-between items-center bg-brand-light/50 p-3 rounded-xl border border-brand-blue/5">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-brand-blue">{prod.nome}</span>
                          <span className="text-xs text-brand-blue/60">{prod.categoria}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="text-red-500 hover:text-red-700 bg-red-100 p-2 rounded-lg transition-colors"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
