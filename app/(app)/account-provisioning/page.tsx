'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AccountProvisioning() {
  const router = useRouter();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <span className="nav-title">Create Virtual Account</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Step badge */}
        <div style={{
          background: '#FFC00526',
          border: '1px solid #FFC005',
          borderRadius: '8px',
          padding: '7px 12px',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase' as const,
          color: '#FFC005',
          display: 'inline-block',
          alignSelf: 'flex-start',
        }}>
          Step 1 of 2 — Provisioning
        </div>

        {/* Heading */}
        <div>
          <div style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.2, marginBottom: '6px' }}>
            Customer Identity
          </div>
          <div style={{ fontSize: '13px', color: '#9999A6', lineHeight: 1.6 }}>
            Fill in customer details to generate a<br />
            dedicated NUBAN-linked account.
          </div>
        </div>

        {/* Form fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

          <div className="field-wrap">
            <div className="field-label">Full Name</div>
            <input className="field-input" type="text" defaultValue="Daniel Scorsese" />
          </div>

          <div className="field-wrap">
            <div className="field-label">Account Reference</div>
            <input className="field-input" type="text" defaultValue="DVA-2024-00143" />
          </div>

          <div className="field-wrap">
            <div className="field-label">BVN</div>
            <input className="field-input" type="text" defaultValue="12345678901" />
          </div>

          <div className="field-wrap">
            <div className="field-label">Phone Number</div>
            <input className="field-input" type="text" defaultValue="+234 812 345 6789" />
          </div>

        </div>

        {/* KYC tier row */}
        <div className="flow-row flow-row-green">
          <span className="ficon"><CheckIcon size={16} color="#22C55E" /></span>
          KYC Tier 2 — Account limits: ₦5M/day
        </div>

        {/* CTA */}
        <button
          className="btn-big btn-yellow"
          onClick={() => router.push('/account-created')}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          Generate Virtual Account
          <ArrowRight size={16} color="#000" />
        </button>

        {/* Footer note */}
        <div style={{ fontSize: '12px', color: '#9999A6', textAlign: 'center' }}>
          A webhook event will fire on account creation.
        </div>

      </div>

      {/* Back link — bottom of screen like screenshot */}
      <div style={{ padding: '20px 16px 0' }}>
        <Link href="/" className="nav-back" style={{ fontSize: '14px', color: '#FFC005', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <ArrowLeftSvg />
          Back
        </Link>
      </div>

    </div>
  );
}

function ArrowLeftSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15,18 9,12 15,6" />
    </svg>
  );
}

function ArrowRight({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12,5 19,12 12,19" />
    </svg>
  );
}

function CheckIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="20,6 9,17 4,12" />
    </svg>
  );
}
