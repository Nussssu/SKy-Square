import img from '../assets/images.js'

/** Horizontal lockup built from the official mark + wordmark. tone: 'green' | 'light' */
export default function Logo({ tone = 'green', className = '' }) {
  return (
    <a href="/" className={`logo logo--${tone} ${className}`} aria-label="Sky Square Convention Hall — home">
      <img className="logo__mark" src={img.logoMark} alt="" width="40" height="40" />
      <span className="logo__text">
        <img className="logo__word" src={img.logoWord} alt="Sky Square" width="132" height="20" />
        <span className="logo__tag">Convention Hall</span>
      </span>
    </a>
  )
}
