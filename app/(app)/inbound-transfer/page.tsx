'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function InboundTransfer() {
  const router = useRouter();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <span className="nav-title">Incoming Transfer</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Amount hero */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '12px', gap: '12px' }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: '#FFC00526',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ArrowDown size={26} color="#FFC005" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '38px', fontWeight: 800, letterSpacing: '-0.02em' }}>₦50,000.00</div>
            <div style={{ fontSize: '13px', color: '#9999A6', marginTop: '4px' }}>received on your virtual account</div>
          </div>
        </div>

        {/* Transfer details table */}
        <div>
          <div className="sec-label sec-label-yellow">Transfer Details</div>
          <div className="ptable">
            <div className="ptable-row">
              <span className="ptable-key">Sender</span>
              <span className="ptable-val">Kola Adesanya</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Sender Bank</span>
              <span className="ptable-val">Access Bank Nigeria</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Account Credited</span>
              <span className="ptable-val">0123 4567 89 — Daniel Scorsese</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Narration</span>
              <span className="ptable-val">Rent payment Jan 2025</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Transaction ID</span>
              <span className="ptable-val">TXN-20250115-98432</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Time</span>
              <span className="ptable-val">15 Jan 2025, 7:03 PM</span>
            </div>
          </div>
        </div>

        {/* Webhook payload */}
        <div className="webhook-wrap">
          <div className="webhook-label">WEBHOOK PAYLOAD — transfer.received</div>
          <div className="webhook-code">{`{
  "event": "transfer.received",
  "accountRef": "DVA-2024-00143",
  "amount": "50000.00", "currency": "NGN",
  "sender": "Kola Adesanya",
  "txnId": "TXN-20250115-98432"
}`}</div>
        </div>

        {/* Reconciliation in progress */}
        <button
          className="flow-row flow-row-yellow"
          style={{ width: '100%', justifyContent: 'center', gap: '10px', cursor: 'pointer' }}
          onClick={() => router.push('/reconciliation')}
        >
          <SpinnerIcon size={16} color="#FFC005" />
          <span style={{ color: '#FFC005', fontWeight: 600, fontSize: '14px' }}>Reconciliation in progress...</span>
        </button>

      </div>
    </div>
  );
}

function ArrowDown({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19,12 12,19 5,12" />
    </svg>
  );
}

function SpinnerIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M21 12a9 9 0 11-6.219-8.56" />
    </svg>
  );
}
