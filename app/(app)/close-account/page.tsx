'use client';
import Link from 'next/link';

const CHECKLIST = [
  { label: 'Zero balance confirmed',          done: true },
  { label: 'No pending inbound transfers',     done: true },
  { label: 'Customer notified via email/SMS',  done: true },
  { label: 'Downstream app informed',          done: false },
];

const CONSEQUENCES = [
  {
    label: 'Account status → CLOSED in ledger',
    color: 'red' as const,
    icon: <BanCircle size={16} color="#EF4444" />,
  },
  {
    label: 'Future inbound → misdirected payment handler',
    color: 'yellow' as const,
    icon: <SquareIcon size={16} color="#FFC005" />,
  },
  {
    label: 'Statements frozen — read-only access retained',
    color: 'blue' as const,
    icon: <CircleDot size={16} color="#3C82F6" />,
  },
  {
    label: 'Webhook fired: account.closed',
    color: 'yellow' as const,
    icon: <ArrowUpRight size={16} color="#FFC005" />,
  },
];

const borderMap = {
  red:    'flow-row-red',
  yellow: 'flow-row-yellow',
  blue:   'flow-row-blue',
};

export default function CloseAccount() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <Link href="/edge-cases" className="nav-back">
          <ArrowLeft />
          Back
        </Link>
        <span className="nav-title">Close Account</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Edge banner */}
        <div className="edge-banner edge-banner-blue" style={{ background: '#EF44441A', borderColor: '#EF44441F', color: '#EF4444' }}>
          EDGE CASE — ACCOUNT CLOSURE
        </div>

        {/* Warning alert */}
        <div className="alert alert-red">
          <div className="alert-title alert-title-red">
            <TriangleAlert size={16} color="#EF4444" />
            This action is irreversible.
          </div>
          <div className="alert-sub">Inbound payments after closure will be flagged.</div>
        </div>

        {/* Account to close */}
        <div>
          <div className="sec-label sec-label-muted">Account to Close</div>
          <div className="acc-card">
            <div className="acc-name">Daniel Scorsese</div>
            <div className="acc-row">
              <div className="acc-meta">
                0123 4567 89
                <span style={{ display: 'inline-block', width: 3, height: 3, borderRadius: '50%', background: '#9999A6', margin: '0 6px', verticalAlign: 'middle' }} />
                Nomba MFB
              </div>
              <span className="acc-status">Active</span>
            </div>
            <div className="acc-ref">Ref: DVA-2024-00143</div>
          </div>
        </div>

        {/* Closure checklist */}
        <div>
          <div className="sec-label sec-label-yellow">Closure Checklist</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {CHECKLIST.map((item) => (
              <div
                key={item.label}
                className={`check-row ${item.done ? 'check-row-done' : 'check-row-undone'}`}
              >
                <span className="ficon">
                  {item.done
                    ? <CheckIcon size={16} color="#22C55E" />
                    : <CircleIcon size={16} color="#9999A6" />
                  }
                </span>
                {item.label}
              </div>
            ))}
          </div>
        </div>

        {/* What happens on close */}
        <div>
          <div className="sec-label sec-label-yellow">What Happens on Close</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {CONSEQUENCES.map((c) => (
              <div key={c.label} className={`flow-row ${borderMap[c.color]}`}>
                <span className="ficon">{c.icon}</span>
                {c.label}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* CTA */}
      <div style={{ padding: '20px 16px 0' }}>
        <button className="btn-big btn-red">
          Confirm Account Closure
        </button>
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

function SquareIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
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

function ArrowUpRight({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7,7 17,7 17,17" />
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

function CircleIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}
