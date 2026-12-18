// Stand-in for Framer's "framer" package so the component runs outside Framer.
// Property controls only matter inside the Framer editor, so these do nothing here.
// The site's settings (logo, email, images…) live in src/main.jsx instead.
export const ControlType = new Proxy({}, { get: (_, k) => String(k) })
export function addPropertyControls() {}
