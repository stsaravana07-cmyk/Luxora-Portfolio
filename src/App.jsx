import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ArrowDown,
  ShieldCheck,
  Layers,
  Code2,
  Cpu,
  Check,
  Copy,
  Sparkles,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import {
  LIVE_STORE_URL,
  SHOPIFY_STORE_DOMAIN,
  ARCHITECTURE_NODES,
  SHOWCASE_TABS,
  TECH_STACK,
  ROADMAP_ITEMS,
} from './data/caseStudyData';
import './App.css';

export default function App() {
  const [activeNodeId, setActiveNodeId] = useState('proxy');
  const [activeTabId, setActiveTabId] = useState('home');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll-reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === activeNodeId) ||
    ARCHITECTURE_NODES[0];
  const activeShowcase =
    SHOWCASE_TABS.find((t) => t.id === activeTabId) || SHOWCASE_TABS[0];

  const handleCopySummary = async () => {
    const summary = `LUXORA — Headless Shopify Luxury Fashion Storefront\nLive Store: ${LIVE_STORE_URL}\nShopify Store: ${SHOPIFY_STORE_DOMAIN}\nStack: React, Vite, Shopify Storefront GraphQL API, Shopify Liquid (OS 2.0), Vercel Serverless Functions (/api/shopify.js), GitHub.`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="portfolio-app">
      {/* Top Bar */}
      <header className="pf-header">
        <div className="container pf-header-inner">
          <a href="#top" className="pf-brand">
            <span className="pf-brand-name">LUXORA</span>
            <span className="pf-brand-tag">Case Study</span>
          </a>

          <nav className="pf-nav" aria-label="Portfolio sections">
            <a href="#architecture">Architecture</a>
            <a href="#showcase">Storefront UI</a>
            <a href="#stack">Tech Stack</a>
            <a href="#roadmap">Roadmap</a>
          </nav>

          <div className="pf-header-actions">
            <a
              href={LIVE_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold pf-header-cta"
            >
              Live Store <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              className="pf-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="pf-mobile-nav" aria-label="Mobile navigation">
            <a href="#architecture" onClick={() => setMobileMenuOpen(false)}>
              Architecture
            </a>
            <a href="#showcase" onClick={() => setMobileMenuOpen(false)}>
              Storefront UI
            </a>
            <a href="#stack" onClick={() => setMobileMenuOpen(false)}>
              Tech Stack
            </a>
            <a href="#roadmap" onClick={() => setMobileMenuOpen(false)}>
              Roadmap
            </a>
            <a
              href={LIVE_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-mobile-store-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Launch Live Store <ArrowUpRight size={14} />
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="pf-hero">
          <div className="pf-hero-glow" aria-hidden="true" />
          <div className="container pf-hero-grid">
            <div className="pf-hero-copy">
              <div className="pf-status-pill">
                <span className="pf-pulse-dot" aria-hidden="true" />
                <span>Live Shopify Storefront Connected</span>
              </div>

              <h1 className="pf-hero-title">
                LUXORA — <em>Headless</em> Shopify Luxury Storefront
              </h1>

              <p className="pf-hero-subtitle">
                An end-to-end luxury fashion eCommerce architecture combining a
                bespoke <strong>React + Vercel</strong> storefront, a secure
                serverless GraphQL proxy, live <strong>Shopify Storefront API</strong>{' '}
                checkout, and a custom <strong>Online Store 2.0 Liquid</strong>{' '}
                theme.
              </p>

              <div className="pf-hero-actions">
                <a
                  href={LIVE_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Launch Live LUXORA Store <ArrowUpRight size={15} />
                </a>
                <a href="#architecture" className="btn btn-outline">
                  Explore Architecture <ArrowDown size={15} />
                </a>
              </div>
            </div>

            <div className="pf-hero-preview">
              <div className="pf-browser-frame">
                <div className="pf-browser-bar">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                  <span className="pf-browser-url">ovo-luxora.vercel.app</span>
                </div>
                <div className="pf-browser-media">
                  <img
                    src="/images/hero-editorial.jpg"
                    alt="LUXORA live storefront hero campaign"
                  />
                  <div className="pf-browser-overlay">
                    <span className="eyebrow">Production Deployment</span>
                    <p>Black &amp; Champagne Gold Atelier</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Architecture Flow */}
        <section id="architecture" className="pf-section reveal">
          <div className="container">
            <div className="pf-section-head">
              <h2 className="section-title">
                How <em>Vercel</em> &amp; <em>Shopify</em> Work Together
              </h2>
              <p className="pf-section-desc">
                Click any stage in the pipeline below to inspect how data,
                security, and checkout flow from React to Shopify.
              </p>
            </div>

            <div className="arch-pipeline">
              {ARCHITECTURE_NODES.map((node, idx) => (
                <div key={node.id} className="arch-step-wrap">
                  <button
                    type="button"
                    className={`arch-node ${activeNodeId === node.id ? 'is-active' : ''}`}
                    onClick={() => setActiveNodeId(node.id)}
                  >
                    <span className="arch-step-num">{node.step}</span>
                    <h3>{node.title}</h3>
                    <span className="arch-sub">{node.subtitle}</span>
                  </button>
                  {idx < ARCHITECTURE_NODES.length - 1 && (
                    <div className="arch-connector" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>

            <div className="arch-detail-panel">
              <div className="arch-detail-copy">
                <span className="eyebrow">
                  Stage {activeNode.step} — {activeNode.subtitle}
                </span>
                <h3>{activeNode.title}</h3>
                <p>{activeNode.summary}</p>
                <ul className="arch-highlights">
                  {activeNode.highlights.map((item) => (
                    <li key={item}>
                      <Check size={14} className="gold-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="arch-code-box">
                <div className="arch-code-head">
                  <Code2 size={14} />
                  <span>{activeNode.snippetTitle}</span>
                </div>
                <pre>
                  <code>{activeNode.snippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Storefront Showcase */}
        <section id="showcase" className="pf-section pf-section-alt reveal">
          <div className="container">
            <div className="pf-section-head">
              <h2 className="section-title">
                Inside the <em>LUXORA</em> Experience
              </h2>
            </div>

            <div className="showcase-tabs" role="tablist">
              {SHOWCASE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTabId === tab.id}
                  className={`showcase-tab ${activeTabId === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="showcase-panel">
              <div className="showcase-media">
                <img
                  key={activeShowcase.image}
                  src={activeShowcase.image}
                  alt={activeShowcase.title}
                />
              </div>
              <div className="showcase-info">
                <span className="eyebrow">Live Route: {activeShowcase.route}</span>
                <h3>{activeShowcase.title}</h3>
                <p>{activeShowcase.description}</p>

                <div className="showcase-tags">
                  {activeShowcase.tags.map((t) => (
                    <span key={t} className="showcase-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={`${LIVE_STORE_URL}${activeShowcase.route}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Open Live Page <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack & Tools */}
        <section id="stack" className="pf-section reveal">
          <div className="container">
            <div className="pf-section-head">
              <h2 className="section-title">
                Tools &amp; <em>Why</em> Each Was Chosen
              </h2>
            </div>

            <div className="stack-grid">
              {TECH_STACK.map((tool) => (
                <article key={tool.name} className="stack-card">
                  <span className="eyebrow">{tool.role}</span>
                  <h3>{tool.name}</h3>
                  <p>{tool.why}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Dual Architecture: Headless + Liquid OS 2.0 */}
        <section className="pf-section pf-section-alt reveal">
          <div className="container dual-mode-grid">
            <div className="dual-mode-card">
              <div className="dual-mode-icon">
                <Cpu size={20} strokeWidth={1.5} />
              </div>
              <span className="eyebrow">Architecture A</span>
              <h3>Headless React + Vercel</h3>
              <p>
                Delivers instant SPA transitions, custom Quick View interactions,
                and serverless API protection while syncing live products &amp;
                checkout with <code>{SHOPIFY_STORE_DOMAIN}</code>.
              </p>
              <a
                href={LIVE_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="dual-link"
              >
                Visit ovo-luxora.vercel.app <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="dual-mode-card">
              <div className="dual-mode-icon">
                <Layers size={20} strokeWidth={1.5} />
              </div>
              <span className="eyebrow">Architecture B</span>
              <h3>Shopify Liquid (Online Store 2.0)</h3>
              <p>
                Built a matching native Shopify theme (<code>shopify-theme/</code>)
                with modular <code>.liquid</code> sections, product cards, JSON
                templates, and Theme Editor schema settings.
              </p>
              <span className="dual-badge">
                <ShieldCheck size={14} /> Packaged &amp; Ready for Shopify Admin
              </span>
            </div>
          </div>
        </section>

        {/* Future Roadmap */}
        <section id="roadmap" className="pf-section reveal">
          <div className="container">
            <div className="pf-section-head">
              <h2 className="section-title">
                Future <em>Enhancements</em> Roadmap
              </h2>
            </div>

            <div className="roadmap-grid">
              {ROADMAP_ITEMS.map((item) => (
                <div key={item.step} className="roadmap-card">
                  <span className="roadmap-num">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pf-cta-band reveal">
          <div className="container pf-cta-inner">
            <div>
              <span className="eyebrow">
                <Sparkles size={12} style={{ display: 'inline', marginRight: 6 }} />
                Ready for Review
              </span>
              <h2 className="section-title">
                Experience the Live <em>LUXORA</em> Storefront
              </h2>
            </div>

            <div className="pf-cta-actions">
              <a
                href={LIVE_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Open Live Store <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleCopySummary}
              >
                {copiedSummary ? <Check size={14} /> : <Copy size={14} />}
                {copiedSummary ? 'Copied Summary' : 'Copy Project Summary'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="pf-footer">
        <div className="container pf-footer-inner">
          <p>LUXORA Case Study Portfolio · Built for Shopify Web Developer Review</p>
          <p>Connected Backend: {SHOPIFY_STORE_DOMAIN}</p>
        </div>
      </footer>
    </div>
  );
}
