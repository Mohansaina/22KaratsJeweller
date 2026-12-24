'use client';
import React, { useState } from 'react';

function getMetalPalette(metalId) {
  if (metalId.includes('rose')) {
    return {
      highlight: '#ffe5da',
      light: '#f4c0ac',
      mid: '#d58c73',
      dark: '#7d402c',
      rim: '#4f2417',
      hallmark: 'Rose Gold',
    };
  }
  if (metalId.includes('white') || metalId.includes('platinum')) {
    return {
      highlight: '#ffffff',
      light: '#eef2f7',
      mid: '#c6ced8',
      dark: '#6c7582',
      rim: '#3b414a',
      hallmark: metalId.includes('platinum') ? 'PT950' : 'White Gold',
    };
  }
  if (metalId.startsWith('18ct')) {
    return {
      highlight: '#fff7cc',
      light: '#f9dc78',
      mid: '#d9a432',
      dark: '#7e5608',
      rim: '#4b3103',
      hallmark: '750 (18ct)',
    };
  }
  if (metalId.startsWith('14ct')) {
    return {
      highlight: '#fff4c2',
      light: '#f2d074',
      mid: '#c99738',
      dark: '#7a5410',
      rim: '#493005',
      hallmark: '585 (14ct)',
    };
  }
  return {
    highlight: '#faecc0',
    light: '#e8c97b',
    mid: '#b98d3c',
    dark: '#6e4e15',
    rim: '#422d09',
    hallmark: '375 (9ct)',
  };
}

function getStoneScale(caratId) {
  if (caratId.startsWith('0.50')) return { scale: 0.78, mm: '5.1 mm' };
  if (caratId.startsWith('1.00')) return { scale: 0.94, mm: '6.5 mm' };
  if (caratId.startsWith('1.50')) return { scale: 1.08, mm: '7.4 mm' };
  if (caratId.startsWith('2.00')) return { scale: 1.22, mm: '8.1 mm' };
  if (caratId.startsWith('3.00')) return { scale: 1.34, mm: '9.2 mm' };
  return { scale: 1.0, mm: '6.5 mm' };
}

function getBandThickness(caratId) {
  if (caratId === '2mm') return 14;
  if (caratId === '3mm') return 19;
  if (caratId === '4mm') return 24;
  if (caratId === '5mm') return 29;
  if (caratId === '6mm') return 34;
  return 20;
}

