import { Link } from 'react-router-dom'
import KeyJLogo from './KeyJLogo.jsx'

export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="logo" aria-label="Nexusora Technologies — home">
      <KeyJLogo size={40} />
      {!compact && (
        <span className="logo__word">
          <span className="logo__name">NEXUSORA</span>
          <span className="logo__sub">TECHNOLOGIES</span>
        </span>
      )}
    </Link>
  )
}
