import { m } from 'framer-motion'

// Subtle fade + rise on scroll. MotionConfig (in App) disables movement for reduced-motion users.
export default function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Cmp = m[as] || m.div
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </Cmp>
  )
}
