/*
 * School theme derivation: reference implementation of docs/07_DESIGN_SYSTEM.md §16.
 *
 * deriveTheme({ primary, accent?, overrides? }) -> { tokens, adjustments }
 *   tokens:      { '--color-primary': '#173f2a', ... } for every themed token
 *   adjustments: [{ token, from, to, reason }] whenever a colour had to move to pass contrast
 *
 * Pure, dependency-free and deterministic. Port it to TypeScript (src/theme/deriveTheme.ts) and use
 * that one function everywhere: the build (inline <style> in each pre-rendered page), the admin
 * (live preview in Settings → Brand), the OG function and email templates. Unit-test it against
 * the fixtures in §16.6.
 */
(function (root) {
  // ---------- colour maths (sRGB <-> OKLab <-> OKLCH) ----------
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  function hexToRgb(hex) {
    let h = String(hex).trim().replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error('Invalid hex colour: ' + hex);
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  }
  const toHex = rgb => '#' + rgb.map(v => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0')).join('');
  const lin = c => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const delin = c => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
  function rgbToOklch(rgb) {
    const [r, g, b] = rgb.map(lin);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    const C = Math.hypot(A, B);
    let H = (Math.atan2(B, A) * 180) / Math.PI; if (H < 0) H += 360;
    return { l: L, c: C, h: H };
  }
  function oklchToRgbRaw({ l, c, h }) {
    const a = c * Math.cos((h * Math.PI) / 180), b = c * Math.sin((h * Math.PI) / 180);
    const l_ = Math.pow(l + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m_ = Math.pow(l - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s_ = Math.pow(l - 0.0894841775 * a - 1.291485548 * b, 3);
    return [
      4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
      -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
      -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
    ].map(delin);
  }
  // Gamut-map by reducing chroma until the colour fits in sRGB.
  function oklchToRgb(col) {
    let c = col.c;
    for (let i = 0; i < 40; i++) {
      const rgb = oklchToRgbRaw({ l: col.l, c, h: col.h });
      if (rgb.every(v => v >= -0.0005 && v <= 1.0005)) return rgb;
      c *= 0.9;
    }
    return oklchToRgbRaw({ l: col.l, c: 0, h: col.h });
  }
  const hex = col => toHex(oklchToRgb(col));
  const lum = h => { const [r, g, b] = hexToRgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  function contrast(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

  // Move lightness in `dir` (-1 darker, +1 lighter) until every pair passes. Hue and chroma are kept.
  function ensure(col, againstList, ratio, dir) {
    let c = { ...col };
    for (let i = 0; i < 100; i++) {
      const h = hex(c);
      if (againstList.every(bg => contrast(h, bg) >= ratio)) return c;
      c.l = clamp(c.l + 0.01 * dir, 0, 1);
    }
    return c;
  }
  const rgbTriplet = h => hexToRgb(h).map(v => Math.round(v * 255)).join(' ');

  // ---------- derivation ----------
  const WHITE = '#ffffff';
  function deriveTheme(input) {
    const adjustments = [];
    const P0 = rgbToOklch(hexToRgb(input.primary));
    const H = P0.h, C = P0.c;

    // 1. Brand-tinted surfaces (the "mint" family). They depend only on the hue, so they come first.
    const tint = hex({ l: 0.945, c: Math.min(C * 0.3, 0.035), h: H });
    const tintBorder = hex({ l: 0.9, c: Math.min(C * 0.35, 0.045), h: H });
    const tintHover = hex({ l: 0.978, c: Math.min(C * 0.12, 0.012), h: H });
    const surfaceAlt = hex({ l: 0.967, c: Math.min(C * 0.08, 0.006), h: H });
    const surfaceSubtle = hex({ l: 0.985, c: Math.min(C * 0.05, 0.004), h: H });

    // 2. Primary: white text on it, and it as heading text on white, tint and grey, must reach 4.5:1.
    let P = ensure(P0, [WHITE, tint, surfaceAlt], 4.5, -1);
    const primary = hex(P);
    if (primary.toLowerCase() !== toHex(hexToRgb(input.primary)).toLowerCase())
      adjustments.push({ token: '--color-primary', from: input.primary, to: primary, reason: 'Darkened so text stays readable on it and in it (4.5:1).',
        severe: P0.l - P.l > 0.15 });
    const primaryHover = hex({ l: Math.max(0.12, P.l - 0.07), c: P.c * 0.9, h: H });
    const deep = hex({ l: Math.max(0.1, P.l * 0.72), c: P.c * 0.85, h: H });

    // 3. Neutrals, lightly tinted with the brand hue so greys feel related to the brand.
    const n = Math.min(C * 0.15, 0.014);
    const ink = hex(ensure({ l: 0.235, c: n, h: H }, [WHITE, tint, surfaceAlt], 7, -1));
    const ink2 = hex(ensure({ l: 0.38, c: n, h: H }, [WHITE, tint, surfaceAlt], 7, -1));
    const muted = hex(ensure({ l: 0.5, c: n, h: H }, [WHITE, tint, surfaceAlt], 4.5, -1));
    const line = hex({ l: 0.91, c: n * 0.8, h: H });
    const inputBorder = hex(ensure({ l: 0.7, c: n, h: H }, [WHITE], 3, -1));
    const placeholderBg = hex({ l: 0.952, c: n * 0.4, h: H });
    const placeholderBorder = hex({ l: 0.77, c: n * 0.9, h: H });
    const placeholderIcon = hex(ensure({ l: 0.55, c: n, h: H }, [placeholderBg], 4.5, -1));
    const skeleton = hex({ l: 0.94, c: n * 0.5, h: H });
    const toggleOff = hex({ l: 0.85, c: n * 0.8, h: H });

    // 4. Text on primary (top bar, hero subtitle, footer).
    const onPrimarySoft = hex(ensure({ l: 0.93, c: Math.min(C * 0.3, 0.04), h: H }, [primary, deep], 4.5, 1));
    const footerText = hex(ensure({ l: 0.88, c: Math.min(C * 0.25, 0.035), h: H }, [primary], 4.5, 1));
    const footerBase = hex(ensure({ l: 0.8, c: Math.min(C * 0.3, 0.04), h: H }, [primary], 4.5, 1));

    // 5. Accent. If the school gives none, use a lighter, livelier tone of the primary hue.
    // Near-grey primaries (black, charcoal) get a neutral grey accent, never a random hue.
    const A0 = input.accent ? rgbToOklch(hexToRgb(input.accent))
      : C < 0.02 ? { l: 0.62, c: 0, h: 0 } : { l: 0.68, c: Math.min(Math.max(C, 0.08) * 1.2, 0.14), h: H };
    // Decorative accent: focus outline, underlines, step numbers (non-text or large text): 3:1 on white.
    const Ad = ensure(A0, [WHITE], 3, -1);
    const accent = hex(Ad);
    if (input.accent && accent.toLowerCase() !== toHex(hexToRgb(input.accent)).toLowerCase())
      adjustments.push({ token: '--color-accent', from: input.accent, to: accent, reason: 'Darkened so focus outlines and underlines stand out on white (3:1).' });
    // Accent as small text on light backgrounds ("Today", wordmark line two, "Special"): 4.5:1 on white and tint.
    const accentDark = hex(ensure({ l: Math.min(A0.l, 0.5), c: A0.c * 0.75, h: A0.h }, [WHITE, tint, '#FBF3DF'], 4.5, -1));
    // Accent as small text on primary (footer headings, wordmark line two on the footer): 4.5:1 on primary.
    const accentLight = hex(ensure({ l: Math.max(A0.l, 0.8), c: A0.c * 0.7, h: A0.h }, [primary], 4.5, 1));
    // Focus ring on dark surfaces (top bar, footer, primary buttons): 3:1 on primary.
    const accentOnDark = hex(ensure({ l: Math.max(A0.l, 0.7), c: A0.c, h: A0.h }, [primary], 3, 1));

    let tokens = {
      '--color-primary': primary,
      '--color-primary-hover': primaryHover,
      '--color-primary-deep': deep,
      '--color-primary-rgb': rgbTriplet(primary),
      '--color-primary-deep-rgb': rgbTriplet(deep),
      '--color-on-primary': WHITE,
      '--color-on-primary-soft': onPrimarySoft,
      '--color-footer-text': footerText,
      '--color-footer-base': footerBase,
      '--color-accent': accent,
      '--color-accent-dark': accentDark,
      '--color-accent-light': accentLight,
      '--color-accent-on-dark': accentOnDark,
      '--color-tint-1': tint,
      '--color-tint-1-border': tintBorder,
      '--color-tint-hover': tintHover,
      '--color-tint-2': surfaceAlt,
      '--color-surface-subtle': surfaceSubtle,
      '--color-ink': ink,
      '--color-ink-2': ink2,
      '--color-muted': muted,
      '--color-line': line,
      '--color-input-border': inputBorder,
      '--color-placeholder-bg': placeholderBg,
      '--color-placeholder-border': placeholderBorder,
      '--color-placeholder-icon': placeholderIcon,
      '--color-skeleton': skeleton,
      '--color-toggle-off': toggleOff,
      '--color-white': WHITE,
    };
    // 6. Pinned values (platform admin only). Each one is still contrast-checked by validateTheme.
    if (input.overrides) {
      tokens = { ...tokens, ...input.overrides };
      if (input.overrides['--color-primary']) tokens['--color-primary-rgb'] = rgbTriplet(input.overrides['--color-primary']);
      if (input.overrides['--color-primary-deep']) tokens['--color-primary-deep-rgb'] = rgbTriplet(input.overrides['--color-primary-deep']);
    }
    return { tokens, adjustments, problems: validateTheme(tokens) };
  }

  // The contrast pairs every theme must pass (§16.4). Returns [] when all pass.
  const PAIRS = [
    ['--color-on-primary', '--color-primary', 4.5], ['--color-on-primary', '--color-primary-hover', 4.5],
    ['--color-on-primary-soft', '--color-primary', 4.5], ['--color-footer-text', '--color-primary', 4.5], ['--color-footer-base', '--color-primary', 4.5],
    ['--color-accent-light', '--color-primary', 4.5], ['--color-accent-on-dark', '--color-primary', 3],
    ['--color-primary', '--color-white', 4.5], ['--color-primary', '--color-tint-1', 4.5], ['--color-primary', '--color-tint-2', 4.5],
    ['--color-ink', '--color-white', 7], ['--color-ink-2', '--color-white', 4.5], ['--color-muted', '--color-white', 4.5],
    ['--color-muted', '--color-tint-1', 4.5], ['--color-muted', '--color-tint-2', 4.5],
    ['--color-accent', '--color-white', 3], ['--color-accent-dark', '--color-white', 4.5], ['--color-accent-dark', '--color-tint-1', 4.5],
    ['--color-input-border', '--color-white', 3], ['--color-placeholder-icon', '--color-placeholder-bg', 4.5],
  ];
  function validateTheme(t) {
    return PAIRS.map(([fg, bg, min]) => ({ fg, bg, min, ratio: +contrast(t[fg], t[bg]).toFixed(2) })).filter(p => p.ratio < p.min);
  }
  function toCss(tokens, selector) {
    return (selector || ':root') + '{' + Object.entries(tokens).map(([k, v]) => k + ':' + v).join(';') + '}';
  }
  const api = { deriveTheme, validateTheme, contrast, toCss };
  if (typeof module !== 'undefined') module.exports = api; else root.SchoolTheme = api;
})(this);
