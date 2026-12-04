import { useEffect, useRef, useState } from 'react'
import Button from './Button'
import logo from '../assets/logo/logo-horizontal-light.svg'
import { waLink } from '../data/contact'
import Container from './Container'

const links = [
  { label: 'Our Menu', href: '#our-menu' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Visit Us', href: '#visit-us' },
]

const linkStyle =
  'text-nav rounded-sm text-cocoa underline-offset-4 decoration-2 hover:text-caramel hover:underline'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)

  const close = () => setOpen(false)

  // Esc menutup menu dan mengembalikan fokus ke tombol
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  // Menu mobile menutup sendiri saat layar melebar ke desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e) => {
      if (e.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-cream">
      <Container className="flex h-16 items-center justify-between lg:h-auto lg:py-4">
        <a href="#top" onClick={close}>
          <img
            src={logo}
            alt="Crumb & Co."
            width="215"
            height="28"
            className="h-7 w-auto lg:h-8"
          />
        </a>

        {/* Desktop (mulai 1024px) */}
        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`${linkStyle} block px-3 py-2`}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Button variant="whatsapp" href={waLink} external>
                Order via WhatsApp
              </Button>
            </li>
          </ul>
        </nav>

        {/* Tombol menu (mobile) */}
        <button
          type="button"
          ref={buttonRef}
          className="flex size-11 items-center justify-center rounded-sm text-cocoa lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            {open ? (
              <>
                <path d="M5 5L19 19" strokeLinecap="round" />
                <path d="M19 5L5 19" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M0 4H24" />
                <path d="M0 12H24" />
                <path d="M0 20H24" />
              </>
            )}
          </svg>
        </button>
      </Container>

      {/* Latar redup di bawah panel */}
      {open && (
        <div
          className="fixed inset-x-0 bottom-0 top-16 bg-cocoa/40 lg:hidden"
          aria-hidden="true"
          onClick={close}
        />
      )}

      {/* Panel menu (mobile) */}
      <nav
        id="mobile-menu"
        aria-label="Navigasi utama"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-sand bg-white px-5 py-3 md:px-8 lg:hidden"
      >
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className={`${linkStyle} flex h-12 items-center justify-center`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Button
          variant="whatsapp"
          href={waLink}
          external
          onClick={close}
          className="mt-4 w-full"
        >
          Order via WhatsApp
        </Button>
      </nav>
    </header>
  )
}