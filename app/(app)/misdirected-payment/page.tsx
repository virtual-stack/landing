'use client';
import Link from 'next/link';

export default function MisdirectedPayment() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <Link href="/" className="nav-back">
          <ArrowLeft />
          Back
        </Link>
        <span className="nav-title">Payment Alert</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Alert banner */}
        <div className="alert alert-red">
          <div className="alert-title alert-title-red">
            <TriangleAlert size={16} color="#EF4444" />
            Misdirected Payment Detected
          </div>
          <div className="alert-sub">Funds held — no customer match found.</div>
        </div>

        {/* Payment Details */}
        <div>
          <div className="sec-label sec-label-yellow">Payment Details</div>
          <div className="ptable">
            <div className="ptable-row">
              <span className="ptable-key">Amount</span>
              <span className="ptable-val">₦15,000.00</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Account Hit</span>
              <span className="ptable-val ptable-val-warn">0123 4567 99 (closed/unknown)</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Sender</span>
              <span className="ptable-val">Unknown Sender</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Narration</span>
              <span className="ptable-val">For Daniel</span>
            </div>
            <div className="ptable-row">
              <span className="ptable-key">Time</span>
              <span className="ptable-val">15 Jan 2025, 8:11 PM</span>
            </div>
          </div>
        </div>

        {/* Resolution Path */}
        <div>
          <div className="sec-label sec-label-yellow">Resolution Path</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

            <div className="flow-row flow-row-red">
              <span className="ficon">
                <BanCircle size={16} color="#EF4444" />
              </span>
              Account ref not found in system
            </div>

            <div className="flow-row flow-row-yellow">
              <span className="ficon">
                <Square size={16} color="#FFC005" />
              </span>
              Funds held in suspense ledger
            </div>

            <div className="flow-row flow-row-yellow">
              <span className="ficon">
                <Tag size={16} color="#FFC005" />
              </span>
              Flagged for admin review
            </div>

            <div className="flow-row flow-row-grey">
              <span className="ficon">
                <ArrowLeftRight size={16} color="#9999A6" />
              </span>
              Initiate return to sender (optional)
            </div>

          </div>
        </div>

      </div>

      {/* CTA */}
      <div style={{ padding: '20px 16px 0' }}>
        <button className="btn-big btn-red" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <ArrowLeftRight size={16} color="#fff" />
          Return Funds to Sender
        </button>
      </div>

    </div>
  );
}

/* ── Inline SVG icons ── */
function ArrowLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15,18 9,12 15,6" />
    </svg>
  );
}

function TriangleAlert({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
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

function Square({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  );
}

function Tag({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

function ArrowLeftRight({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="17,8 21,12 17,16" />
      <polyline points="7,8 3,12 7,16" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  );
}
