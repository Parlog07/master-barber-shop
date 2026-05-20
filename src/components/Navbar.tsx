"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scissors, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '1rem 0' : '2rem 0',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        background: scrolled ? 'rgba(10, 8, 6, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(230, 179, 83, 0.1)' : '1px solid transparent',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="#accueil" className="interactive" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none' }}>
            <Scissors size={28} color="var(--gold-primary)" />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '4px', color: 'var(--text-light)', fontWeight: 600 }}>
              MASTER <span style={{ color: 'var(--gold-primary)' }}>BARBER</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
            <a href="#accueil" className="nav-link interactive">Accueil</a>
            <a href="#concept" className="nav-link interactive">Concept</a>
            <a href="#tarifs" className="nav-link interactive">Tarifs</a>
            <a href="#contact" className="nav-link interactive">Contact</a>
            
            <a href="#contact" className="nav-btn interactive">
              Réserver
            </a>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="mobile-nav-toggle interactive" 
            onClick={() => setMobileMenuOpen(true)}
            style={{ background: 'none', border: 'none', color: 'var(--gold-primary)' }}
          >
            <Menu size={32} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'var(--bg-dark)',
              zIndex: 200,
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '4px', color: 'var(--text-light)', fontWeight: 600 }}>
                MASTER <span style={{ color: 'var(--gold-primary)' }}>BARBER</span>
              </div>
              <button 
                className="interactive"
                onClick={() => setMobileMenuOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--gold-primary)' }}
              >
                <X size={32} />
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
              <a href="#accueil" onClick={() => setMobileMenuOpen(false)} style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--text-light)', textDecoration: 'none' }}>Accueil</a>
              <a href="#concept" onClick={() => setMobileMenuOpen(false)} style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--text-light)', textDecoration: 'none' }}>Concept</a>
              <a href="#tarifs" onClick={() => setMobileMenuOpen(false)} style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--text-light)', textDecoration: 'none' }}>Tarifs</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--text-light)', textDecoration: 'none' }}>Contact</a>
              
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="nav-btn" style={{ marginTop: '2rem' }}>
                Réserver
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
