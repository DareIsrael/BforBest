// components/Navbar.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'motion/react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = navItems.map(item => item.href.slice(1))
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) {
        setActiveSection(current)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      )}
      role="banner"
      aria-label="Main navigation"
    >
      <nav className="container-custom flex items-center justify-between h-16 md:h-20" role="navigation" aria-label="Main menu">
        <Link 
          href="#home" 
          className="flex items-center gap-2 group"
          onClick={(e) => handleNavClick(e, '#home')}
          aria-label="B FOR BEST GLOBAL VENTURE - Home"
        >
          <div className="relative w-10 h-10 md:w-12 md:h-12">
            <Image
              src="/bestlogo.png"
              alt="B FOR BEST GLOBAL VENTURE Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-sm md:text-base font-bold text-primary hidden sm:block">
            B FOR BEST
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8" role="menubar">
          {navItems.map((item) => (
            <li key={item.label} role="none">
              <Link
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors relative py-1',
                  activeSection === item.href.slice(1)
                    ? 'text-primary'
                    : 'text-gray-600 hover:text-primary'
                )}
                onClick={(e) => handleNavClick(e, item.href)}
                role="menuitem"
                aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
              >
                {item.label}
                {activeSection === item.href.slice(1) && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-16 left-0 right-0 bg-white shadow-lg md:hidden"
              role="menu"
            >
              <ul className="flex flex-col p-4" role="menubar">
                {navItems.map((item) => (
                  <li key={item.label} role="none">
                    <Link
                      href={item.href}
                      className={cn(
                        'block py-3 px-4 rounded-lg transition-colors',
                        activeSection === item.href.slice(1)
                          ? 'bg-primary/10 text-primary font-semibold'
                          : 'text-gray-600 hover:bg-gray-50'
                      )}
                      onClick={(e) => handleNavClick(e, item.href)}
                      role="menuitem"
                      aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}