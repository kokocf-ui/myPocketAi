// Geometric ✕ / ‹ for the compact navigation buttons (2026-12-02).
// The former text glyphs were placed by font metrics and by the host's grid rows (the hidden
// "← Acasă"/"← Înapoi" text is an anonymous grid item, so the glyph row was stretched and the
// sign sat above the middle on phones). The sign is now an SVG mask drawn in the exact
// geometric centre of the button, independent of the device font.
const svg = path => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='${path}'/%3E%3C/svg%3E")`;
const glyph = (path, size) => `content:'' / ''!important;position:absolute!important;left:50%!important;top:50%!important;width:${size}px!important;height:${size}px!important;margin:-${size / 2}px 0 0 -${size / 2}px!important;padding:0!important;transform:none!important;font-size:0!important;line-height:0!important;background:currentColor!important;-webkit-mask:${svg(path)} center/100% 100% no-repeat!important;mask:${svg(path)} center/100% 100% no-repeat!important;pointer-events:none!important`;
export const NAV_X_GLYPH = glyph('M5.5 5.5L18.5 18.5M18.5 5.5L5.5 18.5', 20);
export const NAV_BACK_GLYPH = glyph('M15.5 3.5L8 12L15.5 20.5', 24);
export const NAV_GLYPH_HOST = 'position:relative!important';
