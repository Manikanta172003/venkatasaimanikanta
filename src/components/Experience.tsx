import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { experienceEntries, experienceSubtitle } from '@/lib/portfolio-content';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  useEffect(() => {
    gsap.fromTo(".experience-title",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".experience-section",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    gsap.fromTo(".experience-card",
      { opacity: 0, x: -100, scale: 0.9 },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".experience-content",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    gsap.fromTo(".achievement-item",
      { opacity: 0, y: 30, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".achievements-list",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  return (
    <section className="experience-section py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="experience-title text-center mb-16">
          <h2 className="heading-primary text-5xl md:text-6xl font-bold gradient-text-rainbow mb-6 font-poppins">
            Professional Experience
          </h2>
          <p className="text-body text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-inter">
            {experienceSubtitle}
          </p>
        </div>

        <div className="experience-content space-y-8">
          {experienceEntries.map((experience) => (
            <article key={experience.company} className="experience-card glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-50 group-hover:opacity-70 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                  <div>
                    {experience.current && (
                      <div className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm font-semibold rounded-full mb-3">
                        Current Role
                      </div>
                    )}
                    <h3 className="heading-secondary text-3xl md:text-4xl font-bold text-foreground mb-2 font-poppins">
                      {experience.role}
                    </h3>
                    <div className="flex items-center space-x-2 mb-4">
                      <TrendingUp className="w-6 h-6 text-primary" />
                      <span className="text-xl md:text-2xl font-semibold text-primary">
                        {experience.company}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Calendar className="w-5 h-5 text-secondary" />
                      <span className="font-medium">{experience.dateRange}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Clock className="w-5 h-5 text-accent" />
                      <span className="font-medium">{experience.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="achievements-list space-y-6">
                  <h4 className="text-xl font-semibold text-foreground mb-2 font-poppins">
                    {experience.current ? 'Key Projects & Responsibilities' : 'Key Achievements & Responsibilities'}
                  </h4>

                  {experience.highlights.map((highlight, index) => {
                    const iconColor = ['text-primary', 'text-secondary', 'text-accent'][index % 3];

                    return (
                      <div key={highlight.title} className="achievement-item flex items-start space-x-4 p-6 glass-card rounded-2xl hover:bg-primary/5 transition-all duration-300">
                        <CheckCircle className={`w-6 h-6 ${iconColor} mt-1 flex-shrink-0`} />
                        <div>
                          <h5 className="font-semibold text-foreground mb-2">{highlight.title}</h5>
                          <p className="text-muted-foreground leading-relaxed">{highlight.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {experience.project && (
                  <div className="mt-8 pt-8 border-t border-primary/20">
                    <h5 className="text-lg font-semibold text-foreground mb-4 font-poppins">Project Delivered</h5>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 glass-card rounded-xl hover:bg-primary/5 transition-all duration-300">
                      <TrendingUp className="w-6 h-6 text-primary flex-shrink-0" />
                      <div className="flex-1">
                        <h6 className="font-semibold text-foreground">{experience.project.title}</h6>
                        <p className="text-sm text-muted-foreground">{experience.project.subtitle}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-primary/30 hover:bg-primary/10"
                        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                      >
                        View Project
                      </Button>
                    </div>
                  </div>
                )}

                <div className="mt-8 pt-8 border-t border-primary/20">
                  <h5 className="text-lg font-semibold text-foreground mb-4 font-poppins">
                    Technologies & Skills Applied
                  </h5>
                  <div className="flex flex-wrap gap-3">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="px-4 py-2 text-sm font-medium bg-gradient-primary/10 text-primary rounded-full border border-primary/30 hover:bg-primary/20 transition-colors"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;