'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AccountCreated() {
  const router = useRouter();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <span className="nav-title">Account Created</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Success hero */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '8px', paddingBottom: '4px', gap: '14px' }}>
          <div style={{
            width: 68, height: 68, borderRadius: '50%',
            background: '#22C55E1F',
            border: '2px solid #22C55E',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <CheckIcon size={30} color="#22C55E" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '22px', fontWeight: 800, marginBottom: '6px' }}>Virtual Account Ready</div>
            <div style={{ fontSize: '13px', color: '#9999A6', lineHeight: 1.6 }}>
              A dedicated account has been provisioned<br />for this customer.
            </div>
          </div>
        </div>

        {/* DVA card */}
        <div style={{
          background: '#1D1D22',
          border: '1px solid #FFC005',
          borderRadius: '14px',
          overflow: 'hidden',
        }}>
          {/* Card header */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '10px 14px',
            borderBottom: '1px solid #333338',
          }}>
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: '#FFC005' }}>
              Nomba DVA
            </span>
            <span style={{ fontSize: '11px', color: '#9999A6' }}>Dedicated Virtual Account</span>
          </div>

          {/* Card body */}
          <div style={{ padding: '14px' }}>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '11px', color: '#9999A6', marginBottom: '3px' }}>Account Name</div>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>Daniel Scorsese</div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <div style={{ fontSize: '11px', color: '#9999A6', marginBottom: '3px' }}>Account Number</div>
              <div style={{ fontSize: '26px', fontWeight: 800, letterSpacing: '0.04em', color: '#FFC005' }}>
                0123 4567 89
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div style={{ fontSize: '11px', color: '#9999A6', marginBottom: '2px' }}>Bank</div>
                <div style={{ fontSize: '15px', fontWeight: 700 }}>Nomba MFB</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '11px', color: '#9999A6', marginBottom: '2px' }}>Ref: DVA-2024-00143</div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#22C55E' }}>KYC Tier 2</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <button style={{
            background: '#1D1D22', border: '1px solid #333338',
            borderRadius: '12px', padding: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '8px', fontSize: '14px', fontWeight: 600,
            color: '#ffffff', cursor: 'pointer',
          }}>
            <CopyIcon size={15} color="#9999A6" />
            Copy Account
          </button>
          <button
            style={{
              background: '#FFC005', border: 'none',
              borderRadius: '12px', padding: '14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '8px', fontSize: '14px', fontWeight: 700,
              color: '#000000', cursor: 'pointer',
            }}
            onClick={() => router.push('/inbound-transfer')}
          >
            <ShareIcon size={15} color="#000" />
            Share
          </button>
        </div>

        {/* Webhook block */}
        <div className="webhook-wrap">
          <div className="webhook-label">WEBHOOK PAYLOAD — account.created</div>
          <div className="webhook-code">{`{
  "event": "account.created",
  "accountRef": "DVA-2024-00143",
  "accountNumber": "0123456789",
  "accountName": "Daniel Scorsese",
  "kycTier": 2
}`}</div>
        </div>

      </div>
    </div>
  );
}

function CheckIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20,6 9,17 4,12" />
    </svg>
  );
}

function CopyIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function ShareIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" />
      <polyline points="16,6 12,2 8,6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  );
}
