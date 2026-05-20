"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Scissors } from "lucide-react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 300]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    // Custom cursor hover detection
    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).tagName === 'A' || (e.target as HTMLElement).tagName === 'BUTTON' || (e.target as HTMLElement).closest('.interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      {/* Custom Cursor */}
      <div 
        className={`custom-cursor ${isHovering ? 'hover' : ''}`} 
        style={{ left: mousePosition.x, top: mousePosition.y }}
      />

      {/* Hero Section */}
      <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
        {/* Animated Background */}
        <div style={{ position: 'absolute', width: '100%', height: '100%', zIndex: -1 }}>
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3, filter: 'sepia(100%) hue-rotate(5deg) saturate(200%)' }}
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-hairdresser-cutting-hair-in-a-barbershop-4122-large.mp4" type="video/mp4" />
          </video>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, var(--bg-dark))' }} />
        </div>

        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity, textAlign: 'center' }}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ duration: 1, delay: 0.5 }}
            style={{ marginBottom: '2rem' }}
          >
            <Scissors size={60} color="var(--gold-primary)" strokeWidth={1} style={{ margin: '0 auto' }} />
          </motion.div>
          <h1 className="huge-title interactive">MASTER</h1>
          <h1 className="huge-title interactive" style={{ marginTop: '-4vw' }}>BARBER</h1>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.5rem, 2vw, 2.5rem)', color: 'var(--gold-light)', marginTop: '2rem' }}>
            L'élégance rencontre la tradition.
          </p>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="marquee-wrapper interactive">
        <div className="marquee-content">
          L'ART DE LA COUPE • PRÉCISION • EXCELLENCE • SUR-MESURE • CASABLANCA • L'ART DE LA COUPE • PRÉCISION • EXCELLENCE • SUR-MESURE • CASABLANCA • 
        </div>
      </div>

      {/* Intro Concept */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
            >
              <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', color: 'var(--gold-primary)', marginBottom: '3rem' }}>
                LÀ OÙ LA COUPE DEVIENT UNE ŒUVRE D'ART
              </h2>
              <p style={{ fontSize: 'clamp(1.2rem, 1.5vw, 1.8rem)', color: 'var(--text-light)', fontWeight: 300, lineHeight: 1.8 }}>
                Le mot Master symbolise l'excellence, le savoir-faire et la maîtrise parfaite de l'art de la coupe et de la barbe. Ici, chaque détail est travaillé avec précision, chaque geste est assuré, chaque style est personnalisé.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Services / Pricing */}
      <section id="tarifs" className="section bg-gold" style={{ marginTop: '10vw' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', color: 'var(--bg-dark)', marginBottom: '5vw' }}>LA CARTE</h2>
            <p style={{ color: 'var(--bg-dark)', fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.2rem', marginBottom: '4rem', opacity: 0.8 }}>Salon de coiffure hommes moderne Casablanca</p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5vw' }}>
            {/* Column 1 */}
            <div>
              <h3 style={{ fontSize: '2rem', borderBottom: '2px solid var(--bg-dark)', paddingBottom: '1rem', marginBottom: '2rem', color: 'var(--bg-dark)' }}>Les Coupes</h3>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Coupe + Barbe</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>100 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Coupe</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>70 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Barbe Complète</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>40 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Coupe Enfant</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>50 Dh</span>
              </div>

              <h3 style={{ fontSize: '2rem', borderBottom: '2px solid var(--bg-dark)', paddingBottom: '1rem', marginBottom: '2rem', marginTop: '4rem', color: 'var(--bg-dark)' }}>Les Soins Capillaires</h3>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Lissage Protéine</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>400 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Lissage Keratine</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>300 Dh</span>
              </div>

              <h3 style={{ fontSize: '2rem', borderBottom: '2px solid var(--bg-dark)', paddingBottom: '1rem', marginBottom: '2rem', marginTop: '4rem', color: 'var(--bg-dark)' }}>Pédicure & Manucure</h3>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Pédicure</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>100 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Manucure</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>60 Dh</span>
              </div>
            </div>

            {/* Column 2 */}
            <div>
              <h3 style={{ fontSize: '2rem', borderBottom: '2px solid var(--bg-dark)', paddingBottom: '1rem', marginBottom: '2rem', color: 'var(--bg-dark)' }}>Les Soins du Visage</h3>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Soin Professionnel</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>200 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Soin Académie</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>300 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Soin Hydratant</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>100 Dh</span>
              </div>

              <h3 style={{ fontSize: '2rem', borderBottom: '2px solid var(--bg-dark)', paddingBottom: '1rem', marginBottom: '2rem', marginTop: '4rem', color: 'var(--bg-dark)' }}>L'Art du Master</h3>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Tour d'oreille</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>30 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Brushing</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>30 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Épilation Complète</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>60 Dh</span>
              </div>

              <h3 style={{ fontSize: '2rem', borderBottom: '2px solid var(--bg-dark)', paddingBottom: '1rem', marginBottom: '2rem', marginTop: '4rem', color: 'var(--bg-dark)' }}>Les Colorations</h3>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Coloration Silver</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>500 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Les mèches</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>300 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Coloration Camouflage</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>100 Dh</span>
              </div>
              <div className="interactive pricing-row" style={{ borderColor: 'rgba(10,8,6,0.2)' }}>
                <span className="pricing-name" style={{ color: 'var(--bg-dark)', fontSize: '1.5rem', fontWeight: 500 }}>Décoloration</span>
                <span className="pricing-price" style={{ color: 'var(--bg-dark)', fontSize: '1.2rem', fontWeight: 600 }}>100 Dh</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Packs (Creative Cards) */}
      <section className="section" style={{ background: 'var(--bg-darker)' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', color: 'var(--text-light)', textAlign: 'center', marginBottom: '8vw' }}>
            NOS PACKS <span className="text-gold">SIGNATURE</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2vw' }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0 }}
            >
              <div className="creative-card interactive">
                <h3 style={{ fontSize: '2rem', color: 'var(--gold-primary)', marginBottom: '1rem', transition: 'color 0.5s' }}>Le Pack Master</h3>
                <p style={{ color: 'var(--text-light)', fontSize: '1rem', marginBottom: '2rem', minHeight: '60px', transition: 'color 0.5s' }}>
                  Coupe + Barbe + Shampooing + Brushing + Gommage
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <span style={{ color: 'var(--gold-light)', fontSize: '2.5rem', fontFamily: 'var(--font-display)', transition: 'color 0.5s' }}>120 Dh</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <div className="creative-card interactive">
                <h3 style={{ fontSize: '2rem', color: 'var(--gold-primary)', marginBottom: '1rem', transition: 'color 0.5s' }}>Le Master Prestige</h3>
                <p style={{ color: 'var(--text-light)', fontSize: '1rem', marginBottom: '2rem', minHeight: '60px', transition: 'color 0.5s' }}>
                  Coupe + Barbe + Shampooing + Protéines
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <span style={{ color: 'var(--gold-light)', fontSize: '2.5rem', fontFamily: 'var(--font-display)', transition: 'color 0.5s' }}>500 Dh</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="creative-card interactive">
                <h3 style={{ fontSize: '2rem', color: 'var(--gold-primary)', marginBottom: '1rem', transition: 'color 0.5s' }}>Le Master Relax</h3>
                <p style={{ color: 'var(--text-light)', fontSize: '1rem', marginBottom: '2rem', minHeight: '60px', transition: 'color 0.5s' }}>
                  Manucure + Pédicure + Soin Académie
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <span style={{ color: 'var(--gold-light)', fontSize: '2.5rem', fontFamily: 'var(--font-display)', transition: 'color 0.5s' }}>400 Dh</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="creative-card interactive">
                <h3 style={{ fontSize: '2rem', color: 'var(--gold-primary)', marginBottom: '1rem', transition: 'color 0.5s' }}>Le Master Signature</h3>
                <p style={{ color: 'var(--text-light)', fontSize: '1rem', marginBottom: '2rem', minHeight: '60px', transition: 'color 0.5s' }}>
                  Manucure + Pédicure + Soin Professionnel
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <span style={{ color: 'var(--gold-light)', fontSize: '2.5rem', fontFamily: 'var(--font-display)', transition: 'color 0.5s' }}>300 Dh</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <motion.div 
          style={{ y: yParallax, position: 'absolute', top: 0, left: 0, width: '100%', height: '150%', zIndex: -1, opacity: 0.2 }}
        >
          <div style={{ fontSize: '30vw', fontFamily: 'var(--font-display)', color: 'var(--gold-primary)', whiteSpace: 'nowrap', opacity: 0.2, fontWeight: 900 }}>
            MASTER
          </div>
        </motion.div>
        
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', color: 'var(--text-light)', marginBottom: '2rem' }}>
            PRÊT POUR L'EXCELLENCE ?
          </h2>
          <p style={{ color: 'var(--gold-primary)', fontSize: 'clamp(1.5rem, 2vw, 2.5rem)', fontFamily: 'var(--font-serif)', fontStyle: 'italic', marginBottom: '4rem' }}>
            +212 656-559053
          </p>
          <button className="gold-btn interactive">
            RÉSERVER VOTRE SÉANCE
          </button>
        </div>
      </section>
    </div>
  );
}
