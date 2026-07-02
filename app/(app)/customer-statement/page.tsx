'use client';
import Link from 'next/link';

const TRANSACTIONS = [
  { date: '15 Jan', title: 'Transfer from Kola Adesanya',   ref: 'TXN-20250115-98432', amount: '+₦50,000' },
  { date: '12 Jan', title: 'Transfer from Amara Obi',       ref: 'TXN-20250112-77210', amount: '+₦30,000' },
  { date: '10 Jan', title: 'Transfer from Biola Foods Ltd', ref: 'TXN-20250110-55403', amount: '+₦20,000' },
  { date: '08 Jan', title: 'Transfer from Emmanuel Nwosu',  ref: 'TXN-20250108-43221', amount: '+₦70,000' },
];

export default function CustomerStatement() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <span className="nav-title">Account Statement</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Account card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ fontSize: '18px', fontWeight: 800 }}>Daniel Scorsese</div>
          <div style={{ fontSize: '12px', color: '#9999A6', display: 'flex', alignItems: 'center', gap: '0' }}>
            <span>0123 4567 89</span>
            <span style={{ display: 'inline-block', width: 3, height: 3, borderRadius: '50%', background: '#9999A6', margin: '0 6px', verticalAlign: 'middle' }} />
            <span>Nomba MFB</span>
            <span style={{ display: 'inline-block', width: 3, height: 3, borderRadius: '50%', background: '#9999A6', margin: '0 6px', verticalAlign: 'middle' }} />
            <span>KYC T2</span>
          </div>
          <div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: '#FFC005', letterSpacing: '-0.01em', marginTop: '4px' }}>
              ₦170,000.00
            </div>
            <div style={{ fontSize: '12px', color: '#9999A6', marginTop: '2px' }}>Current balance</div>
          </div>
        </div>

        {/* Filter row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button style={{
            background: '#1D1D22', border: '1px solid #333338', borderRadius: '8px',
            padding: '8px 12px', fontSize: '13px', fontWeight: 600,
            color: '#ffffff', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer',
          }}>
            Last 30 days
            <ChevronDown size={13} color="#9999A6" />
          </button>
          <button style={{
            background: 'none', border: 'none', fontSize: '13px',
            fontWeight: 600, color: '#FFC005', display: 'flex',
            alignItems: 'center', gap: '5px', cursor: 'pointer',
          }}>
            Export CSV
            <ArrowDown size={13} color="#FFC005" />
          </button>
        </div>

        {/* Transactions */}
        <div>
          <div className="sec-label sec-label-muted">Recent Transactions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {TRANSACTIONS.map((t) => (
              <div
                key={t.ref}
                style={{
                  background: '#1D1D22',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '12px', color: '#9999A6', marginBottom: '2px' }}>{t.date}</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '2px' }}>{t.title}</div>
                  <div style={{ fontSize: '11px', color: '#9999A6', fontFamily: 'monospace' }}>{t.ref}</div>
                </div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: '#22C55E', flexShrink: 0, marginTop: '14px' }}>
                  {t.amount}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* API block */}
        <div className="webhook-wrap">
          <div className="webhook-label" style={{ color: '#FFC005' }}>
            API  GET /v1/accounts/{'{ref}'}/statement
          </div>
          <div className="webhook-code">{`{
  "customerId": "CUST-0098",
  "from": "2025-01-01", "to": "2025-01-31",
  "totalCredits": "170000.00", "txCount": 4
}`}</div>
        </div>

      </div>

      {/* Back link — bottom of screen */}
      <div style={{ padding: '16px 16px 0' }}>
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

function ChevronDown({ size = 13, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="6,9 12,15 18,9" />
    </svg>
  );
}

function ArrowDown({ size = 13, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19,12 12,19 5,12" />
    </svg>
  );
}
