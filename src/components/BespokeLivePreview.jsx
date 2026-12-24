'use client';
import React from 'react';

function getMetalPalette(metalId) {
  if (metalId.includes('rose')) {
    return { light: '#fbd4c5', mid: '#df9a81', dark: '#94503a' };
  }
  if (metalId.includes('white') || metalId.includes('platinum')) {
    return { light: '#ffffff', mid: '#d8dee6', dark: '#7c8591' };
  }
  // Yellow gold (9ct / 14ct / 18ct)
  if (metalId.startsWith('18ct')) {
    return { light: '#fff0a6', mid: '#ecc14a', dark: '#8d620c' };
  }
  if (metalId.startsWith('14ct')) {
    return { light: '#f8e296', mid: '#e5bc5b', dark: '#946a18' };
  }
  return { light: '#f4df9a', mid: '#cfa75e', dark: '#8c6922' };
}

function getStoneScale(caratId) {
  if (caratId.startsWith('0.50')) return 0.78;
  if (caratId.startsWith('1.00')) return 0.94;
  if (caratId.startsWith('1.50')) return 1.08;
  if (caratId.startsWith('2.00')) return 1.22;
  if (caratId.startsWith('3.00')) return 1.36;
  return 1.0;
}

function getBandThickness(caratId) {
  if (caratId === '2mm') return 14;
  if (caratId === '3mm') return 19;
  if (caratId === '4mm') return 24;
  if (caratId === '5mm') return 29;
  if (caratId === '6mm') return 34;
  return 20;
}

function DiamondShape({ cx, cy, cutId, scale = 1, stoneTypeId = 'lab-diamond', isBezel = false, metalStroke = '#cfa75e' }) {
  const s = scale;
  const fillId = stoneTypeId === 'moissanite' ? 'url(#moissaniteGrad)' : 'url(#diamondGrad)';

  const renderCut = () => {
    switch (cutId) {
      case 'oval':
        return (
          <g>
            <ellipse cx={cx} cy={cy} rx={22 * s} ry={30 * s} fill={fillId} stroke="#c8d2de" strokeWidth={1.2} />
            <ellipse cx={cx} cy={cy} rx={12 * s} ry={18 * s} fill="none" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={0.8} />
            <line x1={cx - 21 * s} y1={cy} x2={cx + 21 * s} y2={cy} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={0.7} />
            <line x1={cx} y1={cy - 29 * s} x2={cx} y2={cy + 29 * s} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={0.7} />
          </g>
        );
      case 'marquise':
        return (
          <g>
            <path
              d={`M ${cx} ${cy - 36 * s} Q ${cx + 24 * s} ${cy} ${cx} ${cy + 36 * s} Q ${cx - 24 * s} ${cy} ${cx} ${cy - 36 * s} Z`}
              fill={fillId}
              stroke="#c8d2de"
              strokeWidth={1.2}
            />
            <path
              d={`M ${cx} ${cy - 22 * s} Q ${cx + 12 * s} ${cy} ${cx} ${cy + 22 * s} Q ${cx - 12 * s} ${cy} ${cx} ${cy - 22 * s} Z`}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={0.75}
              strokeWidth={0.8}
            />
            <line x1={cx} y1={cy - 35 * s} x2={cx} y2={cy + 35 * s} stroke="#ffffff" strokeOpacity={0.55} strokeWidth={0.7} />
          </g>
        );
      case 'emerald':
        return (
          <g>
            <polygon
              points={`${cx - 15 * s},${cy - 28 * s} ${cx + 15 * s},${cy - 28 * s} ${cx + 22 * s},${cy - 20 * s} ${cx + 22 * s},${cy + 20 * s} ${cx + 15 * s},${cy + 28 * s} ${cx - 15 * s},${cy + 28 * s} ${cx - 22 * s},${cy + 20 * s} ${cx - 22 * s},${cy - 20 * s}`}
              fill={fillId}
              stroke="#c8d2de"
              strokeWidth={1.2}
            />
            <rect
              x={cx - 13 * s}
              y={cy - 18 * s}
              width={26 * s}
              height={36 * s}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={0.7}
              strokeWidth={0.8}
            />
          </g>
        );
      case 'pear':
        return (
          <g>
            <path
              d={`M ${cx} ${cy - 34 * s} C ${cx + 16 * s} ${cy - 10 * s} ${cx + 25 * s} ${cy + 14 * s} ${cx} ${cy + 31 * s} C ${cx - 25 * s} ${cy + 14 * s} ${cx - 16 * s} ${cy - 10 * s} ${cx} ${cy - 34 * s} Z`}
              fill={fillId}
              stroke="#c8d2de"
              strokeWidth={1.2}
            />
            <path
              d={`M ${cx} ${cy - 19 * s} C ${cx + 9 * s} ${cy - 3 * s} ${cx + 13 * s} ${cy + 10 * s} ${cx} ${cy + 19 * s} C ${cx - 13 * s} ${cy + 10 * s} ${cx - 9 * s} ${cy - 3 * s} ${cx} ${cy - 19 * s} Z`}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={0.75}
              strokeWidth={0.8}
            />
          </g>
        );
      case 'princess':
        return (
          <g>
            <rect
              x={cx - 23 * s}
              y={cy - 23 * s}
              width={46 * s}
              height={46 * s}
              rx={3}
              fill={fillId}
              stroke="#c8d2de"
              strokeWidth={1.2}
            />
            <line x1={cx - 22 * s} y1={cy - 22 * s} x2={cx + 22 * s} y2={cy + 22 * s} stroke="#ffffff" strokeOpacity={0.65} strokeWidth={0.8} />
            <line x1={cx + 22 * s} y1={cy - 22 * s} x2={cx - 22 * s} y2={cy + 22 * s} stroke="#ffffff" strokeOpacity={0.65} strokeWidth={0.8} />
          </g>
        );
      default: // round
        return (
          <g>
            <circle cx={cx} cy={cy} r={26 * s} fill={fillId} stroke="#c8d2de" strokeWidth={1.2} />
            <circle cx={cx} cy={cy} r={14 * s} fill="none" stroke="#ffffff" strokeOpacity={0.75} strokeWidth={0.8} />
            <line x1={cx - 25 * s} y1={cy} x2={cx + 25 * s} y2={cy} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={0.7} />
            <line x1={cx} y1={cy - 25 * s} x2={cx} y2={cy + 25 * s} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={0.7} />
            <line x1={cx - 18 * s} y1={cy - 18 * s} x2={cx + 18 * s} y2={cy + 18 * s} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={0.7} />
            <line x1={cx + 18 * s} y1={cy - 18 * s} x2={cx - 18 * s} y2={cy + 18 * s} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={0.7} />
          </g>
        );
    }
  };

  return (
    <g filter="url(#stoneDrop)">
      {isBezel && (
        <circle
          cx={cx}
          cy={cy}
          r={31 * s}
          fill="none"
          stroke={metalStroke}
          strokeWidth={4.5}
        />
      )}
      {renderCut()}
    </g>
  );
}

