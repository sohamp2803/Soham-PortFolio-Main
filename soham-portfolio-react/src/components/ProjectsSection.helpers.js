// Helpers shared between the projects UI and the admin color picker.
export const BG_CLASS_PALETTE = [
  "#b2d959",
  "#b5baff",
  "#ffea6c",
  "#9ad872",
  "#ff9a9e",
  "#a1c4fd",
  "#fbc2eb",
  "#84fab0",
  "#8ec5fc",
  "#f6d365",
  "#fda085",
  "#c2e9fb",
  "#e0c3fc",
  "#f093fb",
  "#5ee7df",
  "#b490ca",
];

// Accepts "bg-[#hex]", "#hex" or raw hex and returns a normal "#rrggbb"
export const bgToHex = (bgClass = "") => {
  const m = String(bgClass).match(/#([0-9a-fA-F]{3,8})/);
  return m ? `#${m[1]}` : "#b2d959";
};

export const hexToClass = (hex) => `bg-[${hex}]`;
