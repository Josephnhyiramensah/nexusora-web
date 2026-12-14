import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="logo" aria-label="Nexusora Technologies home">
      <img
        className="logo__img"
        src={light ? '/brand/nexusora-lockup-light.png' : '/brand/nexusora-lockup.png'}
        alt="Nexusora Technologies"
        width="527" height="158"
      />
    </Link>
  )
}
