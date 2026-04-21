'use client'

import Link from 'next/link'
import type { CSSProperties } from 'react'

export default function MarketplacePage() {
  return (
    <main style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.heroBadge}>Aurora Marketplace • Venda online com estrutura simples, leve e escalável</div>

        <h1 style={styles.heroTitle}>
          Marketplace Aurora Shop
        </h1>

        <p style={styles.heroText}>
          Uma vitrine comercial clara, elegante e preparada para crescer. Aqui o vendedor publica,
          o comprador encontra oportunidades reais e a Aurora monetiza apenas quando a venda acontece.
        </p>

        <div style={styles.heroActions}>
          <Link href="/marketplace/vendedor/cadastro" style={styles.primaryButton}>
            Quero vender
          </Link>

          <Link href="/marketplace/comprador" style={styles.secondaryButton}>
            Quero comprar
          </Link>
        </div>

        <div style={styles.notice}>
          Sistema em constante atualização e podem ocorrer instabilidades momentâneas durante melhorias.
        </div>
      </section>

      <section style={styles.metricsGrid}>
        <article style={styles.metricCard}>
          <span style={styles.metricLabel}>Modelo</span>
          <strong style={styles.metricValue}>5% por venda</strong>
          <span style={styles.metricHelp}>Sem mensalidade e sem plano obrigatório.</span>
        </article>

        <article style={styles.metricCard}>
          <span style={styles.metricLabel}>Entrada</span>
          <strong style={styles.metricValue}>Gratuita</strong>
          <span style={styles.metricHelp}>O vendedor entra sem custo fixo para começar.</span>
        </article>

        <article style={styles.metricCard}>
          <span style={styles.metricLabel}>Operação</span>
          <strong style={styles.metricValue}>Leve</strong>
          <span style={styles.metricHelp}>Fluxo enxuto para publicar, negociar e evoluir.</span>
        </article>

        <article style={styles.metricCard}>
          <span style={styles.metricLabel}>Escala</span>
          <strong style={styles.metricValue}>Pronta</strong>
          <span style={styles.metricHelp}>Base preparada para categorias, lojas e histórico.</span>
        </article>
      </section>

      <section style={styles.contentGrid}>
        <article style={styles.mainCard}>
          <div style={styles.sectionHeader}>
            <p style={styles.sectionKicker}>💰 Modelo de monetização</p>
            <h2 style={styles.sectionTitle}>A Aurora só ganha quando você ganha</h2>
            <p style={styles.sectionText}>
              O Marketplace foi pensado para entrada comercial fácil e expansão segura. Nada de custo
              fixo para travar o vendedor no início.
            </p>
          </div>

          <div style={styles.listBox}>
            <div style={styles.listItem}>
              <strong>Sem mensalidade</strong>
              <span>Entrada livre para publicar e começar a vender.</span>
            </div>

            <div style={styles.listItem}>
              <strong>Sem plano obrigatório</strong>
              <span>Modelo mais leve e mais justo para operação inicial.</span>
            </div>

            <div style={styles.listItem}>
              <strong>Comissão de 5% apenas quando vender</strong>
              <span>A Aurora participa do resultado, não pesa antes da venda.</span>
            </div>
          </div>
        </article>

        <article style={styles.sideCard}>
          <div style={styles.sectionHeader}>
            <p style={styles.sectionKicker}>🚀 Vantagens</p>
            <h2 style={styles.sectionTitle}>Estrutura comercial clara</h2>
          </div>

          <ul style={styles.bulletList}>
            <li>Entrada gratuita para vendedores</li>
            <li>Página própria com link para divulgação</li>
            <li>Controle total do vendedor sobre operação</li>
            <li>Entrega por conta do vendedor</li>
            <li>Modelo leve sem custo fixo</li>
          </ul>
        </article>
      </section>

      <section style={styles.dualGrid}>
        <article style={styles.flowCard}>
          <p style={styles.sectionKicker}>📦 Para vendedores</p>
          <h2 style={styles.sectionTitle}>Cadastre sua loja e publique seus produtos</h2>
          <p style={styles.sectionText}>
            O vendedor entra por uma área própria, passa pela camada de validação e segue para produtos,
            vitrine e operação real sem confundir com a jornada do comprador.
          </p>

          <div style={styles.buttonRow}>
            <Link href="/marketplace/vendedor/cadastro" style={styles.primaryButton}>
              Quero vender
            </Link>
            <Link href="/marketplace/vendedor" style={styles.secondaryButton}>
              Área do vendedor
            </Link>
          </div>
        </article>

        <article style={styles.flowCard}>
          <p style={styles.sectionKicker}>🛒 Para compradores</p>
          <h2 style={styles.sectionTitle}>Explore produtos e avance para o fechamento</h2>
          <p style={styles.sectionText}>
            O comprador entra por uma área própria, acessa vitrines, registra interesse, prepara entrega
            e acompanha a evolução do fluxo comercial com clareza.
          </p>

          <div style={styles.buttonRow}>
            <Link href="/marketplace/comprador" style={styles.primaryButton}>
              Quero comprar
            </Link>
            <Link href="/marketplace/vendedor/vitrine" style={styles.secondaryButton}>
              Ver vitrine
            </Link>
          </div>
        </article>
      </section>

      <section style={styles.navigationCard}>
        <div style={styles.sectionHeader}>
          <p style={styles.sectionKicker}>🔗 Navegação</p>
          <h2 style={styles.sectionTitle}>Acessos principais do Marketplace</h2>
          <p style={styles.sectionText}>
            Entrada rápida para os pontos principais do fluxo sem perder organização.
          </p>
        </div>

        <div style={styles.navGrid}>
          <Link href="/marketplace/vendedor" style={styles.navItem}>
            <strong>Área do vendedor</strong>
            <span>Porta comercial do lojista com entrada organizada.</span>
          </Link>

          <Link href="/marketplace/vendedor/vitrine" style={styles.navItem}>
            <strong>Ver vitrine</strong>
            <span>Acompanhar a camada pública e operacional da loja.</span>
          </Link>

          <Link href="/marketplace/comprador" style={styles.navItem}>
            <strong>Área do comprador</strong>
            <span>Entrada do comprador com entrega, interesse e histórico.</span>
          </Link>

          <Link href="/marketplace/pedido" style={styles.navItem}>
            <strong>Pedido local</strong>
            <span>Fechamento inicial sem quebrar o fluxo validado.</span>
          </Link>
        </div>
      </section>
    </main>
  )
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #eef8ff 0%, #ffffff 100%)',
    padding: '24px 16px 56px',
    color: '#0f172a',
  },
  hero: {
    maxWidth: 1200,
    margin: '0 auto 20px auto',
    background: 'rgba(255,255,255,0.94)',
    border: '1px solid rgba(8, 145, 178, 0.14)',
    borderRadius: 28,
    padding: 28,
    boxShadow: '0 18px 60px rgba(15, 23, 42, 0.08)',
  },
  heroBadge: {
    display: 'inline-flex',
    padding: '8px 12px',
    borderRadius: 999,
    background: '#ecfeff',
    color: '#155e75',
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  heroTitle: {
    margin: '14px 0 12px',
    fontSize: 'clamp(34px, 6vw, 64px)',
    lineHeight: 1.02,
    fontWeight: 900,
    color: '#082f49',
  },
  heroText: {
    margin: 0,
    maxWidth: 860,
    fontSize: 18,
    lineHeight: 1.75,
    color: '#334155',
  },
  heroActions: {
    marginTop: 24,
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
  },
  notice: {
    marginTop: 18,
    borderRadius: 18,
    padding: '14px 16px',
    background: 'linear-gradient(135deg, #ecfeff 0%, #eff6ff 100%)',
    border: '1px solid rgba(34, 211, 238, 0.2)',
    color: '#155e75',
    fontSize: 14,
    fontWeight: 700,
  },
  metricsGrid: {
    maxWidth: 1200,
    margin: '0 auto 18px auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 16,
  },
  metricCard: {
    background: '#ffffff',
    borderRadius: 24,
    padding: 20,
    border: '1px solid rgba(8, 145, 178, 0.12)',
    boxShadow: '0 14px 40px rgba(15, 23, 42, 0.06)',
  },
  metricLabel: {
    display: 'block',
    fontSize: 13,
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: '#0891b2',
  },
  metricValue: {
    display: 'block',
    marginTop: 10,
    fontSize: 30,
    lineHeight: 1.1,
    color: '#082f49',
  },
  metricHelp: {
    display: 'block',
    marginTop: 10,
    fontSize: 14,
    color: '#475569',
    lineHeight: 1.6,
  },
  contentGrid: {
    maxWidth: 1200,
    margin: '0 auto 18px auto',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 2fr) minmax(320px, 1fr)',
    gap: 16,
  },
  mainCard: {
    background: '#ffffff',
    borderRadius: 24,
    padding: 22,
    border: '1px solid rgba(8, 145, 178, 0.12)',
    boxShadow: '0 16px 44px rgba(15, 23, 42, 0.06)',
  },
  sideCard: {
    background: '#ffffff',
    borderRadius: 24,
    padding: 22,
    border: '1px solid rgba(8, 145, 178, 0.12)',
    boxShadow: '0 16px 44px rgba(15, 23, 42, 0.06)',
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionKicker: {
    margin: 0,
    fontSize: 13,
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: 1.1,
    color: '#0891b2',
  },
  sectionTitle: {
    margin: '6px 0 10px',
    fontSize: 28,
    lineHeight: 1.15,
    color: '#082f49',
  },
  sectionText: {
    margin: 0,
    fontSize: 15,
    lineHeight: 1.7,
    color: '#475569',
  },
  listBox: {
    display: 'grid',
    gap: 12,
  },
  listItem: {
    display: 'grid',
    gap: 6,
    borderRadius: 18,
    padding: 16,
    background: '#f8fafc',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    lineHeight: 1.6,
  },
  bulletList: {
    margin: 0,
    paddingLeft: 18,
    display: 'grid',
    gap: 10,
    color: '#334155',
    lineHeight: 1.7,
  },
  dualGrid: {
    maxWidth: 1200,
    margin: '0 auto 18px auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: 16,
  },
  flowCard: {
    background: '#ffffff',
    borderRadius: 24,
    padding: 22,
    border: '1px solid rgba(8, 145, 178, 0.12)',
    boxShadow: '0 16px 44px rgba(15, 23, 42, 0.06)',
  },
  buttonRow: {
    marginTop: 18,
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
  },
  primaryButton: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 46,
    padding: '0 18px',
    borderRadius: 14,
    textDecoration: 'none',
    fontWeight: 800,
    background: 'linear-gradient(135deg, #22d3ee 0%, #0ea5e9 100%)',
    color: '#ffffff',
    boxShadow: '0 14px 28px rgba(14, 165, 233, 0.25)',
  },
  secondaryButton: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 46,
    padding: '0 18px',
    borderRadius: 14,
    textDecoration: 'none',
    fontWeight: 800,
    background: '#ffffff',
    color: '#0f172a',
    border: '1px solid rgba(148, 163, 184, 0.35)',
  },
  navigationCard: {
    maxWidth: 1200,
    margin: '0 auto',
    background: '#ffffff',
    borderRadius: 24,
    padding: 22,
    border: '1px solid rgba(8, 145, 178, 0.12)',
    boxShadow: '0 16px 44px rgba(15, 23, 42, 0.06)',
  },
  navGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: 14,
  },
  navItem: {
    display: 'grid',
    gap: 8,
    textDecoration: 'none',
    background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
    borderRadius: 18,
    padding: 18,
    border: '1px solid rgba(148, 163, 184, 0.15)',
    color: '#0f172a',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
  },
}