function LuxuryDiamond({
  cx,
  cy,
  cutId,
  scale = 1,
  stoneTypeId = 'lab-diamond',
  metal,
  isBezel = false,
  prongs = true,
}) {
  const s = scale;
  const fillId = stoneTypeId === 'moissanite' ? 'url(#moissaniteSparkle)' : 'url(#diamondSparkle)';

  // Prong coordinates tailored per cut
  const getProngPoints = () => {
    switch (cutId) {
      case 'marquise':
        return [
          [cx, cy - 39 * s],
          [cx, cy + 39 * s],
          [cx - 19 * s, cy - 12 * s],
          [cx + 19 * s, cy - 12 * s],
          [cx - 19 * s, cy + 12 * s],
          [cx + 19 * s, cy + 12 * s],
        ];
      case 'pear':
        return [
          [cx, cy - 36 * s],
          [cx - 21 * s, cy + 11 * s],
          [cx + 21 * s, cy + 11 * s],
          [cx - 12 * s, cy + 28 * s],
          [cx + 12 * s, cy + 28 * s],
        ];
      case 'emerald':
      case 'princess':
        return [
          [cx - 22 * s, cy - 24 * s],
          [cx + 22 * s, cy - 24 * s],
          [cx - 22 * s, cy + 24 * s],
          [cx + 22 * s, cy + 24 * s],
        ];
      case 'oval':
        return [
          [cx - 15 * s, cy - 23 * s],
          [cx + 15 * s, cy - 23 * s],
          [cx - 15 * s, cy + 23 * s],
          [cx + 15 * s, cy + 23 * s],
        ];
      default: // round
        return [
          [cx - 19 * s, cy - 19 * s],
          [cx + 19 * s, cy - 19 * s],
          [cx - 19 * s, cy + 19 * s],
          [cx + 19 * s, cy + 19 * s],
        ];
    }
  };

  return (
    <g filter="url(#diamondShadow)">
      {/* Bezel Collar */}
      {isBezel && (
        <>
          {cutId === 'round' && (
            <circle cx={cx} cy={cy} r={31 * s} fill="url(#metalGrad)" stroke={metal.rim} strokeWidth="1.2" />
          )}
          {cutId === 'oval' && (
            <ellipse cx={cx} cy={cy} rx={27 * s} ry={35 * s} fill="url(#metalGrad)" stroke={metal.rim} strokeWidth="1.2" />
          )}
          {cutId === 'marquise' && (
            <path
              d={`M ${cx} ${cy - 42 * s} Q ${cx + 28 * s} ${cy} ${cx} ${cy + 42 * s} Q ${cx - 28 * s} ${cy} ${cx} ${cy - 42 * s} Z`}
              fill="url(#metalGrad)"
              stroke={metal.rim}
              strokeWidth="1.2"
            />
          )}
          {cutId === 'pear' && (
            <path
              d={`M ${cx} ${cy - 39 * s} C ${cx + 19 * s} ${cy - 12 * s} ${cx + 29 * s} ${cy + 16 * s} ${cx} ${cy + 36 * s} C ${cx - 29 * s} ${cy + 16 * s} ${cx - 19 * s} ${cy - 12 * s} ${cx} ${cy - 39 * s} Z`}
              fill="url(#metalGrad)"
              stroke={metal.rim}
              strokeWidth="1.2"
            />
          )}
          {(cutId === 'emerald' || cutId === 'princess') && (
            <rect
              x={cx - 27 * s}
              y={cy - (cutId === 'emerald' ? 32 : 27) * s}
              width={54 * s}
              height={(cutId === 'emerald' ? 64 : 54) * s}
              rx={4}
              fill="url(#metalGrad)"
              stroke={metal.rim}
              strokeWidth="1.2"
            />
          )}
        </>
      )}

      {/* Diamond Body & Facet Geometry */}
      {cutId === 'round' && (
        <g>
          <circle cx={cx} cy={cy} r={27 * s} fill={fillId} stroke="#dce5f0" strokeWidth="1" />
          <polygon
            points={Array.from({ length: 8 })
              .map((_, i) => {
                const a = (i * Math.PI) / 4;
                return `${cx + Math.cos(a) * 14 * s},${cy + Math.sin(a) * 14 * s}`;
              })
              .join(' ')}
            fill="rgba(255,255,255,0.48)"
            stroke="#ffffff"
            strokeWidth="0.7"
          />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            const a2 = a + Math.PI / 8;
            return (
              <g key={i}>
                <line
                  x1={cx + Math.cos(a) * 14 * s}
                  y1={cy + Math.sin(a) * 14 * s}
                  x2={cx + Math.cos(a) * 27 * s}
                  y2={cy + Math.sin(a) * 27 * s}
                  stroke="#99a8ba"
                  strokeOpacity="0.65"
                  strokeWidth="0.75"
                />
                <line
                  x1={cx + Math.cos(a) * 14 * s}
                  y1={cy + Math.sin(a) * 14 * s}
                  x2={cx + Math.cos(a2) * 27 * s}
                  y2={cy + Math.sin(a2) * 27 * s}
                  stroke="#ffffff"
                  strokeOpacity="0.75"
                  strokeWidth="0.7"
                />
              </g>
            );
          })}
        </g>
      )}

      {cutId === 'oval' && (
        <g>
          <ellipse cx={cx} cy={cy} rx={22 * s} ry={30 * s} fill={fillId} stroke="#dce5f0" strokeWidth="1" />
          <ellipse cx={cx} cy={cy} rx={11 * s} ry={17 * s} fill="rgba(255,255,255,0.45)" stroke="#ffffff" strokeWidth="0.75" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={cx + Math.cos(a) * 11 * s}
                y1={cy + Math.sin(a) * 17 * s}
                x2={cx + Math.cos(a) * 22 * s}
                y2={cy + Math.sin(a) * 30 * s}
                stroke="#95a5b8"
                strokeOpacity="0.6"
                strokeWidth="0.75"
              />
            );
          })}
        </g>
      )}

      {cutId === 'marquise' && (
        <g>
          <path
            d={`M ${cx} ${cy - 37 * s} Q ${cx + 24 * s} ${cy} ${cx} ${cy + 37 * s} Q ${cx - 24 * s} ${cy} ${cx} ${cy - 37 * s} Z`}
            fill={fillId}
            stroke="#dce5f0"
            strokeWidth="1"
          />
          <path
            d={`M ${cx} ${cy - 21 * s} Q ${cx + 11 * s} ${cy} ${cx} ${cy + 21 * s} Q ${cx - 11 * s} ${cy} ${cx} ${cy - 21 * s} Z`}
            fill="rgba(255,255,255,0.5)"
            stroke="#ffffff"
            strokeWidth="0.75"
          />
          <line x1={cx} y1={cy - 36 * s} x2={cx} y2={cy - 21 * s} stroke="#95a5b8" strokeWidth="0.8" />
          <line x1={cx} y1={cy + 21 * s} x2={cx} y2={cy + 36 * s} stroke="#95a5b8" strokeWidth="0.8" />
          <line x1={cx - 12 * s} y1={cy} x2={cx + 12 * s} y2={cy} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="0.7" />
          <line x1={cx - 11 * s} y1={cy - 10 * s} x2={cx - 19 * s} y2={cy - 14 * s} stroke="#95a5b8" strokeWidth="0.75" />
          <line x1={cx + 11 * s} y1={cy - 10 * s} x2={cx + 19 * s} y2={cy - 14 * s} stroke="#95a5b8" strokeWidth="0.75" />
          <line x1={cx - 11 * s} y1={cy + 10 * s} x2={cx - 19 * s} y2={cy + 14 * s} stroke="#95a5b8" strokeWidth="0.75" />
          <line x1={cx + 11 * s} y1={cy + 10 * s} x2={cx + 19 * s} y2={cy + 14 * s} stroke="#95a5b8" strokeWidth="0.75" />
        </g>
      )}

      {cutId === 'pear' && (
        <g>
          <path
            d={`M ${cx} ${cy - 34 * s} C ${cx + 16 * s} ${cy - 10 * s} ${cx + 25 * s} ${cy + 14 * s} ${cx} ${cy + 31 * s} C ${cx - 25 * s} ${cy + 14 * s} ${cx - 16 * s} ${cy - 10 * s} ${cx} ${cy - 34 * s} Z`}
            fill={fillId}
            stroke="#dce5f0"
            strokeWidth="1"
          />
          <path
            d={`M ${cx} ${cy - 19 * s} C ${cx + 8 * s} ${cy - 4 * s} ${cx + 13 * s} ${cy + 9 * s} ${cx} ${cy + 18 * s} C ${cx - 13 * s} ${cy + 9 * s} ${cx - 8 * s} ${cy - 4 * s} ${cx} ${cy - 19 * s} Z`}
            fill="rgba(255,255,255,0.48)"
            stroke="#ffffff"
            strokeWidth="0.75"
          />
          <line x1={cx} y1={cy - 33 * s} x2={cx} y2={cy - 19 * s} stroke="#95a5b8" strokeWidth="0.75" />
          <line x1={cx} y1={cy + 18 * s} x2={cx} y2={cy + 30 * s} stroke="#95a5b8" strokeWidth="0.75" />
          <line x1={cx - 12 * s} y1={cy + 8 * s} x2={cx - 20 * s} y2={cy + 12 * s} stroke="#95a5b8" strokeWidth="0.75" />
          <line x1={cx + 12 * s} y1={cy + 8 * s} x2={cx + 20 * s} y2={cy + 12 * s} stroke="#95a5b8" strokeWidth="0.75" />
        </g>
      )}

      {cutId === 'emerald' && (
        <g>
          <polygon
            points={`${cx - 15 * s},${cy - 28 * s} ${cx + 15 * s},${cy - 28 * s} ${cx + 22 * s},${cy - 20 * s} ${cx + 22 * s},${cy + 20 * s} ${cx + 15 * s},${cy + 28 * s} ${cx - 15 * s},${cy + 28 * s} ${cx - 22 * s},${cy + 20 * s} ${cx - 22 * s},${cy - 20 * s}`}
            fill={fillId}
            stroke="#dce5f0"
            strokeWidth="1"
          />
          <rect x={cx - 14 * s} y={cy - 19 * s} width={28 * s} height={38 * s} fill="rgba(255,255,255,0.45)" stroke="#95a5b8" strokeWidth="0.8" />
          <rect x={cx - 9 * s} y={cy - 13 * s} width={18 * s} height={26 * s} fill="rgba(255,255,255,0.35)" stroke="#ffffff" strokeWidth="0.7" />
        </g>
      )}

      {cutId === 'cushion' && (
        <g>
          <rect
            x={cx - 24 * s}
            y={cy - 24 * s}
            width={48 * s}
            height={48 * s}
            rx={13 * s}
            fill={fillId}
            stroke="#dce5f0"
            strokeWidth="1"
          />
          <rect
            x={cx - 13 * s}
            y={cy - 13 * s}
            width={26 * s}
            height={26 * s}
            rx={6 * s}
            fill="rgba(255,255,255,0.45)"
            stroke="#ffffff"
            strokeWidth="0.75"
          />
          <line x1={cx - 20 * s} y1={cy - 20 * s} x2={cx + 20 * s} y2={cy + 20 * s} stroke="#95a5b8" strokeOpacity="0.6" strokeWidth="0.8" />
          <line x1={cx + 20 * s} y1={cy - 20 * s} x2={cx - 20 * s} y2={cy + 20 * s} stroke="#95a5b8" strokeOpacity="0.6" strokeWidth="0.8" />
        </g>
      )}

      {cutId === 'cushion' && (
        <g>
          <rect
            x={cx - 24 * s}
            y={cy - 24 * s}
            width={48 * s}
            height={48 * s}
            rx={13 * s}
            fill={fillId}
            stroke="#dce5f0"
            strokeWidth="1"
          />
          <rect
            x={cx - 13 * s}
            y={cy - 13 * s}
            width={26 * s}
            height={26 * s}
            rx={6 * s}
            fill="rgba(255,255,255,0.45)"
            stroke="#ffffff"
            strokeWidth="0.75"
          />
          <line x1={cx - 20 * s} y1={cy - 20 * s} x2={cx + 20 * s} y2={cy + 20 * s} stroke="#95a5b8" strokeOpacity="0.6" strokeWidth="0.8" />
          <line x1={cx + 20 * s} y1={cy - 20 * s} x2={cx - 20 * s} y2={cy + 20 * s} stroke="#95a5b8" strokeOpacity="0.6" strokeWidth="0.8" />
        </g>
      )}

      {cutId === 'princess' && (
        <g>
          <rect x={cx - 22 * s} y={cy - 22 * s} width={44 * s} height={44 * s} rx={2.5} fill={fillId} stroke="#dce5f0" strokeWidth="1" />
          <rect x={cx - 13 * s} y={cy - 13 * s} width={26 * s} height={26 * s} fill="rgba(255,255,255,0.42)" stroke="#ffffff" strokeWidth="0.75" />
          <line x1={cx - 22 * s} y1={cy - 22 * s} x2={cx + 22 * s} y2={cy + 22 * s} stroke="#95a5b8" strokeOpacity="0.65" strokeWidth="0.8" />
          <line x1={cx + 22 * s} y1={cy - 22 * s} x2={cx - 22 * s} y2={cy + 22 * s} stroke="#95a5b8" strokeOpacity="0.65" strokeWidth="0.8" />
        </g>
      )}

      {/* Specular Star Flare */}
      <g transform={`translate(${cx - 7 * s}, ${cy - 9 * s})`} opacity="0.9">
        <path d="M 0 -6 L 1.4 -1.4 L 6 0 L 1.4 1.4 L 0 6 L -1.4 1.4 L -6 0 L -1.4 -1.4 Z" fill="#ffffff" />
      </g>

      {/* Claw Prongs */}
      {!isBezel &&
        prongs &&
        getProngPoints().map(([px, py], idx) => (
          <circle
            key={idx}
            cx={px}
            cy={py}
            r={3.2}
            fill="url(#metalGrad)"
            stroke={metal.rim}
            strokeWidth="0.9"
          />
        ))}
    </g>
  );
}

