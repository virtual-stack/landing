'use client';
import Link from 'next/link';

export default function EdgeCases() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* No back on this screen — it's a top-level screen per the screenshot */}
      <div style={{ padding: '14px 20px 6px' }}>
        <div style={{ fontSize: '22px', fontWeight: 800 }}>Edge Case Handling</div>
        <div style={{ fontSize: '13px', color: '#9999A6', marginTop: '4px' }}>
          System behaviour on non-standard events
        </div>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>

        {/* Name Change */}
        <Link href="/kyc-tier-upgrade" style={{ textDecoration: 'none', display: 'block' }}>
          <div className="edge-card edge-card-yellow">
            <div className="edge-card-header">
              <div className="edge-card-title text-white">
                <TagIcon size={18} color="#FFC005" />
                Name Change
              </div>
              <span className="handled-badge handled-yellow">HANDLED</span>
            </div>
            <ul className="edge-card-items">
              <li className="edge-card-item">Customer updates legal name via KYC portal.</li>
              <li className="edge-card-item">Account name updated on Nomba via API.</li>
              <li className="edge-card-item">Transaction history preserved under old name.</li>
              <li className="edge-card-item">Audit log records rename with timestamp.</li>
            </ul>
          </div>
        </Link>

        {/* Account Closure */}
        <Link href="/close-account" style={{ textDecoration: 'none', display: 'block' }}>
          <div className="edge-card edge-card-red">
            <div className="edge-card-header">
              <div className="edge-card-title text-white">
                <BanCircle size={18} color="#EF4444" />
                Account Closure
              </div>
              <span className="handled-badge handled-red">HANDLED</span>
            </div>
            <ul className="edge-card-items">
              <li className="edge-card-item">Account marked CLOSED in internal ledger.</li>
              <li className="edge-card-item">Future inbound transfers → misdirected handler.</li>
              <li className="edge-card-item">Customer notified of closure via webhook.</li>
              <li className="edge-card-item">Historical statements remain accessible.</li>
            </ul>
          </div>
        </Link>

        {/* KYC Tier Upgrade */}
        <Link href="/kyc-tier-upgrade" style={{ textDecoration: 'none', display: 'block' }}>
          <div className="edge-card edge-card-green">
            <div className="edge-card-header">
              <div className="edge-card-title text-white">
                <ArrowUp size={18} color="#22C55E" />
                KYC Tier Upgrade
              </div>
              <span className="handled-badge handled-green">HANDLED</span>
            </div>
            <ul className="edge-card-items">
              <li className="edge-card-item">KYC tier updated from T1 → T2 or T2 → T3.</li>
              <li className="edge-card-item">Daily limits automatically adjusted.</li>
              <li className="edge-card-item">No new account number issued.</li>
              <li className="edge-card-item">Downstream app notified via event payload.</li>
            </ul>
          </div>
        </Link>

      </div>
    </div>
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

function BanCircle({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
  );
}

function ArrowUp({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5,12 12,5 19,12" />
    </svg>
  );
}
