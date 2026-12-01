import { useInView } from '../hooks/useInView.js'

/**
 * Scroll-triggered reveal.
 * variant: 'up' (fade + rise) | 'fade' | 'mask' (image wipe) | 'lines' (children are lines)
 */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children, style, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${inView ? 'is-in' : ''} ${className}`}
      style={{ ...style, '--d': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Headline whose lines slide up from behind a mask, one after another. */
export function Lines({ as: Tag = 'h2', lines, className = '', delay = 0, step = 90, immediate = false }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const shown = immediate || inView
  return (
    <Tag ref={ref} className={`lines ${shown ? 'is-in' : ''} ${className}`}>
      {lines.map((line, i) => (
        <span className="lines__mask" key={i}>
          <span className="lines__inner" style={{ '--d': `${delay + i * step}ms` }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}
