'use client';

import { ArrowRight, Code, Shield, Zap, Globe, Building2, ChevronRight, ExternalLink } from 'lucide-react';
import '../../globals.css';

const features = [
  {
    icon: Building2,
    title: 'Virtual Accounts',
    description: 'Generate dedicated account numbers for each customer. Instant provisioning with real-time webhooks.',
  },
  {
    icon: Shield,
    title: 'Built-in Compliance',
    description: 'KYC verification, tier management, renames and closure changes. All of which helps regulatory reporting.',
  },
  {
    icon: Zap,
    title: 'Instant Settlements',
    description: 'Real-time balance updates and instant fund availability. You also get reconciliation accuracy, and identity/naming model quality.',
  },
  {
    icon: Globe,
    title: 'Global reporting',
    description: 'Customer-level statement and reporting. Handling of misdirected payments, and clean developer API for downstream integration.',
  },
];

const apis = [
  { name: 'Health', url: "https://backend-production-b387.up.railway.app/api/v1/virtualstack-nomba-docs/#/System/getHealth", endpoint: 'GET /api/v1/health', description: 'Check the health of the API' },
  { name: 'Create Customer Virtual Account', url: "https://backend-production-b387.up.railway.app/api/v1/virtualstack-nomba-docs/#/Customers/createCustomer", endpoint: 'POST /api/v1/customers', description: 'Create customer virtual account' },
  { name: 'Get a Customer Virtual Account', url: "https://backend-production-b387.up.railway.app/api/v1/virtualstack-nomba-docs/#/Customers/getCustomerById", endpoint: 'GET /api/v1/customers/{id}', description: 'Retrieve a customer virtual account' },
  { name: 'Get Customer Transactions', url: "https://backend-production-b387.up.railway.app/api/v1/virtualstack-nomba-docs/#/Customers/getCustomerTransactions", endpoint: 'GET /api/v1/customer/{id}/transactions', description: 'Receive real-time event notifications' },
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="landing-header-inner">
          <div className="landing-logo-group">
            <div className="landing-logo">
              <span>V</span>
            </div>
            <span className="landing-brand">VirtualStack</span>
          </div>
          <nav className="landing-nav">
            <a href="#features" className="landing-nav-link">Features</a>
            <a href="#docs" className="landing-nav-link">Docs</a>
            <a href="/account-provisioning" className="landing-nav-cta">Launch Demo</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="landing-hero">
        <div className="landing-hero-glow" />
        <div className="landing-hero-content">
          <div className="landing-hero-badge">
            <span className="landing-hero-badge-dot" />
            <span>Banking-grade infrastructure</span>
          </div>
          <h1 className="landing-hero-title">
            Virtual Banking Accounts
            <span className="landing-hero-title-gradient">as a Service</span>
          </h1>
          <p className="landing-hero-subtitle">
            Virtual accounts, payments, KYC, and compliance — all through one unified API.
            Launch your fintech product in days, not months.
          </p>
          <div className="landing-hero-ctas">
            <a href="/" className="landing-btn-primary">
              View Live Demo
              <ArrowRight size={16} />
            </a>
            <a href="https://backend-production-b387.up.railway.app/api/v1/virtualstack-nomba-docs/" className="landing-btn-secondary">Read the Docs</a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="landing-section">
        <div className="landing-container">
          <div className="landing-section-header">
            <h2 className="landing-section-title">Everything you need to build</h2>
            <p className="landing-section-subtitle">A complete dedicated virtual account stack that scales with you, from MVP to millions of users.</p>
          </div>
          <div className="landing-features-grid">
            {features.map((feature) => (
              <div key={feature.title} className="landing-feature-card">
                <div className="landing-feature-icon">
                  <feature.icon size={24} />
                </div>
                <h3 className="landing-feature-title">{feature.title}</h3>
                <p className="landing-feature-desc">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Preview */}
      <section id="docs" className="landing-section">
        <div className="landing-container">
          <div className="landing-section-header">
            <div className="landing-api-badge">
              <Code size={16} />
              <span>Developer First</span>
            </div>
            <h2 className="landing-section-title">Simple, powerful APIs</h2>
            <p className="landing-section-subtitle">RESTful endpoints that do exactly what you expect. Clear responses, exhaustive documentation.</p>
          </div>
          <div className="landing-api-list">
            {apis.map((api) => (
              <a key={api.endpoint} href={api.url} className="landing-api-card" target="_blank" rel="noopener noreferrer">
                <div className="landing-api-content">
                  <div className="landing-api-method">
                    <span>{api.endpoint.split(' ')[0]}</span>
                  </div>
                  <div>
                    <div className="landing-api-endpoint">{api.endpoint}</div>
                    <div className="landing-api-desc">{api.description}</div>
                  </div>
                </div>
                <ChevronRight size={20} className="landing-api-chevron" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="landing-section">
        <div className="landing-container landing-cta-container">
          <div className="landing-cta-card">
            <div className="landing-cta-glow" />
            <div className="landing-cta-content">
              <h2 className="landing-section-title">Ready to build?</h2>
              <p className="landing-cta-text">Explore the interactive demo to see how Nomba handles every step of the banking flow.</p>
              <a href="/account-provisioning" className="landing-btn-primary">
                Launch Interactive Demo
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <div className="landing-logo-group">
            <div className="landing-logo-small">
              <span>V</span>
            </div>
            <span className="landing-footer-brand">VirtualStack</span>
          </div>
          <div className="landing-footer-links">
            <a href="#features">Features</a>
            <a href="https://backend-production-b387.up.railway.app/api/v1/virtualstack-nomba-docs/">Docs</a>
            <a href="/account-provisioning">Demo</a>
          </div>
          <div className="landing-footer-tagline">Virtual Banking Accounts as a Service</div>
        </div>
      </footer>
    </div>
  );
}
