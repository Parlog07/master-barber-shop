import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Master Barber Shop | Casablanca',
  description: 'Master Barber Shop à Casablanca. L\'élégance rencontre la tradition. Salon de coiffure pour hommes moderne à Casablanca.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        {children}
        
        <footer className="section" style={{ backgroundColor: '#020202', borderTop: '1px solid rgba(230, 179, 83, 0.1)', paddingBottom: '2rem' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4vw', marginBottom: '4rem' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-display)' }}>MASTER BARBER</h3>
                <p style={{ color: 'var(--text-light)', opacity: 0.7, fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>L'excellence, le savoir-faire et la maîtrise parfaite de l'art de la coupe et de la barbe.</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', letterSpacing: '2px', fontFamily: 'var(--font-display)' }}>CONTACT</h4>
                <p style={{ color: 'var(--text-light)', opacity: 0.7, marginBottom: '0.5rem' }}>165-167 Avenue Mehdi Ben Barka</p>
                <p style={{ color: 'var(--text-light)', opacity: 0.7, marginBottom: '0.5rem' }}>Bourgogne Casablanca</p>
                <p style={{ color: 'var(--gold-primary)', marginTop: '1rem', fontSize: '1.2rem', fontFamily: 'var(--font-display)' }}>+212 656-559053</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', letterSpacing: '2px', fontFamily: 'var(--font-display)' }}>HORAIRES</h4>
                <p style={{ color: 'var(--text-light)', opacity: 0.7, marginBottom: '0.5rem' }}>Lundi - Dimanche</p>
                <p style={{ color: 'var(--text-light)', opacity: 0.7 }}>10:00 - 00:00</p>
              </div>
            </div>
            <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-light)', opacity: 0.5, fontSize: '0.8rem', letterSpacing: '1px' }}>
              © 2026 MASTER BARBER SHOP CASABLANCA. TOUS DROITS RÉSERVÉS.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
