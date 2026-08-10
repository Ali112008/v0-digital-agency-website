'use client';

import { useStore } from '@/store/useStore';
import { Code, Palette, Zap, TrendingUp, Smartphone, Target } from 'lucide-react';
import { useEffect, useState } from 'react';

const services = [
  {
    id: 'web-design',
    icon: Palette,
    title: 'Web Design',
    description: 'Beautiful, responsive designs that captivate and convert your audience.',
    color: 'from-primary to-blue-500',
  },
  {
    id: 'development',
    icon: Code,
    title: 'Development',
    description: 'Robust, scalable web applications built with cutting-edge technology.',
    color: 'from-accent to-orange-500',
  },
  {
    id: 'seo',
    icon: TrendingUp,
    title: 'SEO Optimization',
    description: 'Strategic SEO to boost your visibility and drive organic traffic.',
    color: 'from-secondary to-yellow-500',
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform apps that delight your users.',
    color: 'from-primary to-purple-500',
  },
  {
    id: 'marketing',
    icon: Target,
    title: 'Digital Marketing',
    description: 'Data-driven campaigns that deliver measurable business results.',
    color: 'from-accent to-red-500',
  },
  {
    id: 'performance',
    icon: Zap,
    title: 'Performance',
    description: 'Lightning-fast optimization for peak user experience.',
    color: 'from-secondary to-lime-500',
  },
];

export function Services() {
  const { selectedService, setSelectedService } = useStore();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-1/2 right-0 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-foreground/70">
            Comprehensive solutions to transform your digital presence and accelerate growth
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isSelected = selectedService === service.id;

            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(isSelected ? null : service.id)}
                className={`group cursor-pointer transition-all duration-300 ${
                  isVisible ? `animate-fadeInUp opacity-0` : 'opacity-0'
                } hover:scale-105`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`h-full p-8 rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? `border-primary/50 bg-gradient-to-br ${service.color} shadow-2xl`
                      : 'border-border/50 bg-card hover:border-primary/30'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 ${
                      isSelected
                        ? 'bg-white/20'
                        : `bg-gradient-to-br ${service.color}`
                    }`}
                  >
                    <Icon size={24} className={isSelected ? 'text-white' : 'text-primary'} />
                  </div>

                  <h3 className={`text-xl font-semibold mb-3 ${isSelected ? 'text-white' : 'text-foreground'}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isSelected ? 'text-white/90' : 'text-foreground/70'}`}>
                    {service.description}
                  </p>

                  {isSelected && (
                    <div className="mt-6 pt-6 border-t border-white/20 animate-slideInDown">
                      <p className="text-white text-sm mb-4">
                        We leverage cutting-edge technology and industry best practices to deliver exceptional results that exceed expectations.
                      </p>
                      <button className="text-white font-semibold text-sm hover:gap-2 gap-1 inline-flex items-center transition-all">
                        Learn More →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
