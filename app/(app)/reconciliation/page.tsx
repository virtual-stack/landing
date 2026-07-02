'use client';
import { useRouter } from 'next/navigation';

const STEPS = [
  'Webhook received from Nomba',
  'accountRef matched: DVA-2024-00143',
  'Customer identified: Daniel Scorsese',
  'Transaction logged to ledger',
  'Downstream app notified',
];

export default function Reconciliation() {
  const router = useRouter();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <span className="nav-title">Reconciliation Engine</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Step label */}
        <div className="sec-label sec-label-green" style={{ paddingBottom: 0, marginBottom: '4px' }}>
          Step 2 — Match &amp; Credit
        </div>

        {/* Flow steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {STEPS.map((step) => (
            <div key={step} className="flow-row flow-row-green">
              <span className="ficon"><CheckIcon size={16} color="#22C55E" /></span>
              {step}
            </div>
          ))}
        </div>

        {/* Matched customer record */}
        <div>
          <div className="sec-label sec-label-yellow">Matched Customer Record</div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '3px' }}>Daniel Scorsese</div>
              <div style={{ fontSize: '12px', color: '#9999A6', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>ID: CUST-0098</span>
                <span style={{ width: 3, height: 3, borderRadius: '50%', background: '#9999A6', display: 'inline-block' }} />
                <span>KYC Tier 2</span>
              </div>
            </div>

            <div style={{ height: '1px', background: '#333338' }} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '11px', color: '#9999A6', marginBottom: '3px' }}>Balance before</div>
                <div style={{ fontSize: '18px', fontWeight: 700 }}>₦120,000.00</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: '#9999A6', marginBottom: '3px' }}>Balance after</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#22C55E' }}>₦170,000.00</div>
              </div>
            </div>
          </div>
        </div>

        {/* Success completion row */}
        <button
          className="flow-row flow-row-green"
          style={{ width: '100%', justifyContent: 'center', gap: '10px', cursor: 'pointer' }}
          onClick={() => router.push('/customer-statement')}
        >
          <CheckIcon size={16} color="#22C55E" />
          <span style={{ color: '#22C55E', fontWeight: 700, fontSize: '14px' }}>
            Reconciliation complete — 0.4s
          </span>
        </button>

      </div>
    </div>
  );
}

function CheckIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="20,6 9,17 4,12" />
    </svg>
  );
}
