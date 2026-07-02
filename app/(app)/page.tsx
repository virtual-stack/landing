'use client';
import Link from 'next/link';

const SCREENS = [
  { num: 1,  path: '/account-provisioning', label: 'Create Virtual Account',  sub: 'Account Provisioning — Step 1 of 2' },
  { num: 2,  path: '/account-created',      label: 'Account Created',          sub: 'Virtual Account Ready' },
  { num: 3,  path: '/inbound-transfer',     label: 'Incoming Transfer',        sub: 'Transfer received on virtual account' },
  { num: 4,  path: '/reconciliation',       label: 'Reconciliation Engine',    sub: 'Step 2 — Match & Credit' },
  { num: 5,  path: '/customer-statement',   label: 'Account Statement',        sub: 'Customer statement + API response' },
  { num: 6,  path: '/misdirected-payment',  label: 'Payment Alert',            sub: 'Misdirected payment detected' },
  { num: 7,  path: '/edge-cases',           label: 'Edge Case Handling',       sub: 'System behaviour on non-standard events' },
  { num: 8,  path: '/kyc-tier-upgrade',     label: 'Name Change',              sub: 'KYC Tier Upgrade Request' },
  { num: 9,  path: '/kyc-info-update',      label: 'Account Closure',          sub: 'Update Customer Record' },
  { num: 10, path: '/close-account',        label: 'Close Account',            sub: 'Edge Case — Account Closure' },
];

const ACCENT: Record<number, string> = {
  1: '#FFC005', 2: '#22C55E', 3: '#FFC005',
  4: '#22C55E', 5: '#FFC005', 6: '#EF4444',
  7: '#F59E0B', 8: '#22C55E', 9: '#3C82F6', 10: '#EF4444',
};

export default function Home() {
  return (
    <div style={{ padding: '20px 16px 40px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ marginBottom: '12px' }}>
        <div style={{ fontSize: '11px', color: '#9999A6', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>
          Nomba MFB
        </div>
        <div style={{ fontSize: '24px', fontWeight: 800 }}>Screen Index</div>
        <div style={{ fontSize: '13px', color: '#9999A6', marginTop: '4px' }}>Select a screen to preview</div>
      </div>

      {SCREENS.map((s) => (
        <Link key={s.path} href={s.path} style={{ display: 'block', textDecoration: 'none' }}>
          <div style={{
            background: '#1D1D22',
            borderRadius: '12px',
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            border: '1px solid #333338',
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: '10px',
              background: `${ACCENT[s.num]}14`,
              border: `1px solid ${ACCENT[s.num]}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', fontWeight: 800, color: ACCENT[s.num], flexShrink: 0,
            }}>
              {s.num}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '2px' }}>{s.label}</div>
              <div style={{ fontSize: '12px', color: '#9999A6' }}>{s.sub}</div>
            </div>
            <div style={{ color: '#555', fontSize: '20px', flexShrink: 0 }}>›</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
