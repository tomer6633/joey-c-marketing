import { useRef } from 'react'
import { useInView } from 'motion/react'

export function useScrollReveal(margin = '-80px') {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  return { ref, isInView }
}
