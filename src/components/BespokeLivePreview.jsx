'use client';
import React from 'react';

function getMetalHallmark(metalId) {
  if (metalId.includes('rose')) return 'Rose Gold';
  if (metalId.includes('white')) return 'White Gold';
  if (metalId.includes('platinum')) return 'PT950';
  if (metalId.startsWith('18ct')) return '750 (18ct)';
  if (metalId.startsWith('14ct')) return '585 (14ct)';
  return '375 (9ct)';
}

function getStoneMm(caratId) {
  if (caratId.startsWith('0.50')) return '5.1 mm';
  if (caratId.startsWith('1.00')) return '6.5 mm';
  if (caratId.startsWith('1.50')) return '7.4 mm';
  if (caratId.startsWith('2.00')) return '8.1 mm';
  if (caratId.startsWith('3.00')) return '9.2 mm';
  return '6.5 mm';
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

const WEDDING_STUDIO_PHOTOS = {
  'classic-court': '/media/wedding-classic-court.png',
  'half-eternity': '/media/wedding-half-eternity.png',
  'full-eternity': '/media/wedding-full-eternity.png',
  'baguette-round': '/media/wedding-full-eternity.png',
  'flat-bevel': '/media/wedding-classic-court.png',
};

const EARRING_STUDIO_PHOTOS = {
  'solitaire-studs': '/media/earrings-solitaire-studs.png',
  'halo-studs': '/media/earrings-halo-studs.png',
  'huggie-hoops': '/media/earrings-huggie-hoops.png',
  'drop-earrings': '/media/earrings-halo-studs.png',
};

export default function BespokeLivePreview({
  categoryId,
  metalId,
  styleId,
  cutId,
  caratId,
}) {
  const hallmark = getMetalHallmark(metalId);
  const mm = getStoneMm(caratId);
  const isYellow = metalId.includes('yellow');
  const isRose = metalId.includes('rose');

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.65rem',
        }}
      >
        <span
          style={{
            fontSize: '0.7rem',
            color: '#e4d9b1',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          Studio Preview
        </span>
        <span style={{ fontSize: '0.7rem', color: '#e4d9b1', letterSpacing: '0.08em' }}>
          {hallmark} {categoryId !== 'wedding' ? `• ${mm}` : ''}
        </span>
      </div>

      <div
        style={{
          borderRadius: '6px',
          overflow: 'hidden',
          aspectRatio: categoryId === 'engagement' ? '4 / 3' : '1 / 1',
          backgroundColor: '#060606',
          border: '1px solid rgba(228, 217, 177, 0.28)',
          position: 'relative',
        }}
      >
        {categoryId === 'engagement' ? (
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
        ) : categoryId === 'wedding' ? (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <img
              key={styleId}
              src={WEDDING_STUDIO_PHOTOS[styleId] || WEDDING_STUDIO_PHOTOS['full-eternity']}
              alt={`22 KARATS Custom ${styleId} Wedding Band`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {(isYellow || isRose) && (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: isYellow
                    ? 'rgba(229, 188, 91, 0.52)'
                    : 'rgba(224, 155, 130, 0.52)',
                  mixBlendMode: 'color',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        ) : (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <img
              key={styleId}
              src={EARRING_STUDIO_PHOTOS[styleId] || EARRING_STUDIO_PHOTOS['solitaire-studs']}
              alt={`22 KARATS Custom ${styleId}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {(isYellow || isRose) && (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: isYellow
                    ? 'rgba(229, 188, 91, 0.48)'
                    : 'rgba(224, 155, 130, 0.48)',
                  mixBlendMode: 'color',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
