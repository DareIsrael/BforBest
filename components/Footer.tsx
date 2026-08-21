// components/Footer.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { 
  Phone, 
  Mail, 
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube
} from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  'DSTV Installation',
  'CCTV Security',
  'Computer Hardware',
  'Software Solutions',
  'Electrical Appliances',
  'Networking Solutions',
  'Repairs & Maintenance',
  'PABX Intercom Systems',
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="container-custom pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12">
                <Image
                  src="/bestlogo.png"
                  alt="B FOR BEST GLOBAL VENTURE Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold text-white">B FOR BEST</span>
            </div>
            <p className="text-sm leading-relaxed">
              Reliable Technology &amp; Communication Solutions
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              No. 43 Ibrahim Taiwo Road, Ilorin, Kwara State, Nigeria
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <a href="tel:+2348035112404" className="block hover:text-white transition-colors">
                    08035112404
                  </a>
                  <a href="tel:+2349096600333" className="block hover:text-white transition-colors">
                    09096600333
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <a href="mailto:b4best21@yahoo.com" className="block hover:text-white transition-colors">
                    b4best21@yahoo.com
                  </a>
                  <a href="mailto:contact@bforbest.com.ng" className="block hover:text-white transition-colors">
                    contact@bforbest.com.ng
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} B FOR BEST GLOBAL VENTURE. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}