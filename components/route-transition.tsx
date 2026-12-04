'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { usePathname } from 'next/navigation'

export function RouteTransition({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  const duration = reduceMotion ? 0.01 : 0.42

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 14, filter: reduceMotion ? 'none' : 'blur(5px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: reduceMotion ? 0 : -10, filter: reduceMotion ? 'none' : 'blur(4px)' }}
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
