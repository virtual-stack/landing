'use client';
import Link from 'next/link';
import { useState } from 'react';

type Tab = 'legal' | 'phone' | 'address';

export default function KycInfoUpdate() {
  const [activeTab, setActiveTab] = useState<Tab>('legal');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '32px' }}>

      {/* Nav */}
      <div className="nav-bar">
        <Link href="/edge-cases" className="nav-back">
          <ArrowLeft />
          Back
        </Link>
        <span className="nav-title">Account Closure</span>
      </div>

      <div className="px16" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Edge banner */}
        <div className="edge-banner edge-banner-blue">
          EDGE CASE — CUSTOMER INFORMATION CHANGE
        </div>

        {/* Heading */}
        <div>
          <div style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.2, marginBottom: '6px' }}>
            Update Customer Record
          </div>
          <div style={{ fontSize: '13px', color: '#9999A6', lineHeight: 1.6 }}>
            Customer changes name, phone, or address.<br />
            Account number remains unchanged.
          </div>
        </div>

        {/* Tab pills */}
        <div>
          <div className="sec-label sec-label-muted">What Changed?</div>
          <div className="tab-pills">
            <button
              className={`tab-pill${activeTab === 'legal' ? ' tab-pill-active' : ''}`}
              onClick={() => setActiveTab('legal')}
            >
              <TagIcon size={13} color={activeTab === 'legal' ? '#3C82F6' : '#9999A6'} />
              Legal Name
            </button>
            <button
              className={`tab-pill${activeTab === 'phone' ? ' tab-pill-active' : ''}`}
              onClick={() => setActiveTab('phone')}
            >
              <PhoneIcon size={13} color={activeTab === 'phone' ? '#3C82F6' : '#9999A6'} />
              Phone Number
            </button>
            <button
              className={`tab-pill${activeTab === 'address' ? ' tab-pill-active' : ''}`}
              onClick={() => setActiveTab('address')}
            >
              <BellIcon size={13} color={activeTab === 'address' ? '#3C82F6' : '#9999A6'} />
              Address
            </button>
          </div>
        </div>

        {/* Before */}
        <div>
          <div className="sec-label sec-label-muted">Before</div>
          <input
            className="field-input field-input-muted"
            readOnly
            value={activeTab === 'legal' ? 'Daniel Scorsese' : activeTab === 'phone' ? '080 3421 9900' : '12 Lagos St, Ikeja'}
          />
        </div>

        {/* After */}
        <div>
          <div className="sec-label sec-label-muted">After</div>
          <input
            className="field-input field-input-active"
            defaultValue={activeTab === 'legal' ? 'Daniel J. Scorsese' : activeTab === 'phone' ? '080 9988 7766' : '14 Abuja Crescent, Wuse'}
          />
        </div>

        {/* Update Flow */}
        <div>
          <div className="sec-label sec-label-yellow">Update Flow</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

            <div className="flow-row flow-row-green">
              <span className="ficon"><CheckIcon size={16} color="#22C55E" /></span>
              New name verified against BVN database
            </div>

            <div className="flow-row flow-row-green">
              <span className="ficon"><CheckIcon size={16} color="#22C55E" /></span>
              Customer record updated in internal ledger
            </div>

            <div className="flow-row flow-row-green">
              <span className="ficon"><CheckIcon size={16} color="#22C55E" /></span>
              Account name patched on Nomba via API
            </div>

            <div className="flow-row flow-row-yellow">
              <span className="ficon"><SquareIcon size={16} color="#FFC005" /></span>
              Audit log entry created with old + new values
            </div>

            <div className="flow-row flow-row-yellow">
              <span className="ficon"><ArrowUpRight size={16} color="#FFC005" /></span>
              Webhook fired: customer.info_updated
            </div>

          </div>
        </div>

        {/* Webhook block */}
        <div>
          <div className="webhook-wrap">
            <div className="webhook-label">WEBHOOK — customer.info_updated</div>
            <div className="webhook-code">{`{
  "event": "customer.info_updated",
  "customerId": "CUST-0098",
  "field": "accountName",
  "oldValue": "Daniel Scorsese",
  "newValue": "Daniel J. Scorsese"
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

function PhoneIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function BellIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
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

function SquareIcon({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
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
