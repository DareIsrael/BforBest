// components/Stats.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { Users, Briefcase, Settings, Clock } from 'lucide-react'
import { fadeUpVariants, staggerContainerVariants } from '@/lib/utils'

const stats = [
  { icon: Briefcase, value: 500, label: 'Projects Completed', suffix: '+' },
  { icon: Users, value: 300, label: 'Happy Clients', suffix: '+' },
  { icon: Settings, value: 10, label: 'Professional Services', suffix: '+' },
  { icon: Clock, value: 24, label: 'Customer Support', suffix: '/7' },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const duration = 2000
      const increment = target / (duration / 16)

      const timer = setInterval(() => {
        start += increment
        if (start >= target) {
          setCount(target)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)

      return () => clearInterval(timer)
    }
  }, [isInView, target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="section-padding gradient-bg" aria-label="Company statistics">
      <div className="container-custom">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeUpVariants}
              className="text-center text-white"
            >
              <stat.icon className="w-10 h-10 mx-auto mb-3 opacity-80" />
              <div className="text-4xl md:text-5xl font-bold">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm md:text-base text-white/80 mt-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}