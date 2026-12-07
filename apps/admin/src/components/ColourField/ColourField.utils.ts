const HEX_PATTERN = /^#[0-9a-f]{6}/i;
const RGB_PATTERN = /^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/i;

// The picker reports "rgb(r,g,b)" or hex; the database stores #rrggbb.
export const toHexColour = (value: string): string | null => {
  const hex = HEX_PATTERN.exec(value)?.[0];
  if (hex) return hex.toLowerCase();
  const channels = RGB_PATTERN.exec(value)?.slice(1);
  if (!channels) return null;
  return `#${channels.map((channel) => Number(channel).toString(16).padStart(2, "0")).join("")}`;
};
