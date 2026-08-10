'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  const { scrollY, setScrollY, isMenuOpen, setIsMenuOpen, activeNavItem, setActiveNavItem } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const newScrollY = window.scrollY;
      setScrollY(newScrollY);
      setIsScrolled(newScrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollY]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border/50 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 animate-fadeInDown">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">DA</span>
          </div>
          <span className="font-bold text-xl hidden sm:inline">DigitalPulse</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => setActiveNavItem(item.toLowerCase())}
              className={`text-sm font-medium transition-colors duration-300 ${
                activeNavItem === item.toLowerCase()
                  ? 'text-primary'
                  : 'text-foreground/60 hover:text-foreground'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* CTA Button + Mobile Menu */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105">
            Get Started
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-accent/10 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md animate-slideInDown">
          <div className="px-4 py-4 space-y-3">
            {['Home', 'Services', 'Portfolio', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveNavItem(item.toLowerCase());
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-accent/10 rounded-lg transition-colors"
              >
                {item}
              </button>
            ))}
            <button className="w-full mt-4 px-6 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
