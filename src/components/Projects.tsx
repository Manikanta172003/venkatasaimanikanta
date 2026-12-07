import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';
import stockDashboardImg from '@/assets/project-stock-dashboard.jpg';
import cryptoPredictionImg from '@/assets/project-crypto-prediction.jpg';
import fakeNewsDetectionImg from '@/assets/project-fake-news-detection.jpg';
import { featuredProjects, type FeaturedProject } from '@/lib/portfolio-content';

gsap.registerPlugin(ScrollTrigger);

const projectImages = {
  stock: stockDashboardImg,
  crypto: cryptoPredictionImg,
  fakeNews: fakeNewsDetectionImg,
};

const ProjectCard = ({ project }: { project: FeaturedProject }) => {
  const image = project.image ? projectImages[project.image] : undefined;

  return (
    <article
      className={`project-card glass-card rounded-2xl group ${
        project.flagship ? 'md:col-span-2 p-8 md:p-10 ring-2 ring-primary/50 bg-gradient-to-br from-primary/5 to-transparent' : 'p-6'
      }`}
    >
      {image && (
        <div className="w-full h-48 rounded-xl mb-6 relative overflow-hidden">
          <img
            src={image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-muted-foreground">{project.category}</span>
          {project.badge && (
            <span className="max-w-full px-3 py-1 text-xs font-medium bg-primary text-background rounded-full whitespace-normal">
              {project.badge}
            </span>
          )}
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-muted-foreground text-sm leading-relaxed max-w-4xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
            >
              {technology}
            </span>
          ))}
        </div>

        {project.note && <p className="text-xs text-muted-foreground">{project.note}</p>}

        {(project.githubUrl || project.demoUrl) && (
          <div className="flex gap-3 pt-2">
            {project.githubUrl && (
              <Button
                variant="outline"
                size="sm"
                className="w-full glass-card border-primary/30 hover:border-primary group/btn"
                asChild
              >
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="group-hover/btn:scale-110 transition-transform" />
                  View Code
                </a>
              </Button>
            )}
            {project.demoUrl && (
              <Button
                variant="outline"
                size="sm"
                className="glass-card border-primary/30 hover:border-primary group/btn"
                asChild
              >
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="group-hover/btn:scale-110 transition-transform" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

const Projects = () => {
  useEffect(() => {
    gsap.fromTo(".projects-title",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-section",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    gsap.fromTo(".project-card",
      { opacity: 0, y: 80, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  return (
    <section id="projects" className="projects-section py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="projects-title text-center mb-20">
          <h2 className="heading-primary text-5xl md:text-6xl font-bold gradient-text-rainbow mb-6 font-poppins">
            Featured Projects
          </h2>
          <p className="text-body text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-inter">
            Showcasing professional-grade solutions with advanced technical implementations and real-world impact
          </p>
        </div>

        <div className="projects-grid grid md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;