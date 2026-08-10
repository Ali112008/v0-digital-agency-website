'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <footer className={`border-t border-border/30 bg-background/50 backdrop-blur-sm ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg" />
              <span className="font-bold text-lg">DigitalPulse</span>
            </div>
            <p className="text-foreground/60 text-sm">
              Transforming brands with creative digital solutions since 2020.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-foreground/60">
              {['Web Design', 'Development', 'SEO', 'Mobile Apps', 'Marketing'].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-primary transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-foreground/60">
              {['About Us', 'Portfolio', 'Blog', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-foreground/60">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Disclaimer'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/30 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-foreground/60 text-sm text-center sm:text-left">
              © 2024 DigitalPulse. All rights reserved.
            </p>
            <p className="text-foreground/60 text-sm flex items-center gap-1">
              Made with <Heart size={16} className="text-accent fill-accent" /> by DigitalPulse Team
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
