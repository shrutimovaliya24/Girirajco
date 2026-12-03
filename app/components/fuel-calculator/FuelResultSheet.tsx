'use client';

/**
 * Off-screen layout behind the "Download Calculated Savings" button.
 *
 * It shows the same inputs, comparison table and payback message as the
 * calculator on screen, plus the logo, date and website. It is rendered at a
 * fixed width with inline styles, so the downloaded file looks the same on a
 * phone or a desktop, and the page's navigation, buttons and chat widgets
 * never end up in the file.
 */
import type { Ref } from 'react';

export interface FuelResultSheetData {
  lang: string;
  title: string;
  date: string;
  inputs: { label: string; value: string }[];
  header: [string, string, string];
  rows: { label: string; values: [string] | [string, string] }[];
  message: { congratulations: string; text: string; highlight: string; suffix: string } | null;
  website: string;
}

/** Fixed width, so the image is the same on every device (saved at 2×: 1588 px wide). */
export const SHEET_WIDTH = 794;

const GREEN = '#5FAA3F';
const DARK_GREEN = '#2E7D32';
const GRADIENT = `linear-gradient(90deg, ${GREEN}, ${DARK_GREEN})`;
const HEADING_FONT = 'var(--font-poppins), Poppins, sans-serif';
const BODY_FONT = 'var(--font-inter), Inter, sans-serif';

/**
 * The site logo file, cropped to its artwork. logo.png is 500×500 with the
 * artwork at roughly x 49–450, y 194–305, so this shows x 40–460, y 185–315.
 */
function Logo({ width }: { width: number }) {
  const size = (width * 500) / 420;
  return (
    <div style={{ width, height: (width * 130) / 420, overflow: 'hidden', flexShrink: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a plain <img> is needed so the exporter can inline it */}
      <img
        src="/logo.png"
        alt="Giriraj - Serving Green Heat"
        width={size}
        height={size}
        style={{
          display: 'block',
          width: size,
          height: size,
          maxWidth: 'none',
          marginLeft: (-40 / 500) * size,
          marginTop: (-185 / 500) * size,
        }}
      />
    </div>
  );
}

export default function FuelResultSheet({ data, ref }: { data: FuelResultSheetData; ref?: Ref<HTMLDivElement> }) {
  const cell = { padding: '12px 16px', lineHeight: 1.45, verticalAlign: 'middle' as const, wordBreak: 'break-word' as const };
  const divider = `2px solid ${GREEN}`;

  return (
    <div
      ref={ref}
      lang={data.lang}
      style={{
        width: SHEET_WIDTH,
        boxSizing: 'border-box',
        padding: '40px 56px 32px',
        background: '#FFFFFF',
        color: '#111827',
        fontFamily: BODY_FONT,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <Logo width={220} />
        <div style={{ textAlign: 'right', minWidth: 0 }}>
          <div style={{ fontFamily: HEADING_FONT, fontSize: 22, fontWeight: 700, color: GREEN, lineHeight: 1.3 }}>{data.title}</div>
          <div style={{ fontSize: 13, color: '#4B5563', marginTop: 4 }}>{data.date}</div>
        </div>
      </div>
      <div style={{ height: 4, background: GRADIENT, borderRadius: 2, margin: '16px 0 24px' }} />

      {/* Inputs, as entered in the calculator */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 20px' }}>
        {data.inputs.map((input, i) => (
          <div key={i}>
            <div style={{ fontFamily: HEADING_FONT, fontSize: 13, fontWeight: 500, lineHeight: 1.4, marginBottom: 6 }}>{input.label}</div>
            <div
              style={{
                border: i === 0 ? `2px solid ${GREEN}` : '1px solid #D1D5DB',
                borderRadius: 8,
                padding: i === 0 ? '9px 14px' : '10px 15px',
                fontSize: 14,
                lineHeight: 1.4,
              }}
            >
              {input.value}
            </div>
          </div>
        ))}
      </div>

      {/* Comparison table, same rows and values as on screen */}
      <div style={{ marginTop: 24, border: '1px solid #E5E7EB', borderRadius: 8, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', fontSize: 14 }}>
          <colgroup>
            <col style={{ width: '45%' }} />
            <col style={{ width: '27.5%' }} />
            <col style={{ width: '27.5%' }} />
          </colgroup>
          <thead>
            <tr style={{ background: GRADIENT, color: '#FFFFFF' }}>
              <th style={{ ...cell, textAlign: 'left', fontWeight: 600, borderRight: '2px solid rgba(255,255,255,0.5)' }}>{data.header[0]}</th>
              <th style={{ ...cell, textAlign: 'center', fontWeight: 600, borderRight: '2px solid rgba(255,255,255,0.5)' }}>{data.header[1]}</th>
              <th style={{ ...cell, textAlign: 'center', fontWeight: 600 }}>{data.header[2]}</th>
            </tr>
          </thead>
          <tbody style={{ background: '#F5F5F5' }}>
            {data.rows.map((row, i) => (
              <tr key={i} style={{ borderBottom: i < data.rows.length - 1 ? '1px solid #BBF7D0' : undefined }}>
                <td style={{ ...cell, fontWeight: 500, color: '#111827', borderRight: divider }}>{row.label}</td>
                {row.values.length === 1 ? (
                  <td colSpan={2} style={{ ...cell, textAlign: 'center', color: '#374151' }}>
                    {row.values[0]}
                  </td>
                ) : (
                  <>
                    <td style={{ ...cell, textAlign: 'center', color: '#374151', borderRight: divider }}>{row.values[0]}</td>
                    <td style={{ ...cell, textAlign: 'center', color: '#374151' }}>{row.values[1]}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payback message, same text as on screen */}
      {data.message && (
        <div
          style={{
            marginTop: 20,
            borderRadius: 8,
            padding: '14px 22px',
            background: 'linear-gradient(135deg, #5FAA3F 0%, #2E7D32 100%)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 20 }}>🌿</span>
          <div style={{ fontFamily: HEADING_FONT, fontSize: 14, fontWeight: 600, color: '#FFFFFF', lineHeight: 1.5 }}>
            <span style={{ color: '#FFD700', fontWeight: 700 }}>{data.message.congratulations}</span> {data.message.text}{' '}
            <span style={{ color: '#FFD700', fontWeight: 700 }}>{data.message.highlight}</span>
            {data.message.suffix}.
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: 28, paddingTop: 12, borderTop: `2px solid ${GREEN}`, textAlign: 'center' }}>
        <span style={{ fontFamily: HEADING_FONT, fontSize: 16, fontWeight: 700, color: DARK_GREEN }}>{data.website}</span>
      </div>
    </div>
  );
}
