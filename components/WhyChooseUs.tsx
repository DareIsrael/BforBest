// components/WhyChooseUs.tsx
'use client'

import { motion } from 'motion/react'
import { 
  Users, 
  Award, 
  DollarSign, 
  Truck, 
  Headphones, 
  Smile 
} from 'lucide-react'
import { fadeUpVariants, staggerContainerVariants } from '@/lib/utils'

const features = [
  {
    icon: Users,
    title: 'Professional Technicians',
    description: 'Certified and experienced technicians for all your technology needs',
  },
  {
    icon: Award,
    title: 'Genuine Products',
    description: '100% authentic products with manufacturer warranty',
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Competitive rates without compromising on quality',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Prompt service delivery and installation',
  },
  {
    icon: Headphones,
    title: 'Reliable Support',
    description: '24/7 customer support for all your technology needs',
  },
  {
    icon: Smile,
    title: 'Customer Satisfaction',
    description: 'Committed to exceeding customer expectations',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-gray-50" aria-label="Why choose us">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUpVariants}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Why Choose Us</span>
          <h2 className="section-title">Why B FOR BEST GLOBAL VENTURE?</h2>
          <p className="section-subtitle">
            We combine expertise, quality, and dedication to deliver exceptional technology solutions
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeUpVariants}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl card-hover text-center group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}