// components/Services.tsx
'use client'

import { motion } from 'motion/react'
import { 
  Satellite, 
  Shield, 
  Monitor, 
  Code, 
  Plug, 
  Smartphone, 
  Phone, 
  Wifi, 
  Wrench,
  ShoppingBag 
} from 'lucide-react'
import { fadeUpVariants, staggerContainerVariants } from '@/lib/utils'

const services = [
  {
    icon: Satellite,
    title: 'DSTV Installation',
    description: 'Satellite installation and maintenance.',
  },
  {
    icon: Shield,
    title: 'CCTV Security Systems',
    description: 'Professional surveillance solutions.',
  },
  {
    icon: Monitor,
    title: 'Computer Hardware',
    description: 'Sales and installation.',
  },
  {
    icon: Code,
    title: 'Software Solutions',
    description: 'Installation and troubleshooting.',
  },
  {
    icon: Plug,
    title: 'Electrical Appliances',
    description: 'Supply and installation.',
  },
  {
    icon: Smartphone,
    title: 'Electronics',
    description: 'Sales and repairs.',
  },
  {
    icon: Phone,
    title: 'PABX Intercom Systems',
    description: 'Office communication systems.',
  },
  {
    icon: Wifi,
    title: 'Networking Solutions',
    description: 'LAN, WiFi, routers, switches.',
  },
  {
    icon: Wrench,
    title: 'Repairs & Maintenance',
    description: 'Preventive and corrective maintenance.',
  },
  {
    icon: ShoppingBag,
    title: 'General Merchandising',
    description: 'Supply of quality equipment and accessories.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding" aria-label="Our services">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUpVariants}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Services</span>
          <h2 className="section-title">Comprehensive Technology Solutions</h2>
          <p className="section-subtitle">
            From communication systems to security installations, we provide end-to-end technology solutions
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeUpVariants}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl card-hover border border-gray-100"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button 
                  className="text-sm font-semibold text-primary hover:text-secondary transition-colors"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More →
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}