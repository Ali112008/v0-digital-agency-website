'use client';

import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'TechFlow Platform',
    category: 'Web Development',
    description: 'An AI-powered project management platform',
    image: 'bg-gradient-to-br from-primary/40 to-blue-500/40',
    tags: ['React', 'Next.js', 'AI', 'Dashboard'],
  },
  {
    id: 2,
    title: 'EcoWear E-commerce',
    category: 'E-commerce',
    description: 'Sustainable fashion e-commerce platform',
    image: 'bg-gradient-to-br from-accent/40 to-orange-500/40',
    tags: ['Commerce', 'Design', 'Mobile', 'SEO'],
  },
  {
    id: 3,
    title: 'FinanceTracker Mobile',
    category: 'Mobile App',
    description: 'Personal finance management application',
    image: 'bg-gradient-to-br from-secondary/40 to-yellow-500/40',
    tags: ['Mobile', 'App', 'Analytics', 'Security'],
  },
  {
    id: 4,
    title: 'HealthHub Platform',
    category: 'SaaS',
    description: 'Healthcare management system',
    image: 'bg-gradient-to-br from-primary/40 to-purple-500/40',
    tags: ['SaaS', 'Healthcare', 'Integration', 'API'],
  },
  {
    id: 5,
    title: 'CreativeStudio Website',
    category: 'Web Design',
    description: 'Agency portfolio with animations',
    image: 'bg-gradient-to-br from-accent/40 to-red-500/40',
    tags: ['Design', 'Animation', 'Portfolio', 'UX'],
  },
  {
    id: 6,
    title: 'DataInsight Dashboard',
    category: 'Analytics',
    description: 'Real-time analytics dashboard',
    image: 'bg-gradient-to-br from-secondary/40 to-lime-500/40',
    tags: ['Dashboard', 'Analytics', 'Real-time', 'Charts'],
  },
];

export function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-lg text-foreground/70">
            Showcase of our latest projects and creative work
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`group cursor-pointer rounded-2xl overflow-hidden border border-border/30 hover:border-primary/50 transition-all duration-300 ${
                isVisible ? `animate-fadeInUp opacity-0` : 'opacity-0'
              } hover:shadow-2xl hover:shadow-primary/20`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image */}
              <div className={`h-64 relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 ${project.image}`}>
                <div className={`absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-end justify-start p-6`}>
                  {hoveredId === project.id && (
                    <div className="animate-slideInUp">
                      <p className="text-white text-sm font-medium">{project.category}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 bg-card">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-foreground/70 text-sm mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover Action */}
                {hoveredId === project.id && (
                  <button className="w-full py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all animate-fadeInUp">
                    <ExternalLink size={16} className="inline mr-2" />
                    View Project
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
