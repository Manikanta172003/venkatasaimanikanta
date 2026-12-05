import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import icons from lucide-react
import { Award, BarChart3, Code2, Database, FileText, GitBranch } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);
const skillGroups = [
  {
    name: 'Data & BI',
    icon: BarChart3,
    skills: ['SQL', 'Python (Pandas, NumPy)', 'Power BI', 'Excel', 'Data Visualization'],
  },
  {
    name: 'Databases & APIs',
    icon: Database,
    skills: ['PostgreSQL', 'MySQL', 'FastAPI'],
  },
  {
    name: 'OCR & Computer Vision',
    icon: FileText,
    skills: ['PaddleOCR', 'EasyOCR', 'Tesseract', 'CRNN', 'YOLOv8', 'Vision Transformers (ViT)', 'OpenCV'],
  },
  {
    name: 'AI & ML',
    icon: Code2,
    skills: ['LLMs', 'AI agents', 'NLP', 'scikit-learn', 'XGBoost'],
  },
  {
    name: 'Tools',
    icon: GitBranch,
    skills: ['Git', 'AWS (basic)'],
  },
];

const certifications = [
  'Claude Certified Developer - Foundations (Anthropic, 2026)',
  'AWS Professional (Inventeq, 2025)',
  'AWS Academy Graduate: Cloud Foundations and ML Foundations (2023)',
];
const About = () => {
  useEffect(() => {
    // Animate profile image
    gsap.fromTo(".profile-image", {
      opacity: 0,
      x: -100,
      scale: 0.8
    }, {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".about-section",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });

    // Animate bio text
    gsap.fromTo(".bio-text", {
      opacity: 0,
      y: 50
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".about-section",
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play none none reverse"
      }
    });

    // Stagger skill icons animation
    gsap.fromTo(".skill-item", {
      opacity: 0,
      y: 30,
      scale: 0.8
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "back.out(1.7)",
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".skills-grid",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });
  }, []);
  return <section className="about-section py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image Placeholder */}
          <div className="profile-image flex justify-center md:justify-start">
            <div className="relative rounded-sm mx-[48px] my-[28px] px-[2px] py-[2px]">
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-primary p-1 animate-pulse-glow">
                <div className="w-full h-full rounded-full bg-background" />
              </div>
              
              {/* Profile image */}
              <img src="/lovable-uploads/7dec3bda-d9d2-4b89-9787-6f246188fbf9.png" alt="K. Venkata Sai Manikanta" className="relative z-10 w-80 h-80 rounded-full object-cover border-4 border-primary/20 hover:scale-105 transition-transform duration-500" />
              
              {/* Floating particles around image */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => <div key={i} className="absolute w-2 h-2 bg-primary rounded-full opacity-60 animate-float" style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.5}s`
              }} />)}
              </div>
            </div>
          </div>

          {/* Bio and Skills */}
          <div className="space-y-8">
            {/* Bio */}
            <div className="bio-text">
              <h2 className="heading-primary text-5xl md:text-6xl font-bold mb-8 gradient-text-rainbow font-poppins">
                About Me
              </h2>
              <p className="text-body text-xl md:text-2xl text-muted-foreground leading-relaxed font-inter">
                Data Analyst and Associate Consultant (Data Ops) at Aquarient Technologies with about 1.5 years of experience across clinical, engineering and automation data. I build schema-driven extraction tools and computer vision pipelines that convert PDFs and electrical diagrams into structured, analysis-ready data at around 90% accuracy, and I report results to stakeholders with SQL, Power BI and Python. Claude Certified Developer (Anthropic).
              </p>
            </div>

            {/* Enhanced Skills Grid */}
            <div className="skills-grid">
              <h3 className="heading-secondary text-3xl md:text-4xl font-semibold mb-8 text-foreground font-poppins">
                Technical Skills
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {skillGroups.map((group, index) => (
                  <div 
                    key={group.name} 
                    className="skill-item skill-card glass-card p-6 rounded-2xl group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <group.icon size={28} className="text-primary skill-icon group-hover:scale-110 transition-all duration-500" />
                      <h4 className="text-base font-semibold text-foreground font-inter">{group.name}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span key={skill} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="certifications-list">
              <h3 className="heading-secondary text-2xl md:text-3xl font-semibold mb-5 text-foreground font-poppins">
                Certifications
              </h3>
              <div className="space-y-3">
                {certifications.map((certification) => (
                  <div key={certification} className="glass-card p-4 rounded-2xl flex items-start gap-3">
                    <Award className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <p className="text-sm md:text-base text-foreground/90 font-inter">{certification}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default About;