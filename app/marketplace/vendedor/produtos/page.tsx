'use client'

import Link from 'next/link'
import { useEffect, useState, type CSSProperties } from 'react'
import { supabase } from '@/lib/supabase'

type SellerProduct = {
  id: string
  nome: string
  preco: string
  categoria: string
  estoque: string
  status: string
  imagem: string
  descricao: string
  criadoEm: string
}

const PRODUCTS_KEY = 'aurora-marketplace-vendedor-produtos'

const EMPTY_FORM = {
  nome: '',
  preco: '',
  categoria: '',
  estoque: '',
  imagem: '',
  descricao: '',
}

export default function Page() {
  const [products, setProducts] = useState<SellerProduct[]>([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    carregar()
  }, [])

  async function carregar() {
    const { data } = await supabase
      .from('marketplace_produtos')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) {
      setProducts(
        data.map((p: any) => ({
          id: p.id,
          nome: p.nome,
          preco: String(p.preco),
          categoria: p.categoria,
          estoque: String(p.estoque),
          status: p.status,
          imagem: p.imagem,
          descricao: p.descricao,
          criadoEm: p.created_at,
        }))
      )
    }
  }

  async function salvar() {
    setMsg('Salvando...')

    const { error } = await supabase.from('marketplace_produtos').insert([
      {
        nome: form.nome,
        preco: Number(form.preco),
        categoria: form.categoria,
        estoque: Number(form.estoque || 0),
        imagem: form.imagem,
        descricao: form.descricao,
        status: 'disponivel',
      },
    ])

    if (error) {
      setMsg('Erro ao salvar')
    } else {
      setMsg('Salvo 🚀')
      setForm(EMPTY_FORM)
      carregar()
    }
  }

  return (
    <main style={styles.page}>
      <h1 style={styles.title}>Produtos do vendedor</h1>

      {/* FORM */}
      <div style={styles.form}>
        <input style={styles.input} placeholder="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        <input style={styles.input} placeholder="Preço" value={form.preco} onChange={(e) => setForm({ ...form, preco: e.target.value })} />
        <input style={styles.input} placeholder="Categoria" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} />
        <input style={styles.input} placeholder="Estoque" value={form.estoque} onChange={(e) => setForm({ ...form, estoque: e.target.value })} />
        <input style={styles.input} placeholder="Imagem URL" value={form.imagem} onChange={(e) => setForm({ ...form, imagem: e.target.value })} />
        <textarea style={styles.textarea} placeholder="Descrição" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />

        <button style={styles.button} onClick={salvar}>
          Salvar produto
        </button>

        <p>{msg}</p>
      </div>

      {/* GRID PREMIUM */}
      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p.id} style={styles.card}>
            {p.imagem && <img src={p.imagem} style={styles.img} />}

            <h3 style={styles.nome}>{p.nome}</h3>

            <div style={styles.preco}>R$ {p.preco}</div>

            <div style={styles.categoria}>{p.categoria}</div>

            <p style={styles.desc}>{p.descricao}</p>

            <button style={styles.buy}>Tenho interesse</button>
          </div>
        ))}
      </div>
    </main>
  )
}

const styles: Record<string, CSSProperties> = {
  page: { padding: 20, background: '#eef8ff', minHeight: '100vh' },
  title: { fontSize: 28, fontWeight: 800 },

  form: {
    display: 'grid',
    gap: 10,
    maxWidth: 400,
    marginBottom: 30,
  },

  input: { padding: 10, borderRadius: 10, border: '1px solid #ccc' },
  textarea: { padding: 10, borderRadius: 10, border: '1px solid #ccc' },

  button: {
    padding: 12,
    borderRadius: 12,
    background: '#0ea5e9',
    color: '#fff',
    border: 'none',
    fontWeight: 700,
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: 16,
  },

  card: {
    background: '#fff',
    borderRadius: 20,
    padding: 16,
    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
  },

  img: {
    width: '100%',
    borderRadius: 12,
    marginBottom: 10,
  },

  nome: { fontSize: 18, fontWeight: 700 },

  preco: {
    fontSize: 20,
    fontWeight: 800,
    color: '#0ea5e9',
    marginTop: 6,
  },

  categoria: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 4,
  },

  desc: {
    fontSize: 14,
    marginTop: 8,
    color: '#334155',
  },

  buy: {
    marginTop: 12,
    width: '100%',
    padding: 10,
    borderRadius: 10,
    background: '#22c55e',
    color: '#fff',
    border: 'none',
    fontWeight: 700,
  },
}