export default function BespokeLivePreview({
  categoryId,
  metalId,
  styleId,
  cutId,
  caratId,
  stoneTypeId,
}) {
  const metal = getMetalPalette(metalId);
  const scale = getStoneScale(caratId);
  const bandThick = getBandThickness(caratId);

  return (
    <div
      style={{
        borderRadius: '6px',
        overflow: 'hidden',
        aspectRatio: '1 / 1',
        backgroundColor: '#070707',
        border: '1px solid rgba(207, 167, 94, 0.28)',
        position: 'relative',
      }}
    >
      <svg
        viewBox="0 0 320 320"
        style={{ width: '100%', height: '100%', display: 'block' }}
        role="img"
        aria-label="Live custom jewellery preview"
      >
        <defs>
          <radialGradient id="studioBg" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor="#1b1814" />
            <stop offset="100%" stopColor="#060606" />
          </radialGradient>
          <linearGradient id="metalBandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={metal.light} />
            <stop offset="45%" stopColor={metal.mid} />
            <stop offset="100%" stopColor={metal.dark} />
          </linearGradient>
          <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#eef4fb" />
            <stop offset="70%" stopColor="#cdd8e6" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="moissaniteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#eaf6ff" />
            <stop offset="70%" stopColor="#d8e9f5" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <filter id="stoneDrop" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000000" floodOpacity="0.7" />
          </filter>
        </defs>

        <rect width="320" height="320" fill="url(#studioBg)" />

        {/* ENGAGEMENT RING LIVE VIEW */}
        {categoryId === 'engagement' && (
          <g>
            {/* Ring Shank / Band */}
            <ellipse
              cx="160"
              cy="192"
              rx="78"
              ry="64"
              fill="none"
              stroke="url(#metalBandGrad)"
              strokeWidth="13"
            />
            <ellipse
              cx="160"
              cy="192"
              rx="72"
              ry="58"
              fill="none"
              stroke={metal.dark}
              strokeWidth="1.2"
              strokeOpacity="0.6"
            />

            {/* Pavé shoulders for halo/hidden-halo */}
            {(styleId === 'full-halo' || styleId === 'hidden-halo') &&
              [-48, -36, -24, 24, 36, 48].map((dx) => (
                <circle
                  key={dx}
                  cx={160 + dx}
                  cy={131 + Math.abs(dx) * 0.16}
                  r="3.2"
                  fill="url(#diamondGrad)"
                  stroke={metal.dark}
                  strokeWidth="0.6"
                />
              ))}

            {/* Full Halo ring around center stone */}
            {styleId === 'full-halo' && (
              <circle
                cx="160"
                cy="120"
                r={36 * scale}
                fill="none"
                stroke="#eef4fb"
                strokeWidth="5.5"
                strokeDasharray="4 2.5"
              />
            )}

            {/* Three-Stone side diamonds */}
            {styleId === 'three-stone' && (
              <>
                <DiamondShape cx={112} cy={128} cutId="pear" scale={0.44 * scale} stoneTypeId={stoneTypeId} />
                <DiamondShape cx={208} cy={128} cutId="pear" scale={0.44 * scale} stoneTypeId={stoneTypeId} />
              </>
            )}

            {/* Center Diamond */}
            <DiamondShape
              cx={160}
              cy={120}
              cutId={cutId}
              scale={scale}
              stoneTypeId={stoneTypeId}
              isBezel={styleId === 'bezel'}
              metalStroke={metal.mid}
            />

            {/* Prongs */}
            {styleId !== 'bezel' && (
              <>
                <circle cx={160 - 16 * scale} cy={120 - 16 * scale} r="3.4" fill="url(#metalBandGrad)" stroke={metal.dark} strokeWidth="0.8" />
                <circle cx={160 + 16 * scale} cy={120 - 16 * scale} r="3.4" fill="url(#metalBandGrad)" stroke={metal.dark} strokeWidth="0.8" />
                <circle cx={160 - 16 * scale} cy={120 + 16 * scale} r="3.4" fill="url(#metalBandGrad)" stroke={metal.dark} strokeWidth="0.8" />
                <circle cx={160 + 16 * scale} cy={120 + 16 * scale} r="3.4" fill="url(#metalBandGrad)" stroke={metal.dark} strokeWidth="0.8" />
              </>
            )}
          </g>
        )}

        {/* WEDDING BAND LIVE VIEW */}
        {categoryId === 'wedding' && (
          <g>
            <circle
              cx="160"
              cy="160"
              r="82"
              fill="none"
              stroke="url(#metalBandGrad)"
              strokeWidth={bandThick}
            />
            <circle
              cx="160"
              cy="160"
              r={82 - bandThick / 2 + 1.5}
              fill="none"
              stroke={metal.dark}
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            <circle
              cx="160"
              cy="160"
              r={82 + bandThick / 2 - 1.5}
              fill="none"
              stroke={metal.light}
              strokeWidth="1"
              strokeOpacity="0.55"
            />

            {/* Eternity / Half Eternity / Baguette Diamonds */}
            {styleId !== 'classic-court' &&
              styleId !== 'flat-bevel' &&
              Array.from({
                length: styleId === 'half-eternity' ? 11 : 20,
              }).map((_, i, arr) => {
                const startAngle = styleId === 'half-eternity' ? -Math.PI : 0;
                const span = styleId === 'half-eternity' ? Math.PI : Math.PI * 2;
                const angle = startAngle + (i / (styleId === 'half-eternity' ? arr.length - 1 : arr.length)) * span;
                const dx = 160 + Math.cos(angle) * 82;
                const dy = 160 + Math.sin(angle) * 82;
                const isBaguette = styleId === 'baguette-round' && i % 2 === 1;
                return isBaguette ? (
                  <rect
                    key={i}
                    x={dx - 4.5}
                    y={dy - 7}
                    width="9"
                    height="14"
                    rx="1.5"
                    fill="url(#diamondGrad)"
                    stroke={metal.dark}
                    strokeWidth="0.8"
                    transform={`rotate(${(angle * 180) / Math.PI + 90}, ${dx}, ${dy})`}
                  />
                ) : (
                  <circle
                    key={i}
                    cx={dx}
                    cy={dy}
                    r={Math.min(7.5, bandThick * 0.34)}
                    fill="url(#diamondGrad)"
                    stroke={metal.dark}
                    strokeWidth="0.8"
                  />
                );
              })}
          </g>
        )}

        {/* CUSTOM EARRINGS LIVE VIEW (MATCHED PAIR) */}
        {categoryId === 'earrings' && (
          <g>
            {[104, 216].map((ex) => (
              <g key={ex}>
                {styleId === 'huggie-hoops' ? (
                  <g>
                    <ellipse
                      cx={ex}
                      cy="160"
                      rx="28"
                      ry="36"
                      fill="none"
                      stroke="url(#metalBandGrad)"
                      strokeWidth="10"
                    />
                    {[-22, -11, 0, 11, 22].map((dy) => (
                      <circle
                        key={dy}
                        cx={ex + (ex < 160 ? 27 : -27) * Math.cos(dy * 0.04)}
                        cy={160 + dy}
                        r="3.2"
                        fill="url(#diamondGrad)"
                      />
                    ))}
                  </g>
                ) : (
                  <g>
                    {styleId === 'halo-studs' && (
                      <circle
                        cx={ex}
                        cy="160"
                        r={33 * scale * 0.82}
                        fill="none"
                        stroke="#eef4fb"
                        strokeWidth="5"
                        strokeDasharray="3.5 2.5"
                      />
                    )}
                    {styleId === 'drop-earrings' && (
                      <line
                        x1={ex}
                        y1="108"
                        x2={ex}
                        y2="146"
                        stroke="url(#metalBandGrad)"
                        strokeWidth="3.5"
                      />
                    )}
                    <DiamondShape
                      cx={ex}
                      cy={styleId === 'drop-earrings' ? 174 : 160}
                      cutId={cutId}
                      scale={scale * 0.8}
                      stoneTypeId={stoneTypeId}
                    />
                  </g>
                )}
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
