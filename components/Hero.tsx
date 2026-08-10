'use client';

import { ArrowRight, Sparkles, Zap, Globe, Rocket, Users, TrendingUp, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    { icon: Zap, label: 'Lightning Fast' },
    { icon: Globe, label: 'Global Reach' },
    { icon: Rocket, label: 'Innovative' },
  ];

  const stats = [
    { number: '500+', label: 'Projects Delivered', color: 'text-primary' },
    { number: '98%', label: 'Client Satisfaction', color: 'text-accent' },
    { number: '50+', label: 'Team Members', color: 'text-secondary' },
  ];

  return (
    <section className="relative min-h-screen pt-20 overflow-hidden">
      {/* Enhanced animated background with multiple layers */}
      <div className="absolute inset-0 -z-10">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background" />
        
        {/* Animated orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/25 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent/25 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute -bottom-32 right-0 w-80 h-80 bg-primary/15 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80caff44_1px,transparent_1px),linear-gradient(to_bottom,#80caff44_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-120px)] md:min-h-auto">
            {/* Left Content */}
            <div className={`space-y-8 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full border border-primary/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <div className="relative flex items-center gap-2">
                  <Sparkles size={16} className="text-primary animate-pulse" />
                  <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Welcome to Digital Innovation</span>
                </div>
              </div>

              {/* Main Heading */}
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight tracking-tight text-balance">
                  <span className="block text-foreground">Create Your</span>
                  <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-gradientShift pb-2">
                    Digital Impact
                  </span>
                </h1>
              </div>

              {/* Description */}
              <p className="text-lg md:text-xl text-foreground/70 max-w-2xl leading-relaxed text-balance">
                Transform your vision into reality with cutting-edge digital solutions. We combine creative excellence with technical expertise to deliver results that matter.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-border/50 rounded-full backdrop-blur-sm hover:bg-white/10 hover:border-border transition-all duration-300"
                    >
                      <Icon size={16} className="text-primary" />
                      <span className="text-sm font-medium">{feature.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/40 transform hover:scale-105 flex items-center justify-center gap-2">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center gap-2">
                    Start Your Journey
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>

                <button className="group px-8 py-4 bg-white/5 border-2 border-primary/50 text-foreground rounded-full font-semibold hover:bg-primary/10 hover:border-primary transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2">
                  <Users size={20} />
                  Meet the Team
                </button>
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-3 gap-4 md:gap-6 pt-8 md:pt-12 border-t border-border/30">
                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2 group">
                    <div className="flex items-baseline gap-1">
                      <span className={`text-2xl sm:text-3xl md:text-4xl font-bold ${stat.color}`}>
                        {stat.number}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-foreground/60 group-hover:text-foreground/80 transition-colors">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual - Enhanced */}
            <div className={`relative h-full flex items-center justify-center ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
              {/* Main showcase card */}
              <div className="relative w-full max-w-md">
                {/* Glowing background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-secondary/20 rounded-3xl blur-3xl animate-pulse opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20 rounded-3xl blur-2xl animate-gradientShift opacity-60" />

                {/* Main card */}
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl overflow-hidden group hover:border-white/40 transition-all duration-500">
                  {/* Background shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="relative space-y-6">
                    {/* Icon */}
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:shadow-primary/40 transition-all duration-300">
                      <Rocket size={28} className="text-white" />
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-3">
                      <h3 className="text-2xl md:text-3xl font-bold">Creative Innovation</h3>
                      <p className="text-foreground/70 leading-relaxed">
                        Cutting-edge strategies tailored to elevate your brand and drive measurable business growth.
                      </p>
                    </div>

                    {/* Feature checkpoints */}
                    <div className="space-y-3 pt-6 border-t border-white/10">
                      {['Bespoke Design Solutions', 'Performance Optimization', 'Data-Driven Strategy'].map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="flex-shrink-0">
                            <CheckCircle2 size={20} className="text-primary" />
                          </div>
                          <span className="text-sm text-foreground/80">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Bottom accent */}
                    <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp size={18} className="text-accent" />
                        <span className="text-sm font-semibold text-accent">Growth Metrics</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-foreground">+250%</div>
                        <div className="text-xs text-foreground/60">Avg. ROI</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating accent elements */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
