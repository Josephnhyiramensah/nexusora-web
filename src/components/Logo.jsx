import { Link } from 'react-router-dom'

// Vector N-key mark plus the NEXUSORA wordmark set in type, the same way
// Nexusora Excel Studio draws its brand. `light` is for dark backgrounds.
export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Nexusora Technologies home">
      <img
        className="logo__mark"
        src={light ? '/brand/nexusora-mark-white.svg' : '/brand/nexusora-mark.svg'}
        alt=""
        width="40" height="37"
      />
      <span className="logo__word">
        <span className="logo__name">NEXUSORA</span>
        <span className="logo__sub">TECHNOLOGIES</span>
      </span>
    </Link>
  )
}