const RING_STUDIO_PHOTOS = {
  round: '/media/ring-cut-round.jpg',
  princess: '/media/ring-cut-princess.jpg',
  cushion: '/media/ring-cut-cushion.jpg',
  oval: '/media/ring-cut-oval.jpg',
  pear: '/media/ring-cut-pear.jpg',
  emerald: '/media/ring-cut-emerald.jpg',
  marquise: '/media/ring-cut-marquise.jpg',
};

const EARRING_STUDIO_PHOTOS = {
  'solitaire-studs': '/humpimages/854416437_122212525334455623_361785841788123857_n.jpg',
  'halo-studs': '/humpimages/936119237_122218754306455623_5259119137636451239_n.jpg',
  'huggie-hoops': '/humpimages/855110226_122212664498455623_242799398852865322_n.jpg',
  'drop-earrings': '/humpimages/855759796_122212664714455623_1788944467392565625_n.jpg',
};

export default function BespokeLivePreview({
  categoryId,
  metalId,
  styleId,
  cutId,
  caratId,
  stoneTypeId,
}) {
  const [viewMode, setViewMode] = useState('studio'); // 'studio' | 'top' | 'profile'
  const metal = getMetalPalette(metalId);
  const { scale, mm } = getStoneScale(caratId);
  const bandThick = getBandThickness(caratId);
  const isYellow = metalId.includes('yellow');
  const isRose = metalId.includes('rose');

  return (
    <div>
      {/* View Mode Switcher */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '0.65rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`mini-filter-pill ${viewMode === 'studio' ? 'active' : ''}`}
            onClick={() => setViewMode('studio')}
          >
            Studio View
          </button>
          <button
            type="button"
            className={`mini-filter-pill ${viewMode === 'top' ? 'active' : ''}`}
            onClick={() => setViewMode('top')}
          >
            CAD Top View
          </button>
          {categoryId === 'engagement' && (
            <button
              type="button"
              className={`mini-filter-pill ${viewMode === 'profile' ? 'active' : ''}`}
              onClick={() => setViewMode('profile')}
            >
              Side Profile
            </button>
          )}
        </div>
        <span style={{ fontSize: '0.7rem', color: '#e5c787', letterSpacing: '0.08em' }}>
          {metal.hallmark} {categoryId !== 'wedding' ? `• ${mm}` : ''}
        </span>
      </div>

      <div
        style={{
          borderRadius: '6px',
          overflow: 'hidden',
          aspectRatio: categoryId === 'engagement' && viewMode === 'studio' ? '4 / 3' : '1 / 1',
          backgroundColor: '#060606',
          border: '1px solid rgba(207, 167, 94, 0.28)',
          position: 'relative',
        }}
      >
        {categoryId === 'engagement' && viewMode === 'studio' ? (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <img
              key={cutId}
              src={RING_STUDIO_PHOTOS[cutId] || RING_STUDIO_PHOTOS.round}
              alt={`22 KARATS Bespoke ${cutId} Diamond Engagement Ring`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {(isYellow || isRose) && (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: isYellow
                    ? 'radial-gradient(circle at 56% 56%, transparent 21%, rgba(229, 188, 91, 0.65) 36%, rgba(212, 162, 54, 0.55) 100%)'
                    : 'radial-gradient(circle at 56% 56%, transparent 21%, rgba(224, 155, 130, 0.65) 36%, rgba(201, 128, 103, 0.55) 100%)',
                  mixBlendMode: 'color',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        ) : categoryId === 'wedding' && viewMode === 'studio' ? (
          <img
            src="/22karats/756609845_17895985704557179_2477068089026735004_n.jpg"
            alt="22 KARATS Custom Wedding Band"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : categoryId === 'earrings' && viewMode === 'studio' ? (
          <img
            key={styleId}
            src={EARRING_STUDIO_PHOTOS[styleId] || EARRING_STUDIO_PHOTOS['solitaire-studs']}
            alt={`22 KARATS Custom ${styleId}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
        <svg
          viewBox="0 0 340 340"
          style={{ width: '100%', height: '100%', display: 'block' }}
          role="img"
          aria-label="Live custom jewellery preview"
        >
          <defs>
            <radialGradient id="luxuryBg" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#1e1a15" />
              <stop offset="60%" stopColor="#0d0c0a" />
              <stop offset="100%" stopColor="#050505" />
            </radialGradient>

            <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={metal.highlight} />
              <stop offset="28%" stopColor={metal.light} />
              <stop offset="55%" stopColor={metal.mid} />
              <stop offset="85%" stopColor={metal.dark} />
              <stop offset="100%" stopColor={metal.light} />
            </linearGradient>

            <linearGradient id="metalVertGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={metal.highlight} />
              <stop offset="35%" stopColor={metal.mid} />
              <stop offset="75%" stopColor={metal.dark} />
              <stop offset="100%" stopColor={metal.rim} />
            </linearGradient>

            <linearGradient id="diamondSparkle" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="25%" stopColor="#e8f1fa" />
              <stop offset="50%" stopColor="#b8c9dc" />
              <stop offset="75%" stopColor="#f4f8fc" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>

            <linearGradient id="moissaniteSparkle" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#e4f5ff" />
              <stop offset="55%" stopColor="#c7e2f5" />
              <stop offset="80%" stopColor="#f2faff" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>

            <filter id="diamondShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#000000" floodOpacity="0.8" />
            </filter>
          </defs>

          <rect width="340" height="340" fill="url(#luxuryBg)" />

          {/* ==================== ENGAGEMENT RING ==================== */}
          {categoryId === 'engagement' && viewMode === 'top' && (
            <g>
              {/* Luxury Top-Down Horizontal Band Shoulders */}
              <path
                d="M 28 156 Q 95 148 140 156 L 140 184 Q 95 192 28 184 Z"
                fill="url(#metalVertGrad)"
                stroke={metal.rim}
                strokeWidth="1"
              />
              <path
                d="M 200 156 Q 245 148 312 156 L 312 184 Q 245 192 200 184 Z"
                fill="url(#metalVertGrad)"
                stroke={metal.rim}
                strokeWidth="1"
              />
              {/* Soft fade on outer band edges */}
              <rect x="24" y="144" width="38" height="52" fill="url(#luxuryBg)" opacity="0.72" />
              <rect x="278" y="144" width="38" height="52" fill="url(#luxuryBg)" opacity="0.72" />

              {/* Pavé diamonds along shoulders for Halo / Hidden Halo */}
              {(styleId === 'full-halo' || styleId === 'hidden-halo') &&
                [66, 84, 102, 120, 220, 238, 256, 274].map((px) => (
                  <circle
                    key={px}
                    cx={px}
                    cy={170}
                    r="5.2"
                    fill="url(#diamondSparkle)"
                    stroke={metal.dark}
                    strokeWidth="0.9"
                  />
                ))}

              {/* Micro-Pavé Halo Ring */}
              {styleId === 'full-halo' && (
                <circle
                  cx="170"
                  cy="170"
                  r={37 * scale}
                  fill="none"
                  stroke="#eef4fb"
                  strokeWidth="6"
                  strokeDasharray="5 2.5"
                />
              )}

              {/* Three-Stone Tapered Pear Side Diamonds */}
              {styleId === 'three-stone' && (
                <>
                  <LuxuryDiamond
                    cx={118}
                    cy={170}
                    cutId="pear"
                    scale={0.44 * scale}
                    stoneTypeId={stoneTypeId}
                    metal={metal}
                  />
                  <LuxuryDiamond
                    cx={222}
                    cy={170}
                    cutId="pear"
                    scale={0.44 * scale}
                    stoneTypeId={stoneTypeId}
                    metal={metal}
                  />
                </>
              )}

              {/* Center Diamond */}
              <LuxuryDiamond
                cx={170}
                cy={170}
                cutId={cutId}
                scale={scale * 1.08}
                stoneTypeId={stoneTypeId}
                metal={metal}
                isBezel={styleId === 'bezel'}
              />
            </g>
          )}

          {categoryId === 'engagement' && viewMode === 'profile' && (
            <g>
              {/* Side Gallery Profile Shank */}
              <circle
                cx="170"
                cy="205"
                r="78"
                fill="none"
                stroke="url(#metalGrad)"
                strokeWidth="14"
              />
              <circle
                cx="170"
                cy="205"
                r="71"
                fill="none"
                stroke={metal.rim}
                strokeWidth="1.4"
              />
              {/* Cathedral Basket & Gallery */}
              <path
                d={`M ${170 - 34 * scale} 135 L ${170 - 16 * scale} 110 L ${170 + 16 * scale} 110 L ${170 + 34 * scale} 135 Z`}
                fill="url(#metalGrad)"
                stroke={metal.rim}
                strokeWidth="1.2"
              />
              {/* Hidden Halo gallery stones */}
              {(styleId === 'hidden-halo' || styleId === 'full-halo') &&
                [-20, -10, 0, 10, 20].map((dx) => (
                  <circle
                    key={dx}
                    cx={170 + dx * scale}
                    cy={115}
                    r="3.2"
                    fill="url(#diamondSparkle)"
                    stroke={metal.dark}
                    strokeWidth="0.6"
                  />
                ))}
              {/* Crown Pavilion Profile */}
              <polygon
                points={`${170 - 32 * scale},106 ${170 + 32 * scale},106 ${170 + 21 * scale},92 ${170 - 21 * scale},92`}
                fill="url(#diamondSparkle)"
                stroke="#dce5f0"
                strokeWidth="1"
              />
              <polygon
                points={`${170 - 32 * scale},106 ${170 + 32 * scale},106 170,${128 + 4 * scale}`}
                fill="url(#diamondSparkle)"
                fillOpacity="0.72"
                stroke="#c8d3e0"
                strokeWidth="0.9"
              />
            </g>
          )}

          {/* ==================== WEDDING BAND ==================== */}
          {categoryId === 'wedding' && (
            <g>
              <circle
                cx="170"
                cy="170"
                r="86"
                fill="none"
                stroke="url(#metalGrad)"
                strokeWidth={bandThick}
              />
              <circle
                cx="170"
                cy="170"
                r={86 - bandThick / 2 + 1.5}
                fill="none"
                stroke={metal.rim}
                strokeWidth="1.3"
              />
              <circle
                cx="170"
                cy="170"
                r={86 + bandThick / 2 - 1.5}
                fill="none"
                stroke={metal.highlight}
                strokeWidth="1"
                strokeOpacity="0.6"
              />

              {styleId !== 'classic-court' &&
                styleId !== 'flat-bevel' &&
                Array.from({
                  length: styleId === 'half-eternity' ? 11 : 20,
                }).map((_, i, arr) => {
                  const startAngle = styleId === 'half-eternity' ? -Math.PI : 0;
                  const span = styleId === 'half-eternity' ? Math.PI : Math.PI * 2;
                  const angle =
                    startAngle +
                    (i / (styleId === 'half-eternity' ? arr.length - 1 : arr.length)) * span;
                  const dx = 170 + Math.cos(angle) * 86;
                  const dy = 170 + Math.sin(angle) * 86;
                  const isBaguette = styleId === 'baguette-round' && i % 2 === 1;
                  return isBaguette ? (
                    <rect
                      key={i}
                      x={dx - 4.5}
                      y={dy - 7.5}
                      width="9"
                      height="15"
                      rx="1.5"
                      fill="url(#diamondSparkle)"
                      stroke={metal.dark}
                      strokeWidth="0.9"
                      transform={`rotate(${(angle * 180) / Math.PI + 90}, ${dx}, ${dy})`}
                    />
                  ) : (
                    <circle
                      key={i}
                      cx={dx}
                      cy={dy}
                      r={Math.min(8, bandThick * 0.36)}
                      fill="url(#diamondSparkle)"
                      stroke={metal.dark}
                      strokeWidth="0.9"
                    />
                  );
                })}
            </g>
          )}

          {/* ==================== CUSTOM EARRINGS ==================== */}
          {categoryId === 'earrings' && (
            <g>
              {[108, 232].map((ex) => (
                <g key={ex}>
                  {styleId === 'huggie-hoops' ? (
                    <g>
                      <ellipse
                        cx={ex}
                        cy="170"
                        rx="30"
                        ry="40"
                        fill="none"
                        stroke="url(#metalGrad)"
                        strokeWidth="11"
                      />
                      {[-24, -12, 0, 12, 24].map((dy) => (
                        <circle
                          key={dy}
                          cx={ex + (ex < 170 ? 29 : -29) * Math.cos(dy * 0.038)}
                          cy={170 + dy}
                          r="3.8"
                          fill="url(#diamondSparkle)"
                          stroke={metal.dark}
                          strokeWidth="0.7"
                        />
                      ))}
                    </g>
                  ) : (
                    <g>
                      {styleId === 'halo-studs' && (
                        <circle
                          cx={ex}
                          cy="170"
                          r={34 * scale * 0.85}
                          fill="none"
                          stroke="#eef4fb"
                          strokeWidth="5.5"
                          strokeDasharray="4 2.5"
                        />
                      )}
                      {styleId === 'drop-earrings' && (
                        <>
                          <circle cx={ex} cy="112" r="7" fill="url(#diamondSparkle)" stroke={metal.dark} strokeWidth="0.9" />
                          <line x1={ex} y1="119" x2={ex} y2="152" stroke="url(#metalGrad)" strokeWidth="3.8" />
                        </>
                      )}
                      <LuxuryDiamond
                        cx={ex}
                        cy={styleId === 'drop-earrings' ? 185 : 170}
                        cutId={cutId}
                        scale={scale * 0.84}
                        stoneTypeId={stoneTypeId}
                        metal={metal}
                      />
                    </g>
                  )}
                </g>
              ))}
            </g>
          )}
        </svg>
        )}
      </div>
    </div>
  );
}
