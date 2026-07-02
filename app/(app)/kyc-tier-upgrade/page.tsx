'use client';
import Link from 'next/link';

export default function KycTierUpgrade() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <Link href="/edge-cases" className="nav-back">
          <ArrowLeft />
          Back
        </Link>
        <span className="nav-title">Name Change</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Edge banner */}
        <div className="edge-banner edge-banner-green">
          EDGE CASE — KYC TIER CHANGE
        </div>

        {/* Heading */}
        <div>
          <div style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.2, marginBottom: '6px' }}>
            Tier Upgrade Request
          </div>
          <div style={{ fontSize: '13px', color: '#9999A6', lineHeight: 1.6 }}>
            Customer requests upgrade from Tier 1 to Tier 2.<br />
            No new account number is issued.
          </div>
        </div>

        {/* Before / After */}
        <div style={{ background: '#1D1D22', borderRadius: '12px', padding: '14px 16px', display: 'flex', gap: '0' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9999A6', marginBottom: '4px' }}>BEFORE</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#FFC005' }}>Tier 1</div>
            <div style={{ fontSize: '12px', color: '#9999A6', marginTop: '2px' }}>Daily limit: ₦200,000</div>
          </div>
          <div style={{ width: '1px', background: '#333338', margin: '0 16px' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9999A6', marginBottom: '4px' }}>AFTER</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#22C55E' }}>Tier 2</div>
            <div style={{ fontSize: '12px', color: '#9999A6', marginTop: '2px' }}>Daily limit: ₦5,000,000</div>
          </div>
        </div>

        {/* Upgrade Flow */}
        <div>
          <div className="sec-label sec-label-yellow">Upgrade Flow</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

            <div className="flow-row flow-row-blue">
              <span className="ficon"><TagIcon size={16} color="#3C82F6" /></span>
              Customer submits additional KYC documents
            </div>

            <div className="flow-row flow-row-blue">
              <span className="ficon"><CircleDot size={16} color="#3C82F6" /></span>
              Identity verification re-run (BVN + NIN match)
            </div>

            <div className="flow-row flow-row-green">
              <span className="ficon"><CheckIcon size={16} color="#22C55E" /></span>
              Tier updated in internal customer record
            </div>

            <div className="flow-row flow-row-green">
              <span className="ficon"><CheckIcon size={16} color="#22C55E" /></span>
              Nomba account limits adjusted via API
            </div>

            <div className="flow-row flow-row-yellow">
              <span className="ficon"><ArrowUpRight size={16} color="#FFC005" /></span>
              Webhook fired: kyc.tier_upgraded
            </div>

          </div>
        </div>

        {/* Webhook block */}
        <div>
          <div className="webhook-wrap">
            <div className="webhook-label">WEBHOOK — kyc.tier_upgraded</div>
            <div className="webhook-code">{`{
  "event": "kyc.tier_upgraded",
  "customerId": "CUST-0098",
  "previousTier": 1, "newTier": 2,
  "newDailyLimit": "5000000.00",
  "timestamp": "2025-01-15T19:03:02Z"
}`}</div>
          </div>
        </div>

      </div>
    </div>
  );
}

function ArrowLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15,18 9,12 15,6" />
    </svg>
  );
}

function TagIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

function CircleDot({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="1" fill={color} stroke="none" />
    </svg>
  );
}

function CheckIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="20,6 9,17 4,12" />
    </svg>
  );
}

function ArrowUpRight({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7,7 17,7 17,17" />
    </svg>
  );
}
