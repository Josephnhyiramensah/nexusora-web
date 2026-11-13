// Nexusora mark — N + key + nexus dot. Vector, from the brand's own logo.
export default function KeyJLogo({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Nexusora Technologies" role="img">
      <defs>
        <linearGradient id="nxbg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#142A4D" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="20" fill="url(#nxbg)" />
      <line x1="27" y1="23" x2="27" y2="79" stroke="white" strokeWidth="8.5" strokeLinecap="round" />
      <line x1="27" y1="23" x2="73" y2="79" stroke="white" strokeWidth="8.5" strokeLinecap="round" />
      <circle cx="73" cy="23" r="12" fill="#C9A227" />
      <circle cx="73" cy="23" r="5" fill="#142A4D" />
      <line x1="73" y1="35" x2="73" y2="63" stroke="white" strokeWidth="8.5" strokeLinecap="round" />
      <line x1="73" y1="47" x2="85" y2="47" stroke="#C9A227" strokeWidth="5" strokeLinecap="round" />
      <line x1="73" y1="58" x2="81" y2="58" stroke="#C9A227" strokeWidth="5" strokeLinecap="round" />
      <path d="M73,63 A11,11 0 0 1 51,63" stroke="white" strokeWidth="8.5" fill="none" strokeLinecap="round" />
      <circle cx="27" cy="23" r="9" fill="#C9A227" />
      <circle cx="27" cy="79" r="9" fill="#C9A227" />
      <circle cx="50" cy="51" r="11" fill="#2E75B6" />
      <circle cx="50" cy="51" r="5" fill="white" />
    </svg>
  )
}
