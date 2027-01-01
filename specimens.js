/* ==========================================================================
   Agentry Catalog — 50-Style Physical & Interactive Specimen Renderer
   Pure Vanilla JS + CSS Physics + SVG Textures (Zero External Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hexLum(hex) {
    const c = String(hex || '#111111').replace('#', '');
    if (c.length !== 6) return 0.5;
    const r = parseInt(c.slice(0, 2), 16) || 0;
    const g = parseInt(c.slice(2, 4), 16) || 0;
    const b = parseInt(c.slice(4, 6), 16) || 0;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function contrastInk(hex) {
    return hexLum(hex) < 0.53 ? '#F8FAFC' : '#0B0D12';
  }

  /* ========================================================================
     50 Distinct Physical Material Profiles (#01 – #50)
     Each style defines its authentic palette, radius, elevation/shadow physics,
     surface material class, interactive mini-UI archetype, and badge label.
     ======================================================================== */

  const PROFILES = {
    '01': {
      mat: 'mat-industrial', tag: 'TACTILE HARDWARE', archetype: 'hardware',
      stageBg: '#D6D3CB', cardBg: '#ECEAE3', text: '#1D1C19', muted: '#646159',
      accent: '#FF5A1F', accent2: '#2B2A27', border: '#B8B4AA', radius: '12px',
      shadow: '0 10px 24px rgba(29,28,25,0.14), inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -2px 0 rgba(0,0,0,0.08)'
    },
    '02': {
      mat: 'mat-vision-glass', tag: 'VISIONOS GLASS', archetype: 'spatial-media',
      stageBg: '#091122', cardBg: 'rgba(255,255,255,0.13)', text: '#F8FAFF', muted: 'rgba(240,245,255,0.72)',
      accent: '#60A5FA', accent2: '#38BDF8', border: 'rgba(255,255,255,0.28)', radius: '22px',
      shadow: '0 24px 48px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.42)',
      orbs: ['#3B82F6', '#A855F7', '#38BDF8']
    },
    '03': {
      mat: 'mat-skeuo', tag: 'WARM SKEUO', archetype: 'skeuo-gauge',
      stageBg: '#3A2616', cardBg: 'linear-gradient(180deg, #5A3B22 0%, #432B18 100%)', text: '#F8EFE2', muted: '#D4BEA2',
      accent: '#C89B4D', accent2: '#8C5A2B', border: '#7B5432', radius: '14px',
      shadow: '0 14px 28px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,228,186,0.34), inset 0 -3px 6px rgba(0,0,0,0.45)'
    },
    '04': {
      mat: 'mat-neumorph', tag: 'SOFT NEUMORPHISM', archetype: 'toggle-control',
      stageBg: '#E4EAF2', cardBg: '#E4EAF2', text: '#2B394B', muted: '#60728A',
      accent: '#4A6CF7', accent2: '#7C96FF', border: 'transparent', radius: '22px',
      shadow: '10px 10px 22px #C4CDD9, -10px -10px 22px #FFFFFF'
    },
    '05': {
      mat: 'mat-clay', tag: 'CLAYMORPHISM 3D', archetype: 'clay-control',
      stageBg: 'linear-gradient(135deg, #EDE7FF 0%, #FFEFE8 100%)', cardBg: '#F6F2FF', text: '#352659', muted: '#6E5F96',
      accent: '#8E6EFF', accent2: '#FF8A6B', border: 'rgba(255,255,255,0.72)', radius: '28px',
      shadow: '0 18px 34px rgba(103,76,196,0.22), inset 0 6px 10px rgba(255,255,255,0.92), inset 0 -8px 14px rgba(142,110,255,0.22)'
    },
    '06': {
      mat: 'mat-paper', tag: 'WASHI ZEN PAPER', archetype: 'zen-editorial',
      stageBg: '#EAE2D3', cardBg: '#F7F2E8', text: '#2E2923', muted: '#7B7062',
      accent: '#B5382A', accent2: '#6E6254', border: 'rgba(110,98,84,0.22)', radius: '4px',
      shadow: '0 8px 22px rgba(46,41,35,0.08)'
    },
    '07': {
      mat: 'mat-titanium', tag: 'DARK TITANIUM', archetype: 'metal-gauge',
      stageBg: '#0B0F15', cardBg: 'linear-gradient(145deg, #1E2530 0%, #131820 55%, #1A212C 100%)', text: '#E7EFFA', muted: '#8FA5BD',
      accent: '#94B4D4', accent2: '#DCE7F5', border: 'rgba(220,231,245,0.2)', radius: '10px',
      shadow: '0 18px 36px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.24)'
    },
    '08': {
      mat: 'mat-ceramic', tag: 'MATTE CERAMIC', archetype: 'slider-panel',
      stageBg: '#E6DFD7', cardBg: '#F3EEE8', text: '#342D28', muted: '#7B6F65',
      accent: '#B3674A', accent2: '#7D7066', border: 'rgba(123,111,101,0.16)', radius: '18px',
      shadow: '0 12px 28px rgba(74,60,48,0.11), inset 0 1px 0 rgba(255,255,255,0.75)'
    },
    '09': {
      mat: 'mat-leather', tag: 'ATELIER LEATHER', archetype: 'leather-atelier',
      stageBg: '#221A14', cardBg: '#F8F3EA', text: '#241B14', muted: '#7A6855',
      accent: '#C9A45C', accent2: '#4A3423', border: '#9A7735', radius: '6px',
      shadow: '0 16px 34px rgba(0,0,0,0.48)'
    },
    '10': {
      mat: 'mat-liquid-glass', tag: 'LIQUID GLASS', archetype: 'liquid-prism',
      stageBg: '#0A1024', cardBg: 'rgba(234,243,255,0.14)', text: '#F4F8FF', muted: 'rgba(220,234,255,0.76)',
      accent: '#6366F1', accent2: '#38BDF8', border: 'rgba(234,243,255,0.34)', radius: '26px',
      shadow: '0 22px 46px rgba(15,23,42,0.5), inset 0 2px 3px rgba(255,255,255,0.48), inset 0 -4px 12px rgba(99,102,241,0.22)',
      orbs: ['#6366F1', '#22D3EE', '#F472B6']
    },
    '11': {
      mat: 'mat-swiss', tag: 'SWISS EDITORIAL', archetype: 'swiss-grid',
      stageBg: '#ECECE7', cardBg: '#F7F7F4', text: '#0B0B0A', muted: '#52524E',
      accent: '#D9231A', accent2: '#0B0B0A', border: '#0B0B0A', radius: '0px',
      shadow: 'none'
    },
    '12': {
      mat: 'mat-linear', tag: 'LINEAR 1PX UI', archetype: 'linear-cmd',
      stageBg: '#09090B', cardBg: 'linear-gradient(180deg, #16161B 0%, #111114 100%)', text: '#EDEDEF', muted: '#8A8F98',
      accent: '#5E6AD2', accent2: '#38BDF8', border: 'rgba(255,255,255,0.11)', radius: '10px',
      shadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 12px 32px rgba(0,0,0,0.55)'
    },
    '13': {
      mat: 'mat-bento', tag: 'BENTO GRID', archetype: 'bento-mini',
      stageBg: '#ECEEF2', cardBg: '#FFFFFF', text: '#141517', muted: '#646A74',
      accent: '#D2FF4C', accent2: '#141517', border: '#E2E5EC', radius: '16px',
      shadow: '0 8px 24px rgba(20,21,23,0.06)'
    },
    '14': {
      mat: 'mat-flat', tag: 'FLAT 2.0', archetype: 'progress-card',
      stageBg: '#EEF2F7', cardBg: '#FFFFFF', text: '#0F172A', muted: '#64748B',
      accent: '#2563EB', accent2: '#38BDF8', border: '#E2E8F0', radius: '10px',
      shadow: '0 4px 12px rgba(15,23,42,0.07)'
    },
    '15': {
      mat: 'mat-arch', tag: 'ARCHITECTURAL', archetype: 'arch-elevation',
      stageBg: '#DFDDD5', cardBg: '#ECEAE4', text: '#1F1D1A', muted: '#6D685F',
      accent: '#1F1D1A', accent2: '#9E9689', border: 'rgba(31,29,26,0.22)', radius: '2px',
      shadow: 'none'
    },
    '16': {
      mat: 'mat-kinetic', tag: 'KINETIC TYPE', archetype: 'kinetic-type',
      stageBg: '#090908', cardBg: '#0D0D0C', text: '#F7F7F2', muted: '#9A9A92',
      accent: '#E5FF3B', accent2: '#FFFFFF', border: 'rgba(229,255,59,0.35)', radius: '4px',
      shadow: '0 14px 30px rgba(0,0,0,0.55)'
    },
    '17': {
      mat: 'mat-magazine', tag: 'LUXURY EDITORIAL', archetype: 'magazine',
      stageBg: '#1D1816', cardBg: '#FBF8F3', text: '#1D1816', muted: '#7A6E66',
      accent: '#6E1D2A', accent2: '#C8A464', border: '#E5DDD0', radius: '2px',
      shadow: '0 18px 40px rgba(0,0,0,0.4)'
    },
    '18': {
      mat: 'mat-mono', tag: 'MONOCHROME', archetype: 'mono-clean',
      stageBg: '#F2F2F2', cardBg: '#FFFFFF', text: '#111111', muted: '#666666',
      accent: '#111111', accent2: '#555555', border: '#D8D8D8', radius: '4px',
      shadow: '0 4px 14px rgba(0,0,0,0.06)'
    },
    '19': {
      mat: 'mat-math-grid', tag: 'MATH GRID', archetype: 'math-coord',
      stageBg: '#0F172A', cardBg: '#162136', text: '#F8FAFC', muted: '#94A3B8',
      accent: '#93C5FD', accent2: '#38BDF8', border: 'rgba(147,197,253,0.3)', radius: '2px',
      shadow: 'none'
    },
    '20': {
      mat: 'mat-highcontrast', tag: 'HIGH CONTRAST', archetype: 'hc-editorial',
      stageBg: '#E6E6E6', cardBg: '#FFFFFF', text: '#0A0A0A', muted: '#333333',
      accent: '#0A0A0A', accent2: '#0A0A0A', border: '#0A0A0A', radius: '0px',
      shadow: '0 0 0 2px #0A0A0A'
    },
    '21': {
      mat: 'mat-blueprint', tag: 'BLUEPRINT HUD', archetype: 'blueprint-hud',
      stageBg: '#07152B', cardBg: 'rgba(9,27,54,0.88)', text: '#E0F2FE', muted: '#7FB2E8',
      accent: '#60A5FA', accent2: '#93C5FD', border: 'rgba(96,165,250,0.52)', radius: '2px',
      shadow: 'inset 0 0 24px rgba(96,165,250,0.14)'
    },
    '22': {
      mat: 'mat-terminal', tag: 'MODERN TERMINAL', archetype: 'terminal',
      stageBg: '#060908', cardBg: '#0C1210', text: '#E6F4EE', muted: '#6E8E81',
      accent: '#34D399', accent2: '#FBBF24', border: '#1E3A30', radius: '10px',
      shadow: '0 16px 34px rgba(0,0,0,0.6)'
    },
    '23': {
      mat: 'mat-cyberpunk', tag: 'CYBERPUNK NEON', archetype: 'cyber-deck',
      stageBg: '#07060D', cardBg: '#0F0D1B', text: '#EEF9FF', muted: '#9992B5',
      accent: '#00E5FF', accent2: '#FF2E97', border: 'rgba(0,229,255,0.55)', radius: '2px',
      shadow: '0 0 24px rgba(0,229,255,0.22), inset 0 0 18px rgba(255,46,151,0.1)'
    },
    '24': {
      mat: 'mat-dotmatrix', tag: 'NOTHING DOT-MATRIX', archetype: 'dot-matrix',
      stageBg: '#121212', cardBg: '#1B1B1B', text: '#F2F2F0', muted: '#9A9A96',
      accent: '#D71921', accent2: '#F2F2F0', border: 'rgba(242,242,240,0.18)', radius: '18px',
      shadow: '0 14px 30px rgba(0,0,0,0.5)'
    },
    '25': {
      mat: 'mat-aerospace', tag: 'AEROSPACE HUD', archetype: 'telemetry',
      stageBg: '#070D17', cardBg: '#0E1726', text: '#E6F2FF', muted: '#8CA3BE',
      accent: '#38BDF8', accent2: '#F59E0B', border: 'rgba(56,189,248,0.3)', radius: '6px',
      shadow: '0 16px 32px rgba(0,0,0,0.55)'
    },
    '26': {
      mat: 'mat-crt', tag: 'RETRO CRT PHOSPHOR', archetype: 'retro-bios',
      stageBg: '#0B0702', cardBg: '#140E05', text: '#FFB000', muted: '#B87A14',
      accent: '#FFB000', accent2: '#FF6A00', border: 'rgba(255,176,0,0.45)', radius: '8px',
      shadow: '0 0 26px rgba(255,176,0,0.18), inset 0 0 24px rgba(255,176,0,0.08)'
    },
    '27': {
      mat: 'mat-hologram', tag: 'OPTICAL HOLOGRAM', archetype: 'holo-pass',
      stageBg: '#070C16', cardBg: 'linear-gradient(135deg, rgba(103,232,249,0.16), rgba(167,139,250,0.16), rgba(52,211,153,0.16))', text: '#F0FDFA', muted: '#A5F3FC',
      accent: '#67E8F9', accent2: '#34D399', border: 'rgba(103,232,249,0.52)', radius: '16px',
      shadow: '0 0 28px rgba(103,232,249,0.24), inset 0 1px 1px rgba(255,255,255,0.45)',
      orbs: ['#22D3EE', '#A78BFA', '#34D399']
    },
    '28': {
      mat: 'mat-clinical', tag: 'CLINICAL MONITOR', archetype: 'ecg-monitor',
      stageBg: '#041414', cardBg: '#08201F', text: '#E6FFFA', muted: '#76B5AE',
      accent: '#2DD4BF', accent2: '#5EEAD4', border: 'rgba(45,212,191,0.34)', radius: '10px',
      shadow: '0 14px 30px rgba(0,0,0,0.48)'
    },
    '29': {
      mat: 'mat-ide', tag: 'LIVE IDE CODE', archetype: 'ide-editor',
      stageBg: '#0D1017', cardBg: '#13161F', text: '#DCE4F7', muted: '#6D7894',
      accent: '#9ECE6A', accent2: '#7AA2F7', border: '#252B3B', radius: '10px',
      shadow: '0 16px 36px rgba(0,0,0,0.55)'
    },
    '30': {
      mat: 'mat-wireframe-luxe', tag: 'WIREFRAME LUXE', archetype: 'wireframe-luxe',
      stageBg: '#100F0D', cardBg: '#161513', text: '#F4EDE0', muted: '#9A8F7E',
      accent: '#C9A45C', accent2: '#B48A3E', border: 'rgba(180,138,62,0.52)', radius: '6px',
      shadow: '0 14px 32px rgba(0,0,0,0.52)'
    },
    '31': {
      mat: 'mat-brutal', tag: 'NEO-BRUTALISM', archetype: 'brutalist',
      stageBg: '#FFE500', cardBg: '#FFF3C4', text: '#0D0D0D', muted: '#333333',
      accent: '#FF6B9D', accent2: '#38E8FF', border: '#0D0D0D', radius: '4px',
      shadow: '6px 6px 0 #0D0D0D'
    },
    '32': {
      mat: 'mat-doodle', tag: 'HAND-DRAWN INK', archetype: 'doodle',
      stageBg: '#FFFBEB', cardBg: '#FFFFFF', text: '#1D2B53', muted: '#5B6275',
      accent: '#FF6B6B', accent2: '#F59E0B', border: '#1D2B53', radius: '18px 6px 20px 8px',
      shadow: '3px 4px 0 rgba(29,43,83,0.18)'
    },
    '33': {
      mat: 'mat-sticker', tag: 'STICKER POP', archetype: 'sticker-pop',
      stageBg: '#082B1E', cardBg: '#FFFDF5', text: '#082B1E', muted: '#3A5A4B',
      accent: '#E0249A', accent2: '#FDE047', border: '#082B1E', radius: '16px',
      shadow: '0 12px 24px rgba(0,0,0,0.35)'
    },
    '34': {
      mat: 'mat-y2k', tag: 'MODERN Y2K CHROME', archetype: 'y2k-chrome',
      stageBg: 'linear-gradient(135deg, #1E1B4B 0%, #581C87 52%, #BE185D 100%)', cardBg: 'linear-gradient(180deg, rgba(248,250,252,0.92) 0%, rgba(203,213,225,0.88) 100%)', text: '#1E1B4B', muted: '#475569',
      accent: '#E622B6', accent2: '#38BDF8', border: '#FFFFFF', radius: '22px',
      shadow: '0 14px 32px rgba(230,34,182,0.34), inset 0 2px 3px #FFFFFF'
    },
    '35': {
      mat: 'mat-comic', tag: 'GRAPHIC COMIC', archetype: 'comic-panel',
      stageBg: '#FFD600', cardBg: '#FFFFFF', text: '#0D0D0D', muted: '#333333',
      accent: '#E62429', accent2: '#0057B8', border: '#0D0D0D', radius: '4px',
      shadow: '5px 5px 0 #0D0D0D'
    },
    '36': {
      mat: 'mat-dark-brutal', tag: 'DARK SWISS BRUTAL', archetype: 'dark-swiss-brutal',
      stageBg: '#050505', cardBg: '#0B0B0B', text: '#F5F5F2', muted: '#999994',
      accent: '#FF3B00', accent2: '#F5F5F2', border: '#F5F5F2', radius: '0px',
      shadow: '5px 5px 0 #FF3B00'
    },
    '37': {
      mat: 'mat-aurora', tag: 'AURORA MESH', archetype: 'aurora-card',
      stageBg: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 48%, #064E3B 100%)', cardBg: 'rgba(255,255,255,0.12)', text: '#F8FAFC', muted: 'rgba(226,232,255,0.8)',
      accent: '#5EEAD4', accent2: '#A78BFA', border: 'rgba(255,255,255,0.24)', radius: '20px',
      shadow: '0 20px 44px rgba(15,23,42,0.45)',
      orbs: ['#5EEAD4', '#818CF8', '#F472B6']
    },
    '38': {
      mat: 'mat-acid', tag: 'ACID GRAPHICS', archetype: 'acid-ticket',
      stageBg: '#070707', cardBg: '#101014', text: '#F8FAFC', muted: '#A1A1AA',
      accent: '#9D00FF', accent2: '#CCFF00', border: '#CCFF00', radius: '4px',
      shadow: '0 0 26px rgba(157,0,255,0.34)'
    },
    '39': {
      mat: 'mat-noir', tag: 'CINEMA NOIR', archetype: 'noir-cinema',
      stageBg: '#090909', cardBg: '#121110', text: '#F2ECE4', muted: '#8E867E',
      accent: '#C81E1E', accent2: '#E04F4F', border: 'rgba(255,255,255,0.14)', radius: '2px',
      shadow: '0 20px 46px rgba(0,0,0,0.72)'
    },
    '40': {
      mat: 'mat-bauhaus', tag: 'BAUHAUS GEOMETRIC', archetype: 'bauhaus',
      stageBg: '#F4F1E8', cardBg: '#FFFFFF', text: '#111111', muted: '#555555',
      accent: '#D62828', accent2: '#1D4E89', border: '#111111', radius: '0px',
      shadow: '4px 4px 0 #111111'
    },
    '41': {
      mat: 'mat-quiet-lux', tag: 'QUIET LUXURY', archetype: 'quiet-atelier',
      stageBg: '#EAE3DA', cardBg: '#F7F3EE', text: '#2C2621', muted: '#867868',
      accent: '#9C856B', accent2: '#C5B7A7', border: 'rgba(156,133,107,0.26)', radius: '8px',
      shadow: '0 10px 26px rgba(44,38,33,0.06)'
    },
    '42': {
      mat: 'mat-fintech', tag: 'FINTECH TRUST', archetype: 'fintech-card',
      stageBg: '#0B2545', cardBg: '#FFFFFF', text: '#0B2545', muted: '#556B85',
      accent: '#0EA5E9', accent2: '#10B981', border: '#DCE6F2', radius: '14px',
      shadow: '0 16px 34px rgba(4,16,36,0.34)'
    },
    '43': {
      mat: 'mat-wellness', tag: 'ORGANIC WELLNESS', archetype: 'wellness-breath',
      stageBg: '#E4ECE3', cardBg: '#F5F9F4', text: '#213429', muted: '#5A7565',
      accent: '#3F6B54', accent2: '#84B097', border: 'rgba(63,107,84,0.18)', radius: '24px',
      shadow: '0 14px 30px rgba(33,52,41,0.09)'
    },
    '44': {
      mat: 'mat-game-hud', tag: 'MODERN GAME HUD', archetype: 'game-hud',
      stageBg: '#070A10', cardBg: '#0E1420', text: '#F0F9FF', muted: '#7D95B2',
      accent: '#22D3EE', accent2: '#FBBF24', border: 'rgba(34,211,238,0.45)', radius: '4px',
      shadow: '0 0 24px rgba(34,211,238,0.2)'
    },
    '45': {
      mat: 'mat-boutique', tag: 'EDITORIAL BOUTIQUE', archetype: 'boutique-item',
      stageBg: '#F5F1EB', cardBg: '#FFFDF8', text: '#1C1917', muted: '#6B655D',
      accent: '#4A1216', accent2: '#D49A3A', border: 'rgba(74,18,22,0.16)', radius: '12px',
      shadow: '0 14px 32px rgba(74,18,22,0.1)'
    },
    '46': {
      mat: 'mat-edtech', tag: 'PLAYFUL EDTECH', archetype: 'edtech',
      stageBg: '#E0F2FE', cardBg: '#FFFFFF', text: '#0C4A6E', muted: '#475569',
      accent: '#22C55E', accent2: '#0284C7', border: '#BAE6FD', radius: '18px',
      shadow: '0 6px 0 #BAE6FD'
    },
    '47': {
      mat: 'mat-arabic-geo', tag: 'NEO-ARABIC GEO', archetype: 'arabic-geo',
      stageBg: '#0B1D33', cardBg: '#122A48', text: '#F8F3E8', muted: '#BFD0E6',
      accent: '#E3BD6B', accent2: '#B8862D', border: 'rgba(227,189,107,0.42)', radius: '12px',
      shadow: '0 18px 36px rgba(0,0,0,0.46), inset 0 0 0 1px rgba(227,189,107,0.22)'
    },
    '48': {
      mat: 'mat-scrolly', tag: 'SCROLLYTELLING', archetype: 'scrolly-rail',
      stageBg: '#18181B', cardBg: '#FFFFFF', text: '#18181B', muted: '#64748B',
      accent: '#C2410C', accent2: '#FB923C', border: '#E4E4E7', radius: '8px',
      shadow: '0 16px 34px rgba(0,0,0,0.34)'
    },
    '49': {
      mat: 'mat-micro-spatial', tag: 'MICRO-SPATIAL 3D', archetype: 'micro-stack',
      stageBg: '#F1F4F9', cardBg: '#FFFFFF', text: '#1E293B', muted: '#64748B',
      accent: '#E85D4A', accent2: '#5D6C8A', border: 'rgba(93,108,138,0.16)', radius: '18px',
      shadow: '0 2px 4px rgba(15,23,42,0.04), 0 12px 24px rgba(15,23,42,0.08), 0 24px 48px rgba(15,23,42,0.06)'
    },
    '50': {
      mat: 'mat-ar-overlay', tag: 'AR TRANSPARENT HUD', archetype: 'ar-overlay',
      stageBg: '#091822', cardBg: 'rgba(255,255,255,0.11)', text: '#F0FDFA', muted: 'rgba(186,230,253,0.82)',
      accent: '#6EE7B7', accent2: '#BAE6FD', border: 'rgba(110,231,183,0.42)', radius: '18px',
      shadow: '0 16px 38px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.32)',
      orbs: ['#10B981', '#0284C7', '#6EE7B7']
    },
    '51': {
      mat: 'mat-herbarium', tag: 'SWISS HERBARIUM', archetype: 'herbarium-card',
      stageBg: '#F5F1E6', cardBg: '#FBF8F0', text: '#1F3327', muted: '#526558',
      accent: '#2D5A3D', accent2: '#8B9D83', border: '#CFC8B4', radius: '2px',
      shadow: '0 10px 24px rgba(31,51,39,0.08)'
    },
    '52': {
      mat: 'mat-amber-crt', tag: 'AMBER CRT', archetype: 'amber-crt-grid',
      stageBg: '#0C0A08', cardBg: '#15110C', text: '#FFB000', muted: '#B87E00',
      accent: '#FFB000', accent2: '#FFCC4D', border: '#4D3710', radius: '0px',
      shadow: '0 0 0 1px rgba(255,176,0,0.28), 0 14px 32px rgba(0,0,0,0.68)'
    },
    '53': {
      mat: 'mat-riso', tag: 'RISOGRAPH ZINE', archetype: 'riso-zine',
      stageBg: '#FAF4EA', cardBg: '#FFFBF3', text: '#1E40AF', muted: '#3B5CC7',
      accent: '#FF4F79', accent2: '#1E40AF', border: '#1E40AF', radius: '4px',
      shadow: '4px 4px 0 #FF4F79'
    },
    '54': {
      mat: 'mat-arch-bp', tag: 'ARCH BLUEPRINT', archetype: 'arch-blueprint',
      stageBg: '#0B2545', cardBg: '#103159', text: '#F1F5F9', muted: '#93C5FD',
      accent: '#7DD3FC', accent2: '#93C5FD', border: 'rgba(147,197,253,0.48)', radius: '2px',
      shadow: '0 12px 28px rgba(2,12,27,0.52), inset 0 0 0 1px rgba(147,197,253,0.18)'
    },
    '55': {
      mat: 'mat-wabi-sabi', tag: 'WABI-SABI PAPER', archetype: 'wabi-sabi-card',
      stageBg: '#F4F0E8', cardBg: '#FAF7F2', text: '#1C1917', muted: '#78716C',
      accent: '#8A5A44', accent2: '#D6CFC2', border: '#D6CFC2', radius: '6px',
      shadow: '0 10px 26px rgba(28,25,23,0.06)'
    },
    '56': {
      mat: 'mat-poster', tag: 'KINETIC POSTER', archetype: 'poster-grid',
      stageBg: '#FFFFFF', cardBg: '#F4F4F5', text: '#09090B', muted: '#52525B',
      accent: '#E11D48', accent2: '#09090B', border: '#09090B', radius: '0px',
      shadow: '4px 4px 0 #09090B'
    },
    '57': {
      mat: 'mat-chrome-y2k', tag: 'LIQUID CHROME Y2K', archetype: 'chrome-pills',
      stageBg: '#0D0B26', cardBg: 'rgba(255,255,255,0.11)', text: '#F1F5F9', muted: '#CBD5E1',
      accent: '#C084FC', accent2: '#E2E8F0', border: 'rgba(226,232,240,0.5)', radius: '999px',
      shadow: '0 16px 36px rgba(0,0,0,0.52), inset 0 1px 1px rgba(255,255,255,0.5)',
      orbs: ['#C084FC', '#38BDF8', '#E2E8F0']
    },
    '58': {
      mat: 'mat-cassette', tag: 'CASSETTE DECK', archetype: 'cassette-deck',
      stageBg: '#2B3038', cardBg: '#373D47', text: '#F3F4F6', muted: '#9CA3AF',
      accent: '#EA580C', accent2: '#F97316', border: '#525B69', radius: '4px',
      shadow: '0 14px 30px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.14)'
    },
    '59': {
      mat: 'mat-newspaper', tag: 'MONO NEWSPAPER', archetype: 'newspaper-cols',
      stageBg: '#F7F5F0', cardBg: '#FFFEFB', text: '#0A0A0A', muted: '#404040',
      accent: '#0A0A0A', accent2: '#404040', border: '#1F1F1F', radius: '0px',
      shadow: '0 6px 18px rgba(0,0,0,0.08)'
    },
    '60': {
      mat: 'mat-deep-sea', tag: 'DEEP SEA GLOW', archetype: 'deep-sea-sonar',
      stageBg: '#020617', cardBg: 'rgba(11,17,32,0.92)', text: '#E2E8F0', muted: '#94A3B8',
      accent: '#06B6D4', accent2: '#7C3AED', border: 'rgba(6,182,212,0.38)', radius: '14px',
      shadow: '0 16px 38px rgba(2,6,23,0.78), 0 0 24px rgba(6,182,212,0.14)',
      orbs: ['#06B6D4', '#7C3AED']
    }
  };

  function getProfile(st) {
    const p = PROFILES[st.num];
    if (p) return p;
    return {
      mat: 'mat-flat',
      tag: (st.familyEn || 'SPECIMEN').toUpperCase(),
      archetype: 'progress-card',
      stageBg: st.colors?.bg || '#111622',
      cardBg: st.colors?.surface || '#1B2233',
      text: contrastInk(st.colors?.surface || '#1B2233'),
      muted: '#94A3B8',
      accent: st.colors?.accent || '#38F2D6',
      accent2: st.colors?.border || '#F5B971',
      border: st.colors?.border || 'rgba(255,255,255,0.16)',
      radius: st.radius || '12px',
      shadow: '0 12px 28px rgba(0,0,0,0.3)'
    };
  }

  function buildCssTokens(st, p) {
    return `:root {
  /* Specimen #${st.num} — ${st.nameEn} (${p.tag}) */
  --bg: ${p.stageBg};
  --surface: ${p.cardBg};
  --ink: ${p.text};
  --muted: ${p.muted};
  --accent: ${p.accent};
  --accent-secondary: ${p.accent2};
  --border: ${p.border};
  --radius: ${p.radius};
  --elevation: ${p.shadow};
}`;
  }

  function renderOrbBackdrop(orbs) {
    if (!orbs || !orbs.length) return '';
    return `
      <span class="sp-orb sp-orb-1" style="background:${orbs[0]};" aria-hidden="true"></span>
      <span class="sp-orb sp-orb-2" style="background:${orbs[1] || orbs[0]};" aria-hidden="true"></span>
      <span class="sp-orb sp-orb-3" style="background:${orbs[2] || orbs[0]};" aria-hidden="true"></span>
    `;
  }

  /* ========================================================================
     Interactive Mini UI Component Renderer by Archetype
     ======================================================================== */

  function renderArchetypeBody(st, p, lang = 'ar') {
    const isEn = lang === 'en';
    const t = (ar, en) => (isEn ? en : ar);
    const btnInk = contrastInk(p.accent);
    const num = esc(st.num);
    const titleAr = esc(isEn ? st.nameEn : st.nameAr);

    switch (p.archetype) {
      case 'clay-control':
        return `
          <div class="sp-top">
            <span class="sp-pill-clay mono">#${num} · CLAY 3D</span>
            <button type="button" class="sp-switch" role="switch" aria-checked="true" data-sp-toggle>
              <span class="sp-switch-knob"></span>
            </button>
          </div>
          <div class="sp-title">${titleAr}</div>
          <div class="sp-clay-meter">
            <span class="sp-clay-fill" style="width:74%;"></span>
          </div>
          <div class="sp-actions">
            <button type="button" class="sp-btn sp-btn-clay" data-sp-ping="${t('تم ضغط زر الصلصال ثلاثي الأبعاد', '3D clay button pressed')}" style="background:${p.accent};color:${btnInk};">${t('تفعيل الطبقة', 'Activate Layer')}</button>
            <button type="button" class="sp-btn sp-btn-clay-alt" data-sp-ping="${t('تم اختبار الظل الداخلي', 'Inner shadow tested')}" style="background:${p.accent2};color:${contrastInk(p.accent2)};">${t('معاينة', 'Preview')}</button>
          </div>
        `;

      case 'toggle-control':
        return `
          <div class="sp-top">
            <span class="sp-tag mono">#${num} · ${esc(p.tag)}</span>
            <button type="button" class="sp-switch sp-switch-neu" role="switch" aria-checked="true" data-sp-toggle>
              <span class="sp-switch-knob"></span>
            </button>
          </div>
          <div class="sp-title">${titleAr}</div>
          <div class="sp-neu-row">
            <span class="sp-sub" data-sp-state>${t('الحالة: مفعّل · 68%', 'Status: Active · 68%')}</span>
            <span class="sp-neu-pill mono">SOFT UI</span>
          </div>
          <div class="sp-actions">
            <button type="button" class="sp-btn sp-btn-neu" data-sp-ping="${t('استجابة فيزيائية ناعمة', 'Soft tactile feedback')}" style="color:${p.accent};">${t('تشغيل الوضع', 'Enable Mode')}</button>
            <button type="button" class="sp-btn sp-btn-neu-inset" data-sp-ping="${t('ضغطة غائرة', 'Recessed press')}">${t('ضبط', 'Adjust')}</button>
          </div>
        `;

      case 'linear-cmd':
        return `
          <div class="sp-linear-bar">
            <span class="sp-linear-dot" style="background:${p.accent};"></span>
            <span class="mono" style="font-size:0.68rem;opacity:0.85;">AGY-${num} · In Progress</span>
            <kbd class="sp-kbd mono">⌘K</kbd>
          </div>
          <div class="sp-title" style="font-size:0.98rem;">${titleAr}</div>
          <div class="sp-linear-list">
            <button type="button" class="sp-linear-row is-active" data-sp-ping="${t('تم تحديد أمر ⌘K', '⌘K command selected')}">
              <span>${t('تفعيل نظام الحدود الشعرية', 'Enable hairline borders')} <span class="mono">1px</span></span>
              <span class="mono" style="color:${p.accent};">↵</span>
            </button>
            <button type="button" class="sp-linear-row" data-sp-ping="${t('تم نسخ الاختصار', 'Shortcut copied')}">
              <span>${t('مزامنة المتغيرات السريعة', 'Sync design tokens')}</span>
              <span class="mono" style="opacity:0.6;">⇧P</span>
            </button>
          </div>
        `;

      case 'spatial-media':
        return `
          <div class="sp-top">
            <span class="sp-glass-chip mono">#${num} · ${esc(p.tag)}</span>
            <button type="button" class="sp-switch" role="switch" aria-checked="true" data-sp-toggle>
              <span class="sp-switch-knob"></span>
            </button>
          </div>
          <div class="sp-title">${titleAr}</div>
          <div class="sp-media-bar">
            <button type="button" class="sp-play-btn" data-sp-play aria-pressed="false" style="background:${p.accent};color:${btnInk};">▶</button>
            <div class="sp-wave-track"><span class="sp-wave-fill" style="background:linear-gradient(90deg,${p.accent},${p.accent2});"></span></div>
            <span class="mono" style="font-size:0.66rem;opacity:0.85;">01:42</span>
          </div>
        `;

      case 'hardware':
        return `
          <div class="sp-top">
            <span class="sp-hw-led-wrap mono"><i class="sp-led" style="background:${p.accent};box-shadow:0 0 8px ${p.accent};"></i>UNIT-${num}</span>
            <span class="sp-screw" aria-hidden="true"></span>
          </div>
          <div class="sp-hw-body">
            <div>
              <div class="sp-title" style="margin-bottom:2px;">${titleAr}</div>
              <span class="sp-sub mono" data-sp-state>GAIN +4.2 dB</span>
            </div>
            <button type="button" class="sp-knob" data-sp-knob title="${t('تدوير القرص الفيزيائي', 'Rotate physical dial')}" aria-label="${t('تدوير القرص', 'Rotate dial')}">
              <span class="sp-knob-mark" style="background:${p.accent};"></span>
            </button>
          </div>
          <div class="sp-actions">
            <button type="button" class="sp-btn sp-btn-keycap" data-sp-ping="${t('نقرة مفتاح فيزيائي', 'Tactile keycap press')}" style="background:${p.accent};color:${btnInk};">PRESS</button>
            <button type="button" class="sp-btn sp-btn-keycap-sec" data-sp-ping="${t('تبديل القناة', 'Channel switched')}">CH-02</button>
          </div>
        `;

      case 'zen-editorial':
        return `
          <div class="sp-zen-head">
            <span class="sp-hanko mono" style="border-color:${p.accent};color:${p.accent};">${num}</span>
            <span class="sp-sub mono">${esc(p.tag)}</span>
          </div>
          <div class="sp-title" style="font-weight:700;letter-spacing:0;">${titleAr}</div>
          <p class="sp-zen-quote">${t('مساحة هادئة، نسيج ورقي ناعم، وإيقاع طباعي يتنفس بلا ضجيج.', 'Calm space, soft paper grain, and breathable typography.')}</p>
          <div class="sp-zen-foot">
            <span class="mono" style="font-size:0.64rem;opacity:0.7;">RATIO 1:1.618</span>
            <button type="button" class="sp-link-btn" data-sp-ping="${t('معاينة الورق الهادئ', 'Calm paper preview')}" style="color:${p.accent};">${t('قراءة النموذج ←', 'Read specimen →')}</button>
          </div>
        `;

      case 'metal-gauge':
        return `
          <div class="sp-top">
            <span class="sp-tag mono">TITANIUM // #${num}</span>
            <span class="mono" style="font-size:0.66rem;color:${p.accent};">GRADE 5</span>
          </div>
          <div class="sp-title">${titleAr}</div>
          <div class="sp-metal-bars">
            <span style="height:44%;"></span><span style="height:72%;"></span><span style="height:92%;background:${p.accent};"></span><span style="height:64%;"></span><span style="height:80%;"></span>
          </div>
          <div class="sp-actions">
            <button type="button" class="sp-btn sp-btn-metal" data-sp-ping="${t('معايرة السطح المعدني', 'Metal surface calibrated')}">${t('معايرة الأداء', 'Calibrate')}</button>
            <button type="button" class="sp-switch" role="switch" aria-checked="true" data-sp-toggle><span class="sp-switch-knob"></span></button>
          </div>
        `;

      case 'leather-atelier':
        return `
          <div class="sp-leather-band">
            <span class="mono" style="color:${p.accent};font-size:0.66rem;letter-spacing:0.12em;">ATELIER EDITION · NO.${num}</span>
            <span style="color:${p.accent};">✦</span>
          </div>
          <div class="sp-leather-inner">
            <div class="sp-title">${titleAr}</div>
            <p class="sp-sub" style="margin:4px 0 10px;">${t('ورق قطني فاخر مع شريط جلدي مطرّز بخطوط ذهبية دقيقة.', 'Fine cotton paper wrapped in stitched leather with gold trim.')}</p>
            <button type="button" class="sp-btn" data-sp-ping="${t('حجز نسخة المرسم', 'Atelier edition selected')}" style="background:${p.accent2};color:#F8F3EA;border:1px solid ${p.accent};">${t('فتح الملف الفاخر', 'Open Edition')}</button>
          </div>
        `;

      case 'swiss-grid':
        return `
          <div class="sp-swiss-grid">
            <div class="sp-swiss-num mono" style="color:${p.accent};">${num}</div>
            <div class="sp-swiss-meta">
              <span class="mono" style="font-size:0.62rem;opacity:0.75;">GRID // 12-COL</span>
              <div class="sp-title" style="font-size:1.05rem;">${titleAr}</div>
              <div class="sp-swiss-rule" style="background:${p.accent};"></div>
              <button type="button" class="sp-btn" data-sp-ping="${t('تبديل المحاذاة السويسرية', 'Swiss alignment toggled')}" style="background:${p.accent};color:${btnInk};border-radius:0;margin-top:8px;">${t('استعراض الشبكة →', 'View Grid →')}</button>
            </div>
          </div>
        `;

      case 'bento-mini':
        return `
          <div class="sp-bento-mini">
            <div class="sp-bm-tile sp-bm-main" style="background:${p.accent};color:${btnInk};">
              <span class="mono" style="font-size:0.6rem;opacity:0.78;">#${num}</span>
              <strong style="font-size:1.25rem;line-height:1;">98.4%</strong>
              <span style="font-size:0.68rem;">${titleAr}</span>
            </div>
            <div class="sp-bm-col">
              <div class="sp-bm-tile" style="border:1px solid ${p.border};">
                <span class="mono" style="font-size:0.6rem;opacity:0.7;">ACTIVE</span>
                <strong class="mono" style="font-size:0.9rem;">12.4K</strong>
              </div>
              <button type="button" class="sp-bm-tile sp-bm-btn" data-sp-ping="${t('تفاعل بطاقة البنتو', 'Bento tile interaction')}" style="background:${p.accent2};color:${contrastInk(p.accent2)};">${t('فتح الكتلة ↗', 'Open Tile ↗')}</button>
            </div>
          </div>
        `;

      case 'terminal':
        return `
          <div class="sp-term-head">
            <span class="sp-term-dots"><i></i><i></i><i></i></span>
            <span class="mono" style="font-size:0.64rem;opacity:0.75;">agentry@${num}:~</span>
          </div>
          <div class="sp-term-code mono" dir="ltr">
            <div><span style="color:${p.accent};">$</span> agentry init --style=${num}</div>
            <div style="opacity:0.78;">✓ tokens loaded · zero bloat (12ms)</div>
            <div><span style="color:${p.accent};">$</span> <span data-sp-state>ready</span><span class="sp-caret" style="background:${p.accent};"></span></div>
          </div>
          <div class="sp-actions" style="margin-top:8px;">
            <button type="button" class="sp-btn mono" data-sp-ping="${t('تم تنفيذ الأمر بنجاح ✓', 'Command executed ✓')}" style="background:${p.accent};color:${btnInk};font-size:0.7rem;">RUN SCRIPT ↵</button>
          </div>
        `;

      case 'telemetry':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.64rem;color:${p.accent};">SYS-${num} // TELEMETRY</span>
            <span class="mono" style="font-size:0.62rem;opacity:0.8;">LOCKED ●</span>
          </div>
          <div class="sp-title" style="font-size:0.96rem;">${titleAr}</div>
          <div class="sp-tel-grid mono">
            <div><span>ALT</span><strong>412km</strong></div>
            <div><span>VEL</span><strong style="color:${p.accent};">7.66</strong></div>
            <div><span>SIG</span><strong>99%</strong></div>
          </div>
          <div class="sp-progress"><span style="width:78%;background:${p.accent};"></span></div>
        `;

      case 'dot-matrix':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.66rem;letter-spacing:0.16em;">OS // ${num}</span>
            <span class="sp-rec-dot" style="background:${p.accent};"></span>
          </div>
          <div class="sp-dot-display mono" dir="ltr">21:48 · 84%</div>
          <div class="sp-title" style="font-size:0.92rem;">${titleAr}</div>
          <div class="sp-actions" style="margin-top:6px;">
            <button type="button" class="sp-btn mono" data-sp-ping="${t('نبضة Dot-Matrix', 'Dot-Matrix pulse')}" style="background:${p.accent};color:#FFFFFF;border-radius:999px;">GLYPH PULSE</button>
            <button type="button" class="sp-switch" role="switch" aria-checked="true" data-sp-toggle><span class="sp-switch-knob"></span></button>
          </div>
        `;

      case 'ecg-monitor':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.64rem;color:${p.accent};">LAB-MONITOR #${num}</span>
            <span class="mono" style="font-size:0.86rem;font-weight:700;color:${p.accent};">72 BPM</span>
          </div>
          <svg class="sp-ecg-svg" viewBox="0 0 260 46" fill="none" aria-hidden="true">
            <path d="M0 24 H52 L64 24 L72 8 L82 40 L92 16 L100 24 H158 L168 24 L176 10 L185 38 L194 18 L202 24 H260" stroke="${p.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="sp-top" style="margin-top:4px;">
            <span style="font-size:0.8rem;font-weight:700;">${titleAr}</span>
            <span class="mono" style="font-size:0.64rem;color:${p.accent2};">SpO₂ 99%</span>
          </div>
        `;

      case 'ide-editor':
        return `
          <div class="sp-ide-tabs mono" dir="ltr">
            <span class="is-active" style="border-top:2px solid ${p.accent};">tokens.css</span>
            <span>theme.ts</span>
          </div>
          <div class="sp-term-code mono" dir="ltr" style="padding:8px 10px;">
            <div><span style="opacity:0.45;">01</span> <span style="color:${p.accent2};">const</span> style = <span style="color:${p.accent};">"#${num}"</span>;</div>
            <div><span style="opacity:0.45;">02</span> <span style="color:${p.accent2};">export</span> <span style="color:#FBBF24;">render</span>(style);</div>
          </div>
        `;

      case 'brutalist':
        return `
          <div class="sp-top">
            <span class="sp-brutal-tag mono" style="background:${p.accent2};color:#0D0D0D;">#${num} RAW</span>
            <span class="mono" style="font-weight:800;font-size:0.72rem;">3PX INK</span>
          </div>
          <div class="sp-title" style="font-weight:900;">${titleAr}</div>
          <div class="sp-actions" style="margin-top:8px;">
            <button type="button" class="sp-btn sp-btn-brutal" data-sp-ping="${t('ضغطة وحشية حادة!', 'Sharp brutalist press!')}" style="background:${p.accent};color:#0D0D0D;">${t('اضغط بقوة!', 'Hit Hard!')}</button>
            <button type="button" class="sp-btn sp-btn-brutal" data-sp-ping="${t('تبديل التباين', 'Contrast toggled')}" style="background:#FFFFFF;color:#0D0D0D;">${t('تبديل', 'Toggle')}</button>
          </div>
        `;

      case 'doodle':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.66rem;color:${p.accent};font-weight:700;">SKETCH #${num}</span>
            <span style="font-size:0.8rem;">✎</span>
          </div>
          <div class="sp-title">${titleAr} <span class="sp-marker-underline" style="background:${p.accent2};">${t('حيّ', 'Live')}</span></div>
          <div class="sp-actions" style="margin-top:8px;">
            <button type="button" class="sp-btn sp-btn-doodle" data-sp-ping="${t('رسم يدوي تفاعلي', 'Hand-drawn interaction')}" style="background:${p.accent};color:#FFFFFF;">${t('جرّب الرسم ↗', 'Try Sketch ↗')}</button>
          </div>
        `;

      case 'sticker-pop':
        return `
          <div class="sp-sticker-row">
            <span class="sp-sticker-badge mono" style="background:${p.accent2};color:#082B1E;">NEW #${num}</span>
            <span class="sp-sticker-badge mono" style="background:${p.accent};color:#FFFFFF;transform:rotate(4deg);">POP!</span>
          </div>
          <div class="sp-title">${titleAr}</div>
          <button type="button" class="sp-btn sp-btn-brutal" data-sp-ping="${t('ملصق تفاعلي!', 'Sticker applied!')}" style="background:${p.accent};color:#FFFFFF;border-radius:999px;margin-top:8px;">${t('إلصاق النمط ★', 'Stick It ★')}</button>
        `;

      case 'y2k-chrome':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.66rem;color:${p.accent};font-weight:800;">✦ Y2K // ${num}</span>
            <span class="mono" style="font-size:0.66rem;">CHROME.OS</span>
          </div>
          <div class="sp-title" style="font-weight:900;">${titleAr}</div>
          <div class="sp-actions" style="margin-top:8px;">
            <button type="button" class="sp-btn sp-btn-y2k" data-sp-ping="${t('لمعان كروم Y2K', 'Y2K chrome shimmer')}" style="background:linear-gradient(180deg,#FF8CE8 0%,${p.accent} 100%);color:#FFFFFF;">✦ LAUNCH</button>
            <button type="button" class="sp-switch" role="switch" aria-checked="true" data-sp-toggle><span class="sp-switch-knob"></span></button>
          </div>
        `;

      case 'kinetic-type':
        return `
          <div class="sp-kinetic-word mono" style="color:${p.accent};">STYLE ${num}</div>
          <div class="sp-title" style="font-size:1.05rem;">${titleAr}</div>
          <div class="sp-actions" style="margin-top:8px;">
            <button type="button" class="sp-btn mono" data-sp-ping="${t('نبضة تايبوغرافية', 'Typographic pulse')}" style="background:${p.accent};color:${btnInk};border-radius:2px;">ACTIVATE →</button>
          </div>
        `;

      case 'bauhaus':
        return `
          <div class="sp-bauhaus-wrap">
            <div class="sp-bauhaus-shapes" aria-hidden="true">
              <i class="bh-circle" style="background:${p.accent};"></i>
              <i class="bh-bar" style="background:${p.accent2};"></i>
              <i class="bh-tri"></i>
            </div>
            <div>
              <span class="mono" style="font-size:0.62rem;font-weight:700;">BAUHAUS // ${num}</span>
              <div class="sp-title" style="font-size:1rem;">${titleAr}</div>
              <button type="button" class="sp-btn" data-sp-ping="${t('توازن هندسي', 'Geometric balance')}" style="background:#111111;color:#FFFFFF;border-radius:0;margin-top:6px;">${t('تشكيل', 'Compose')}</button>
            </div>
          </div>
        `;

      case 'fintech-card':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.64rem;color:${p.muted};">VERIFIED · #${num}</span>
            <span class="mono" style="font-size:0.68rem;color:${p.accent2};font-weight:700;">+14.2%</span>
          </div>
          <div class="mono" dir="ltr" style="font-size:1.35rem;font-weight:800;text-align:start;">$48,920.00</div>
          <div class="sp-sub" style="margin-bottom:8px;">${titleAr}</div>
          <div class="sp-actions">
            <button type="button" class="sp-btn" data-sp-ping="${t('تحويل فوري آمن', 'Instant transfer ready')}" style="background:#0B2545;color:#FFFFFF;">${t('تحويل فوري', 'Send Now')}</button>
            <button type="button" class="sp-switch" role="switch" aria-checked="true" data-sp-toggle><span class="sp-switch-knob"></span></button>
          </div>
        `;

      case 'game-hud':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.66rem;color:${p.accent2};font-weight:700;">LVL 42 · #${num}</span>
            <span class="mono" style="font-size:0.64rem;color:${p.accent};">SHIELD 92%</span>
          </div>
          <div class="sp-title" style="font-size:0.96rem;">${titleAr}</div>
          <div class="sp-game-segs"><i style="background:${p.accent};"></i><i style="background:${p.accent};"></i><i style="background:${p.accent};"></i><i style="background:${p.accent};"></i><i style="opacity:0.2;background:${p.accent};"></i></div>
          <button type="button" class="sp-btn mono" data-sp-ping="${t('تم شحن الدرع!', 'Shield charged!')}" style="background:${p.accent};color:#070A10;margin-top:8px;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);">ENGAGE</button>
        `;

      case 'edtech':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.68rem;color:${p.accent2};font-weight:800;">★ STREAK 12</span>
            <span class="mono" style="font-size:0.66rem;color:${p.accent};font-weight:800;">+25 XP</span>
          </div>
          <div class="sp-title">${titleAr}</div>
          <div class="sp-progress" style="height:10px;border-radius:999px;background:#E0F2FE;"><span style="width:76%;background:${p.accent};border-radius:999px;"></span></div>
          <button type="button" class="sp-btn sp-btn-edtech" data-sp-ping="${t('إجابة ممتازة +25 XP!', 'Great answer +25 XP!')}" style="background:${p.accent};color:#FFFFFF;margin-top:8px;">${t('متابعة الدرس ✓', 'Continue Lesson ✓')}</button>
        `;

      case 'arabic-geo':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.66rem;color:${p.accent};">✦ ${t('نمط #', 'Style #')}${num}</span>
            <span class="mono" style="font-size:0.62rem;color:${p.muted};">ANDALUSIAN GEO</span>
          </div>
          <div class="sp-title" style="color:${p.accent};">${titleAr}</div>
          <p class="sp-sub" style="margin:4px 0 10px;">${t('زخرفة هندسية ثمانية مع توازن معاصر بين النيلي والذهب العتيق.', 'Eightfold geometric pattern balancing deep navy and antique gold.')}</p>
          <div class="sp-actions">
            <button type="button" class="sp-btn" data-sp-ping="${t('تم تفعيل الزخرفة الهندسية', 'Geometric motif enabled')}" style="background:${p.accent};color:#0B1D33;">${t('استعراض الإرث', 'Explore Motif')}</button>
            <button type="button" class="sp-btn" data-sp-ping="${t('تبديل النمط الذهبي', 'Gold accent toggled')}" style="background:transparent;color:${p.accent};border:1px solid ${p.accent};">${t('تفاصيل', 'Details')}</button>
          </div>
        `;

      case 'ar-overlay':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.64rem;color:${p.accent};">◎ AR LOCK · 2.4m</span>
            <span class="mono" style="font-size:0.62rem;opacity:0.8;">#${num}</span>
          </div>
          <div class="sp-title">${titleAr}</div>
          <div class="sp-actions" style="margin-top:8px;">
            <button type="button" class="sp-btn" data-sp-ping="${t('تثبيت الطبقة في الفضاء', 'Layer anchored in space')}" style="background:${p.accent};color:#06211A;">${t('تثبيت في الفضاء', 'Anchor Layer')}</button>
            <button type="button" class="sp-switch" role="switch" aria-checked="true" data-sp-toggle><span class="sp-switch-knob"></span></button>
          </div>
        `;

      case 'slider-panel':
        return `
          <div class="sp-top">
            <span class="sp-tag mono">#${num} · ${esc(p.tag)}</span>
            <span class="mono" style="font-size:0.68rem;color:${p.accent};font-weight:700;" data-sp-val>72%</span>
          </div>
          <div class="sp-title">${titleAr}</div>
          <input type="range" class="sp-range" min="10" max="100" value="72" style="accent-color:${p.accent};" data-sp-range aria-label="${t('معاينة المنزلق', 'Preview slider')}" />
          <div class="sp-actions">
            <button type="button" class="sp-btn" data-sp-ping="${t('تم ضبط الإيقاع السطحي', 'Surface rhythm updated')}" style="background:${p.accent};color:${btnInk};">${t('تطبيق التوازن', 'Apply Balance')}</button>
          </div>
        `;

      case 'magazine':
        return `
          <div class="sp-mag-rule" style="border-color:${p.accent};">
            <span class="mono" style="font-size:0.62rem;color:${p.accent};">ISSUE NO.${num}</span>
            <span class="mono" style="font-size:0.62rem;opacity:0.7;">EDITORIAL</span>
          </div>
          <div class="sp-title" style="font-size:1.12rem;margin-top:6px;">${titleAr}</div>
          <p class="sp-sub" style="margin:4px 0 10px;">${t('تباين تحريري مقصود، نسب طباعية فاخرة، وتفاصيل مقنّنة.', 'Intentional editorial contrast, refined ratios, and crisp rules.')}</p>
          <button type="button" class="sp-btn" data-sp-ping="${t('فتح العدد التحريري', 'Editorial issue opened')}" style="background:${p.accent};color:${btnInk};">${t('اقرأ العدد ↗', 'Read Issue ↗')}</button>
        `;

      case 'mono-clean':
        return `
          <div class="sp-top">
            <span class="mono" style="font-size:0.62rem;letter-spacing:0.12em;">MONO // #${num}</span>
            <span class="mono" style="font-size:0.62rem;opacity:0.6;">B&amp;W ONLY</span>
          </div>
          <div class="sp-mono-list">
            <div class="sp-mono-row">
              <span>Grid Precision</span>
              <button type="button" class="sp-mono-switch" role="switch" aria-checked="true" data-sp-toggle><span></span></button>
            </div>
            <div class="sp-mono-row">
              <span>Zero Hue Mode</span>
              <button type="button" class="sp-mono-switch" role="switch" aria-checked="false" data-sp-toggle><span></span></button>
            </div>
          </div>
        `;

      case 'blueprint-hud':
        return `
          <div class="sp-bp-hud">
            <span class="sp-bp-corner tl"></span><span class="sp-bp-corner tr"></span>
            <span class="sp-bp-corner bl"></span><span class="sp-bp-corner br"></span>
            <div class="sp-top">
              <span class="mono" style="font-size:0.62rem;color:${p.accent};">HUD-${num} // LOCK</span>
              <span class="mono" style="font-size:0.62rem;opacity:0.85;">X:120 Y:48</span>
            </div>
            <div class="sp-bp-reticle" aria-hidden="true">
              <span class="sp-bp-ring"></span>
              <i class="sp-bp-h"></i><i class="sp-bp-v"></i>
              <span class="sp-bp-coord mono">0.42mm</span>
            </div>
            <div class="sp-top">
              <span style="font-size:0.82rem;font-weight:700;">${titleAr}</span>
              <span class="mono" style="font-size:0.6rem;color:${p.accent};">SCALE 1:20</span>
            </div>
          </div>
        `;

      case 'cyber-deck':
        return `
          <div class="sp-cyber-frame">
            <div class="sp-top">
              <span class="mono" style="font-size:0.62rem;color:${p.accent};">NETRUNNER // ${num}</span>
              <span class="sp-cyber-badge mono" style="background:${p.accent2};color:#07060D;">LIVE</span>
            </div>
            <div class="sp-title" style="font-size:0.98rem;">${titleAr}</div>
            <div class="sp-cyber-bars mono">
              <div class="sp-cyber-row"><span>UPLINK</span><div><i style="width:86%;background:${p.accent};"></i></div></div>
              <div class="sp-cyber-row"><span>SYNC</span><div><i style="width:64%;background:${p.accent2};"></i></div></div>
            </div>
          </div>
        `;

      case 'herbarium-card':
        return `
          <div class="sp-herb-card">
            <div class="sp-herb-head mono">
              <span>PLATE NO. ${num}</span>
              <span>FLORA ARCHIVE</span>
            </div>
            <div class="sp-herb-body">
              <svg class="sp-herb-svg" viewBox="0 0 42 54" fill="none" aria-hidden="true">
                <path d="M21 52V10" stroke="${p.accent}" stroke-width="1.3"/>
                <path d="M21 36C12 34 9 25 14 21C18 18 21 24 21 36Z" stroke="${p.accent}" stroke-width="1.2"/>
                <path d="M21 28C30 26 33 17 28 13C24 10 21 16 21 28Z" stroke="${p.accent}" stroke-width="1.2"/>
                <circle cx="21" cy="7" r="3" stroke="${p.accent}" stroke-width="1.2"/>
              </svg>
              <div>
                <div class="sp-herb-latin">Specimen Botanica</div>
                <div class="sp-title" style="font-size:0.96rem;margin:2px 0;">${titleAr}</div>
                <span class="mono" style="font-size:0.6rem;color:${p.muted};">INDEX 051 · ARCHIVAL CREAM</span>
              </div>
            </div>
          </div>
        `;

      case 'amber-crt-grid':
        return `
          <div class="sp-acrt-wrap mono" dir="ltr">
            <div class="sp-acrt-head">
              <span>TERM-52 // PHOSPHOR</span>
              <span>80×24</span>
            </div>
            <div class="sp-acrt-grid">
              <div><span>MEM</span><strong>64K</strong></div>
              <div><span>CPU</span><strong>4.77</strong></div>
              <div><span>HEX</span><strong>0xB0</strong></div>
            </div>
            <div class="sp-acrt-line">&gt; READY_<span class="sp-acrt-cur"></span></div>
          </div>
        `;

      case 'riso-zine':
        return `
          <div class="sp-riso-stage">
            <span class="sp-riso-blob" aria-hidden="true"></span>
            <div class="sp-riso-card">
              <span class="sp-riso-tag mono">ZINE #${num} · DUOTONE</span>
              <div class="sp-riso-headline">${titleAr}</div>
              <div class="sp-riso-foot mono">
                <span>COBALT + CORAL</span>
                <span>OFFSET PRINT</span>
              </div>
            </div>
          </div>
        `;

      case 'arch-blueprint':
        return `
          <div class="sp-abp-wrap mono" dir="ltr">
            <div class="sp-abp-top">
              <span>PLAN // #${num}</span>
              <span>N ▲</span>
            </div>
            <div class="sp-abp-box">
              <span class="sp-abp-dim-top">← 12.4m →</span>
              <div class="sp-abp-room">
                <span>STUDIO A</span>
                <span class="sp-abp-dim-side">8.0m</span>
              </div>
            </div>
            <div class="sp-abp-foot">
              <span>${titleAr}</span>
              <span>SCALE 1:50</span>
            </div>
          </div>
        `;

      case 'wabi-sabi-card':
        return `
          <div class="sp-wabi-wrap">
            <div class="sp-wabi-bar" style="background:${p.accent};"></div>
            <div class="sp-wabi-content">
              <span class="mono" style="font-size:0.6rem;color:${p.muted};letter-spacing:0.14em;">WABI · ${num}</span>
              <div class="sp-title" style="font-size:1.02rem;margin:6px 0 4px;">${titleAr}</div>
              <p class="sp-sub" style="margin:0;line-height:1.6;">${t('هدوء الورق الطبيعي وفراغ تنفّس دافئ.', 'Quiet natural paper and warm breathable space.')}</p>
            </div>
          </div>
        `;

      case 'poster-grid':
        return `
          <div class="sp-poster-wrap">
            <div class="sp-poster-top mono">
              <span>POSTER / ${num}</span>
              <span style="color:${p.accent};">2027</span>
            </div>
            <div class="sp-poster-display" dir="ltr">TYPE<span style="color:${p.accent};">.</span></div>
            <div class="sp-poster-foot">
              <span>${titleAr}</span>
              <span class="mono" style="color:${p.accent};">→</span>
            </div>
          </div>
        `;

      case 'chrome-pills':
        return `
          <div class="sp-chrome-wrap">
            <div class="sp-top">
              <span class="sp-chrome-pill mono">CHROME // ${num}</span>
              <span class="sp-chrome-pill is-accent mono">Y2K ✦</span>
            </div>
            <div class="sp-chrome-title">${titleAr}</div>
            <div class="sp-chrome-bar">
              <span class="sp-chrome-dot"></span>
              <span class="mono" style="font-size:0.62rem;">LIQUID SPECULAR</span>
            </div>
          </div>
        `;

      case 'cassette-deck':
        return `
          <div class="sp-deck-wrap">
            <div class="sp-deck-head mono" dir="ltr">
              <span>DECK-${num}</span>
              <span class="sp-deck-vu">
                <i style="height:45%;"></i><i style="height:82%;background:${p.accent};"></i><i style="height:66%;"></i><i style="height:95%;background:${p.accent};"></i><i style="height:50%;"></i>
              </span>
              <span>VU +2dB</span>
            </div>
            <div class="sp-deck-window">
              <span class="sp-reel" data-sp-reel><i></i></span>
              <span class="sp-tape-strip" aria-hidden="true"></span>
              <span class="sp-reel" data-sp-reel><i></i></span>
            </div>
            <div class="sp-deck-keys mono" dir="ltr">
              <button type="button" data-sp-ping="${t('إرجاع الشريط', 'Rewind tape')}">◄◄</button>
              <button type="button" class="is-play" data-sp-play aria-pressed="false" style="background:${p.accent};color:#FFF;">▶</button>
              <button type="button" data-sp-ping="${t('إيقاف الشريط', 'Stop tape')}">■</button>
            </div>
          </div>
        `;

      case 'newspaper-cols':
        return `
          <div class="sp-news-wrap">
            <div class="sp-news-mast mono">
              <span>VOL. LX · NO.${num}</span>
              <span>DAILY EDITION</span>
            </div>
            <div class="sp-news-headline">${titleAr}</div>
            <div class="sp-news-cols">
              <div><i style="width:100%;"></i><i style="width:92%;"></i><i style="width:76%;"></i></div>
              <div><i style="width:100%;"></i><i style="width:86%;"></i><i style="width:68%;"></i></div>
            </div>
          </div>
        `;

      case 'deep-sea-sonar':
        return `
          <div class="sp-sea-wrap">
            <div class="sp-top">
              <span class="mono" style="font-size:0.62rem;color:${p.accent};">DEPTH 3,840m</span>
              <span class="mono" style="font-size:0.62rem;color:${p.accent2};">● BIO-LINK</span>
            </div>
            <div class="sp-sea-nodes" aria-hidden="true">
              <span class="sp-sea-dot d1" style="background:${p.accent};box-shadow:0 0 12px ${p.accent};"></span>
              <span class="sp-sea-dot d2" style="background:${p.accent2};box-shadow:0 0 14px ${p.accent2};"></span>
              <span class="sp-sea-dot d3" style="background:${p.accent};box-shadow:0 0 10px ${p.accent};"></span>
              <svg viewBox="0 0 240 44" fill="none">
                <path d="M0 30 Q45 10 90 26 T180 18 T240 24" stroke="${p.accent}" stroke-width="1.6" stroke-opacity="0.8"/>
                <path d="M0 36 Q60 22 120 34 T240 20" stroke="${p.accent2}" stroke-width="1.2" stroke-opacity="0.65"/>
              </svg>
            </div>
            <div class="sp-top">
              <span style="font-size:0.84rem;font-weight:700;">${titleAr}</span>
              <span class="mono" style="font-size:0.6rem;opacity:0.75;">2.1°C · 384 ATM</span>
            </div>
          </div>
        `;

      case 'skeuo-gauge':
        return `
          <div class="sp-skeuo-wrap">
            <div class="sp-top">
              <span class="mono" style="font-size:0.62rem;color:${p.accent};letter-spacing:0.1em;">ANALOG VU · #${num}</span>
              <span class="mono" style="font-size:0.6rem;opacity:0.8;">+3 dB</span>
            </div>
            <div class="sp-skeuo-dial">
              <div class="sp-skeuo-ticks" aria-hidden="true"></div>
              <span class="sp-skeuo-needle" style="background:${p.accent};"></span>
              <span class="sp-skeuo-cap"></span>
            </div>
            <div class="sp-title" style="font-size:0.94rem;text-align:center;">${titleAr}</div>
          </div>
        `;

      case 'liquid-prism':
        return `
          <div class="sp-prism-wrap">
            <div class="sp-prism-dock">
              <button type="button" class="is-on" data-sp-ping="${t('عدسة زجاجية نشطة', 'Glass lens active')}">Glass</button>
              <button type="button" data-sp-ping="${t('انكسار طيفي', 'Spectral refraction')}">Prism</button>
              <button type="button" data-sp-ping="${t('تبديل اللمعان', 'Gloss toggled')}">Refract</button>
            </div>
            <div class="sp-title" style="font-size:0.98rem;">${titleAr}</div>
            <div class="sp-prism-specular mono">IOR 1.52 · SPECULAR ON</div>
          </div>
        `;

      case 'arch-elevation':
        return `
          <div class="sp-elev-wrap">
            <div class="sp-top mono" style="font-size:0.58rem;opacity:0.75;">
              <span>ELEVATION A-A</span>
              <span>SCALE 1:50</span>
            </div>
            <div class="sp-elev-sketch" aria-hidden="true">
              <i class="ev-b1"></i><i class="ev-b2"></i><i class="ev-b3"></i>
            </div>
            <div class="sp-elev-foot">
              <span style="font-size:0.86rem;font-weight:700;">${titleAr}</span>
              <span class="mono" style="font-size:0.58rem;opacity:0.7;"># ${num}</span>
            </div>
          </div>
        `;

      case 'math-coord':
        return `
          <div class="sp-math-wrap mono" dir="ltr">
            <div class="sp-math-top">
              <span>f(x) = φ · x</span>
              <span style="color:${p.accent};">1.618</span>
            </div>
            <div class="sp-math-grid">
              <span>(0,0)</span><span>(1,φ)</span><span>(φ,φ²)</span>
            </div>
            <div class="sp-title" style="font-size:0.86rem;text-align:right;" dir="rtl">${titleAr}</div>
          </div>
        `;

      case 'hc-editorial':
        return `
          <div class="sp-hce-wrap">
            <div class="sp-hce-bar" style="background:${p.text};color:${p.cardBg};">EDITORIAL // #${num}</div>
            <div class="sp-hce-quote">${titleAr}</div>
            <div class="sp-hce-rule"></div>
            <span class="mono" style="font-size:0.6rem;font-weight:700;">CONTRAST 21:1 · PURE INK</span>
          </div>
        `;

      case 'retro-bios':
        return `
          <div class="sp-bios-wrap mono" dir="ltr">
            <div class="sp-bios-head">BIOS v2.4 · CRT #${num}</div>
            <div class="sp-bios-lines">
              <div>&gt; PHOSPHOR: AMBER OK</div>
              <div>&gt; SCANLINE: 60Hz LOCK</div>
              <div>&gt; RAM TEST: 640K PASS</div>
            </div>
          </div>
        `;

      case 'holo-pass':
        return `
          <div class="sp-holo-wrap">
            <div class="sp-holo-head mono">
              <span>ID PASS · #${num}</span>
              <span class="sp-holo-chip" aria-hidden="true"></span>
            </div>
            <div class="sp-title" style="font-size:1rem;">${titleAr}</div>
            <div class="sp-holo-sheen mono">OPTICAL FOIL · VERIFIED</div>
          </div>
        `;

      case 'wireframe-luxe':
        return `
          <div class="sp-wfl-wrap">
            <div class="sp-wfl-top mono">
              <span>WIRE // ${num}</span>
              <span>24K HAIRLINE</span>
            </div>
            <div class="sp-wfl-skel" aria-hidden="true">
              <div class="wfl-box"></div>
              <div class="wfl-lines"><i></i><i></i></div>
            </div>
            <div class="sp-title" style="font-size:0.9rem;color:${p.accent};">${titleAr}</div>
          </div>
        `;

      case 'comic-panel':
        return `
          <div class="sp-comic-wrap">
            <span class="sp-comic-bubble mono" style="background:${p.accent};color:#FFF;">POW! #${num}</span>
            <div class="sp-comic-title">${titleAr}</div>
            <div class="sp-comic-dots" aria-hidden="true"></div>
          </div>
        `;

      case 'dark-swiss-brutal':
        return `
          <div class="sp-dsb-wrap">
            <div class="sp-dsb-strip mono" style="background:${p.accent};color:#050505;">IDX ${num}</div>
            <div class="sp-dsb-body">
              <div class="sp-title" style="font-size:0.98rem;">${titleAr}</div>
              <span class="mono" style="font-size:0.6rem;color:${p.accent};">BRUTAL GRID ↗</span>
            </div>
          </div>
        `;

      case 'aurora-card':
        return `
          <div class="sp-aur-wrap">
            <div class="sp-top">
              <span class="mono" style="font-size:0.6rem;opacity:0.85;">AURORA // ${num}</span>
              <span class="sp-aur-chip mono">AMBIENT</span>
            </div>
            <div class="sp-title" style="font-size:1rem;">${titleAr}</div>
            <div class="sp-aur-metrics mono">
              <span>GLOW 0.65</span><span>BLEND SOFT</span>
            </div>
          </div>
        `;

      case 'acid-ticket':
        return `
          <div class="sp-acid-wrap">
            <div class="sp-acid-head mono">
              <span>ADMIT ONE · ${num}</span>
              <span class="sp-acid-star">✹</span>
            </div>
            <div class="sp-title" style="font-size:0.98rem;color:${p.accent2};">${titleAr}</div>
            <div class="sp-acid-perf mono">ACID RAVE // 03:00 AM</div>
          </div>
        `;

      case 'noir-cinema':
        return `
          <div class="sp-noir-wrap">
            <div class="sp-noir-bar mono"><span>● REC</span><span>01:24:09</span></div>
            <div class="sp-noir-frame">
              <div class="sp-title" style="font-size:0.96rem;">${titleAr}</div>
              <span class="mono" style="font-size:0.56rem;opacity:0.65;">2.39:1 ANAMORPHIC</span>
            </div>
            <div class="sp-noir-bar"></div>
          </div>
        `;

      case 'quiet-atelier':
        return `
          <div class="sp-qa-wrap">
            <span class="mono" style="font-size:0.56rem;letter-spacing:0.18em;color:${p.muted};">ATELIER NO. ${num}</span>
            <div class="sp-title" style="font-size:1.02rem;margin:6px 0;">${titleAr}</div>
            <div class="sp-qa-foot mono"><span>LINEN EDITION</span><span>$480</span></div>
          </div>
        `;

      case 'wellness-breath':
        return `
          <div class="sp-wb-wrap">
            <div class="sp-wb-ring" style="border-color:${p.accent};">
              <span class="mono" style="font-size:0.72rem;font-weight:700;color:${p.accent};">4-7-8</span>
            </div>
            <div>
              <div class="sp-title" style="font-size:0.96rem;">${titleAr}</div>
              <div class="sp-wb-chips mono"><span>INHALE</span><span>CALM</span></div>
            </div>
          </div>
        `;

      case 'boutique-item':
        return `
          <div class="sp-btq-wrap">
            <div class="sp-btq-arch" style="border-color:${p.accent};"></div>
            <div class="sp-btq-info">
              <div class="sp-title" style="font-size:0.92rem;">${titleAr}</div>
              <div class="sp-btq-dots"><i style="background:${p.accent};"></i><i style="background:${p.accent2};"></i><i style="background:#D6CFC2;"></i></div>
              <button type="button" class="sp-btq-btn mono" data-sp-ping="${t('أُضيف للحقيبة ✓', 'Added to bag ✓')}" style="background:${p.accent};color:#FFFDF8;">ADD TO BAG</button>
            </div>
          </div>
        `;

      case 'scrolly-rail':
        return `
          <div class="sp-scr-wrap">
            <div class="sp-scr-rail" aria-hidden="true">
              <i class="is-on" style="background:${p.accent};"></i><i></i><i></i>
            </div>
            <div class="sp-scr-body">
              <span class="mono" style="font-size:0.58rem;color:${p.accent};">CHAPTER 01 → 03</span>
              <div class="sp-title" style="font-size:0.96rem;margin-top:2px;">${titleAr}</div>
              <span class="sp-sub" style="font-size:0.72rem;">${t('سرد تفاعلي متدرّج مع التمرير', 'Progressive scroll-linked story')}</span>
            </div>
          </div>
        `;

      case 'micro-stack':
        return `
          <div class="sp-mst-wrap">
            <div class="sp-mst-back b2" aria-hidden="true"></div>
            <div class="sp-mst-back b1" aria-hidden="true"></div>
            <div class="sp-mst-front">
              <span class="mono" style="font-size:0.58rem;color:${p.accent};">Z-STACK // #${num}</span>
              <div class="sp-title" style="font-size:0.96rem;">${titleAr}</div>
              <span class="mono" style="font-size:0.58rem;opacity:0.65;">ELEVATION L3</span>
            </div>
          </div>
        `;

      default:
        return `
          <div class="sp-top">
            <span class="sp-tag mono">#${num} · ${esc(p.tag)}</span>
            <span class="mono" style="font-size:0.66rem;color:${p.accent};">78%</span>
          </div>
          <div class="sp-title">${titleAr}</div>
          <div class="sp-progress"><span style="width:78%;background:${p.accent};"></span></div>
          <div class="sp-actions" style="margin-top:8px;">
            <button type="button" class="sp-btn" data-sp-ping="${t('تم اختبار المكون', 'Component tested')}" style="background:${p.accent};color:${btnInk};">${t('تشغيل', 'Run')}</button>
            <button type="button" class="sp-switch" role="switch" aria-checked="true" data-sp-toggle><span class="sp-switch-knob"></span></button>
          </div>
        `;
    }
  }

  /* ========================================================================
     Outer Grid Card Mini Texture Preview (Bonus Visual Differentiation)
     ======================================================================== */

  function renderGridMiniPreview(st) {
    const p = getProfile(st);
    const orbs = p.orbs
      ? `<span class="cm-orb" style="background:${p.orbs[0]};left:12%;top:-10px;"></span><span class="cm-orb" style="background:${p.orbs[1] || p.orbs[0]};right:10%;bottom:-12px;"></span>`
      : '';
    return `
      <div class="cat-mini-stage ${p.mat}" style="background:${p.stageBg};">
        ${orbs}
        <div class="cat-mini-pill" style="background:${p.cardBg};color:${p.text};border:1px solid ${p.border};border-radius:${p.radius};box-shadow:${p.shadow};">
          <i class="cat-mini-dot" style="background:${p.accent};"></i>
          <span class="mono">${esc(p.tag)}</span>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     Full Modal Specimen Stage + Interactive Event Wiring
     ======================================================================== */

  function renderSpecimenPreview(st, lang = 'ar') {
    const p = getProfile(st);
    return {
      profile: p,
      cssTokens: buildCssTokens(st, p),
      html: `
        <div class="specimen-preview ${p.mat}" dir="${lang === 'en' ? 'ltr' : 'rtl'}" style="background:${p.stageBg};--sp-accent:${p.accent};--sp-accent2:${p.accent2};--sp-text:${p.text};--sp-muted:${p.muted};--sp-border:${p.border};--sp-radius:${p.radius};">
          ${renderOrbBackdrop(p.orbs)}
          <div class="specimen-surface" style="background:${p.cardBg};color:${p.text};border:1px solid ${p.border};border-radius:${p.radius};box-shadow:${p.shadow};">
            ${renderArchetypeBody(st, p, lang)}
          </div>
          <div class="specimen-meta-bar mono">
            <span>MATERIAL // ${esc(p.tag)}</span>
            <span>RADIUS ${esc(p.radius)}</span>
          </div>
        </div>
      `
    };
  }

  function bindSpecimenInteractions(rootEl, onFeedback, lang = 'ar') {
    const isEn = lang === 'en';
    if (!rootEl) return;

    rootEl.querySelectorAll('[data-sp-toggle]').forEach((sw) => {
      sw.addEventListener('click', () => {
        const next = sw.getAttribute('aria-checked') !== 'true';
        sw.setAttribute('aria-checked', String(next));
        const stEl = rootEl.querySelector('[data-sp-state]');
        if (stEl) stEl.textContent = next ? (isEn ? 'Status: Active · 68%' : 'الحالة: مفعّل · 68%') : (isEn ? 'Status: Off · 0%' : 'الحالة: متوقف · 0%');
        onFeedback?.(next ? (isEn ? 'Activated ✓' : 'تم التفعيل ✓') : (isEn ? 'Disabled' : 'تم الإيقاف'));
      });
    });

    rootEl.querySelectorAll('[data-sp-ping]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msg = btn.getAttribute('data-sp-ping') || (isEn ? 'Interaction triggered' : 'تم التفاعل');
        onFeedback?.(msg);
      });
    });

    rootEl.querySelectorAll('[data-sp-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const playing = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(playing));
        btn.textContent = playing ? '❚❚' : '▶';
        rootEl.querySelector('.specimen-surface')?.classList.toggle('is-playing', playing);
        onFeedback?.(playing ? (isEn ? 'Playing preview' : 'تشغيل المعاينة الصوتية') : (isEn ? 'Paused' : 'إيقاف مؤقت'));
      });
    });

    let knobAngle = -35;
    rootEl.querySelectorAll('[data-sp-knob]').forEach((knob) => {
      knob.addEventListener('click', () => {
        knobAngle = (knobAngle + 45) % 360;
        knob.style.transform = `rotate(${knobAngle}deg)`;
        const db = (((knobAngle % 180) / 18) - 2).toFixed(1);
        const stEl = rootEl.querySelector('[data-sp-state]');
        if (stEl) stEl.textContent = `GAIN ${db >= 0 ? '+' : ''}${db} dB`;
        onFeedback?.(isEn ? `Dial set (${db} dB)` : `تم ضبط القرص (${db} dB)`);
      });
    });

    rootEl.querySelectorAll('[data-sp-range]').forEach((rng) => {
      rng.addEventListener('input', () => {
        const valEl = rootEl.querySelector('[data-sp-val]');
        if (valEl) valEl.textContent = `${rng.value}%`;
      });
    });
  }

  window.AgentrySpecimens = {
    getProfile,
    renderGridMiniPreview,
    renderSpecimenPreview,
    bindSpecimenInteractions
  };
})();
