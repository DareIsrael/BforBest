// components/About.tsx
'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { CheckCircle2, Award, Users, Shield, Cpu, Wrench } from 'lucide-react'
import { fadeUpVariants, fadeLeftVariants, fadeRightVariants, staggerContainerVariants } from '@/lib/utils'

const features = [
  { icon: Award, label: 'Years of Dedication' },
  { icon: Users, label: 'Trusted Services' },
  { icon: Shield, label: 'Professional Support' },
  { icon: Cpu, label: 'Quality Products' },
  { icon: Wrench, label: 'Experienced Technicians' },
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-50" aria-label="About us">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUpVariants}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">About Us</span>
          <h2 className="section-title">Trusted Technology Partner Since 2011</h2>
          <p className="section-subtitle">
            Learn more about our commitment to delivering reliable technology solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeLeftVariants}
            className="relative"
          >
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/about.jpg"
                alt="About B FOR BEST GLOBAL VENTURE"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">10+</p>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeRightVariants}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Delivering Excellence in Technology Solutions
            </h3>
            <p className="text-gray-600 leading-relaxed">
              B FOR BEST GLOBAL VENTURE® is a trusted technology solutions company 
              specializing in communication systems, security installations, electrical 
              appliances, networking solutions, computer systems, and professional 
              maintenance services.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to deliver reliable technology solutions that improve 
              communication, security, and business productivity for homes, offices, 
              schools, organizations, and commercial establishments.
            </p>

            <motion.ul
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-2 gap-3 pt-4"
            >
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  variants={fadeUpVariants}
                  className="flex items-center gap-2 text-gray-700"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium">{feature.label}</span>
                </motion.li>
              ))}
            </motion.ul>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-white rounded-xl shadow-sm px-6 py-4 flex-1 min-w-[140px]">
                <p className="text-2xl font-bold text-primary">500+</p>
                <p className="text-sm text-gray-600">Projects Completed</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm px-6 py-4 flex-1 min-w-[140px]">
                <p className="text-2xl font-bold text-primary">300+</p>
                <p className="text-sm text-gray-600">Happy Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}