import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Camera,
  Code2,
  ExternalLink,
  Mail,
  X as XIcon,
} from "lucide-react";
import AchievementFlipCard from "@/components/AchievementFlipCard";
import Header from "@/components/Header";
import { GithubMark, InstagramMark, LinkedInMark } from "@/components/BrandIcons";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import RoleTicker from "@/components/RoleTicker";

type Project = {
  name: string;
  description: string;
  technologies: string[];
  role: string;
  repository?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    name: "Talk2",
    description:
      "Contributed to an Indic-language voice assistant by exporting speech models to ONNX, packaging them for runtime use, and integrating translation and text-to-speech components. My work connected the speech models with the multilingual assistant pipeline.",
    technologies: ["ONNX Runtime", "ASR", "TTS", "Indic translation"],
    role: "Model export & integration",
    repository: "https://github.com/amanverma-98/Talk2-A-little-closer",
  },
  {
    name: "YouTube Chatbot",
    description:
      "Independently built an end-to-end Hindi/English YouTube RAG chatbot: it extracts video transcripts, embeds and indexes them in FAISS, then streams context-grounded answers with LangChain and Groq's Llama 3.1. The résumé reports 35% better answer relevance, 70% less manual video scrubbing, and 2.5-second response latency.",
    technologies: ["LangChain", "FAISS", "Google embeddings", "Groq · Llama 3.1"],
    role: "Built independently",
    repository: "https://github.com/amanverma-98/YouTube-Chatbot",
  },
  {
    name: "RecruitAI Agent",
    description:
      "Built and deployed a recruitment-assessment platform that automates 100+ MCQs across 10+ CS domains. I developed its four-agent LangGraph workflow and 15+ authenticated FastAPI endpoints, adding LLM guardrails, JSON validation, retries, and human review. The résumé reports 90% evaluation accuracy and 80% less manual effort.",
    technologies: ["LangGraph", "FastAPI", "PostgreSQL", "JWT", "Docker", "Groq"],
    role: "AI workflow & backend",
    repository: "https://github.com/amanverma-98/Recruitment-Agent",
    demo: "https://recruitment-agent-eight.vercel.app/login",
  },
  {
    name: "AyushCare",
    description:
      "Built AI-service components for a guided clinical-intake workflow, combining LLM processing with OCR, speech recognition, and speech synthesis to organize information from text, documents, and audio for clinician review. AyushCare supports intake and review; it is not a diagnostic system.",
    technologies: ["LLM workflows", "OCR", "ASR / TTS", "Information extraction"],
    role: "AI service contributor",
    repository: "https://github.com/amanverma-98/AyushCare",
    demo: "https://ayush-care-kiosk.vercel.app/",
  },
  {
    name: "OrbionX",
    description:
      "As ML Developer and Team Lead, engineered orbital features for a Random Forest risk classifier and paired its predictions with geometric checks. The model was explored using synthetic data, so its results are experimental rather than operational orbital-risk predictions.",
    technologies: ["scikit-learn", "Random Forest", "Feature engineering"],
    role: "ML Developer & Team Lead",
    repository: "https://github.com/amanverma-98/NITD-OrbionX",
    demo: "https://nitd-orbion-x-w7g8.vercel.app/",
  },
  {
    name: "AwadhLease",
    description:
      "Contributed backend AI assistant workflows and LLM-based maintenance classification for a property-management platform, organizing requests into categories that support property operations and analytics. Predictive features remain prototype work.",
    technologies: ["LLM classification", "AI assistant workflows", "Backend"],
    role: "AI backend contributor",
    repository: "https://github.com/amanverma-98/AwadhLease",
    demo: "https://awadh-lease.vercel.app/",
  },
];

const experience = [
  {
    name: "Machine Learning Centre of Excellence (MLCoE)",
    period: "Aug 2025 — Present",
    role: "AI Engineer",
    location: "",
    description:
      "Architected and deployed RecruitAI, an agentic recruitment platform automating 100+ MCQs across 10+ CS domains. Built a four-agent evaluation workflow and 15+ secure REST APIs with FastAPI, JWT, Docker, Render, and Vercel; added guardrails, JSON validation, retries, and human-in-the-loop review for production use.",
  },
  {
    name: "Applied AI / ML projects",
    period: "",
    role: "Project contributions",
    location: "",
    description:
      "Contributed AI-service components to AyushCare for multimodal clinical intake and clinician review; led ML development on OrbionX, engineering orbital features for a synthetic-data Random Forest model with geometric checks; and built backend assistant and maintenance-classification workflows for AwadhLease. These contributions span applied NLP, speech/document processing, classical ML, and AI integration, with experimental or prototype capabilities clearly identified.",
  },
  {
    name: "Education",
    period: "2024 — 2028",
    role: "B.Tech. · Computer Science Engineering (AI/ML)",
    location: "",
    description:
      "Current CGPA: 8.87. Won several academic awards and cash prizes in ST, PUT, and UT examinations.",
  },
];

const skillGroups = [
  {
    title: "LANGUAGES",
    skills: ["Python", "C", "C++"],
  },
  {
    title: "AI / ML",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "LLMs",
      "RAG",
      "AI Agents",
      "ASR",
      "TTS",
      "OCR",
    ],
  },
  {
    title: "FRAMEWORKS",
    skills: ["LangChain", "LangGraph", "FastAPI", "scikit-learn", "PyTorch"],
  },
  {
    title: "DATABASES",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "FAISS",
      "Git",
      "GitHub",
      "Docker",
      "Render",
      "Vercel",
    ],
  },
];

const achievements = [
  {
    title: "Runner-up · GeeksforGeeks",
    description:
      "Led my team to runner-up at a national-level hackathon co-powered by GeeksforGeeks, competing against 500+ participants.",
    photo: "GeeksforGeeks.jpeg",
  },
  {
    title: "Runner-up · HackForge",
    description:
      "Our team placed runner-up among 200+ participants at CodeHive's HackForge, hosted at Thoughtworks Technologies, Noida.",
    photo: "HackForge.JPG",
  },
  {
    title: "Best Innovation · AlgoNex 1.0",
    description:
      "Guided my team to the Best Innovation award at AlgoNex 1.0 at Maya Devi University, Dehradun, competing among 250+ teams from 6 states.",
    photo: "AlgoNex.jpeg",
  },
  {
    title: "Rank 4 · Agentic Premier League",
    description:
      "Team OMEGA built an agentic SaaS platform for rental payments and property records, finishing 4th among 150+ teams at GDG Lucknow's Agentic Premier League.",
    photo: "AgenticPremierLeague.jpg",
  },
  {
    title: "Top 5 · HackIndia-NIT Delhi",
    description:
      "My team placed in the top five among 1,500 teams at NIT Delhi's social-impact-focused hackathon.",
    photo: "HackIndia-NITDelhi.jpeg",
  },
  {
    title: "500+ problems · LeetCode",
    description:
      "Solved 500+ problems on LeetCode, alongside competitive-programming practice in data structures and algorithms.",
    photo: "LeetCode.png",
  },
];

function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="section-index">
        <span className="section-number">{index}</span>
        <span> / {label}</span>
      </p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function SocialCard({
  href,
  label,
  handle,
  icon: Icon,
}: {
  href?: string;
  label?: string;
  handle?: string;
  icon?: LucideIcon;
}) {
  if (!href || !label || !Icon) {
    return <div className="social-card social-card-empty" aria-hidden="true" />;
  }

  const isEmailLink =
    href.startsWith("mailto:") || href.startsWith("https://mail.google.com/mail/");

  return (
    <a
      className="social-card"
      href={href}
      target={isEmailLink ? undefined : "_blank"}
      rel={isEmailLink ? undefined : "noreferrer"}
    >
      <Icon aria-hidden="true" size={18} />
      <span>
        <strong>{label}</strong>
        <small>{handle}</small>
      </span>
      <ArrowUpRight aria-hidden="true" className="social-arrow" size={15} />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        <section className="hero-section" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-badge">
                <span />
                AI ENGINEER
              </p>
              <h1 className="hero-title">
                AMAN
                <br />
                VERMA
              </h1>
              <p aria-label="AI and machine-learning focus" className="hero-role">
                <RoleTicker />
              </p>
              <p className="hero-description">
                AI Engineer building and deploying agentic, retrieval, and
                language technologies for real-world workflows.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  See the work <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a className="button button-secondary" href="#contact">
                  Get in touch <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="button button-secondary" href="#resume">
                  Résumé <ArrowDownToLine size={15} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-socials">
                <a href="https://github.com/amanverma-98" aria-label="GitHub" target="_blank" rel="noreferrer">
                  <GithubMark />
                </a>
                <a href="https://www.linkedin.com/in/aman-verma-8126b7324" aria-label="LinkedIn" target="_blank" rel="noreferrer">
                  <LinkedInMark />
                </a>
                <a href="https://x.com/coderaman18" aria-label="X" target="_blank" rel="noreferrer">
                  <XIcon size={18} aria-hidden="true" />
                </a>
                <a href="https://medium.com/@coderaman18" aria-label="Medium" target="_blank" rel="noreferrer">
                  <BookOpen size={18} aria-hidden="true" />
                </a>
                <a href="https://www.instagram.com/amanverma._18/" aria-label="Instagram" target="_blank" rel="noreferrer">
                  <InstagramMark />
                </a>
                <a href="mailto:amanverma3789@gmail.com" aria-label="Email">
                  <Mail size={18} aria-hidden="true" />
                </a>
              </div>
              <figure className="hero-portrait">
                <Image
                  alt="Aman Verma presenting at an event"
                  className="hero-portrait-image"
                  height={1200}
                  priority
                  sizes="(max-width: 680px) 72vw, (max-width: 900px) 31vw, 350px"
                  src="/assets/Aman-Verma.webp"
                  width={1070}
                />
              </figure>
            </div>
            <a className="hero-scroll" href="#about">
              <span>Scroll</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="content-section about-section" id="about">
          <span className="about-watermark" aria-hidden="true">18</span>
          <Reveal>
            <SectionHeading
              index="01"
              label="ABOUT"
              title={"AI ENGINEER,\nBUILDING FOR PRODUCTION"}
            />
          </Reveal>
          <div className="about-columns">
            <Reveal>
              <p className="column-label column-label-blue">THE WORK</p>
              <p className="about-prose">
                I&apos;m an AI Engineer who genuinely enjoys figuring out what
                happens behind the scenes when AI works. Building intelligent
                agents, designing RAG pipelines, connecting tools, and making
                multiple agents work together to solve real problems — that&apos;s
                what I find interesting. I mostly work around Machine Learning,
                Deep Learning, Generative AI, and Agentic AI, using Python,
                PyTorch, LangChain, LangGraph, FastAPI, and Docker.
              </p>
              <p className="about-prose">
                Currently, at the Machine Learning Centre of Excellence
                (MLCoE), I&apos;m building Recruit.AI, an agentic recruitment and
                assessment platform. I&apos;ve also worked on multilingual RAG
                chatbots, NLP systems, and neural network-based prediction
                models. I&apos;m a little too invested in hackathons, and
                experiences like VisionX, HackForge, and a few others have made
                building under ridiculous deadlines even more fun. I&apos;ve led
                our team in hackathons.
              </p>
              <p className="about-prose">
                Outside of projects, I&apos;m usually grinding LeetCode (500+
                problems), exploring research papers, or experimenting with
                ideas that randomly cross my mind. I enjoy writing occasionally
                too, mostly to understand things better and make sense of what
                I&apos;m building. At the end of the day, I want to build AI that
                goes beyond impressive demos and actually makes a difference
                when someone depends on it.
              </p>
            </Reveal>
            <Reveal>
              <p className="column-label column-label-pink">THE REST OF IT</p>
              <p className="about-prose">
                Off the clock, I&apos;m almost entirely a cricket problem.
                Virat Kohli is the greatest, and it&apos;s not just about the
                runs, centuries, or records. It&apos;s the ego, aggression,
                attitude, and that unreasonable belief that no situation is
                ever bigger than him. That stare, those celebrations, and that
                cover drive — I could watch them forever. RCB has a special
                place in my heart too. The heartbreaks, the comebacks, and all
                those seasons that tested every bit of loyalty. Some loyalties
                just don&apos;t need trophies to survive.
              </p>
              <p className="about-prose">
                Apart from cricket, I&apos;m into AI/ML, grinding LeetCode
                (500+ problems), exploring research papers, and experimenting
                with random ideas that sometimes turn into actual projects. I
                also enjoy writing occasionally, mostly to make sense of
                what&apos;s going on inside my head. And if I&apos;m not doing
                any of that, there&apos;s a pretty good chance I&apos;m watching
                Kohli bat or rewatching one of his innings.
              </p>
            </Reveal>
          </div>
          <div className="about-stats" aria-label="Selected details">
            <div className="stat-cell">
              <strong>8.87</strong>
              <span>CGPA</span>
            </div>
            <div className="stat-cell">
              <strong>500+</strong>
              <span>LEETCODE PROBLEMS SOLVED</span>
            </div>
            <div className="stat-cell">
              <strong>05</strong>
              <span>HACKATHON HONORS</span>
            </div>
            <div className="stat-cell">
              <strong>06</strong>
              <span>FEATURED PROJECTS</span>
            </div>
          </div>
        </section>

        <section className="content-section" id="experience">
          <Reveal>
            <SectionHeading
              index="02"
              label="EXPERIENCE"
              title="WHERE I'VE CONTRIBUTED"
            />
          </Reveal>
          <div className="experience-list">
            {experience.map((item) => {
              return (
                <Reveal className="experience-entry" key={item.name}>
                  <article className="experience-card">
                    <div className="experience-card-heading">
                      <div>
                        <p className="experience-company">{item.name}</p>
                        {item.period ? <span className="experience-period">{item.period}</span> : null}
                      </div>
                    </div>
                    <h3>{item.role}</h3>
                    {item.location ? <p className="experience-location">{item.location}</p> : null}
                    <p className="experience-detail">{item.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="content-section resume-section" id="resume">
          <Reveal>
            <SectionHeading
              index="03"
              label="RESUME"
              title="THE ONE-PAGER"
            />
          </Reveal>
          <div className="resume-preview">
            <Image
              src="/assets/Resume-Aman.webp"
              alt="Aman Verma one-page résumé"
              width={1347}
              height={1743}
            />
          </div>
          <div className="section-cta resume-actions">
            <a className="text-link" href="/assets/Resume-Aman.pdf" target="_blank" rel="noreferrer">
              Open résumé <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a className="text-link" href="/assets/Resume-Aman.pdf" download>
              Download PDF <ArrowDownToLine size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="content-section" id="projects">
          <Reveal>
            <SectionHeading
              index="04"
              label="SELECTED WORK"
              title="THINGS I BUILT"
              description="AI and machine-learning contributions, with each project’s scope made clear."
            />
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => {
              return (
                <Reveal key={project.name} delay={(index % 2) * 0.06}>
                  <article className="project-card">
                    <div className="project-heading">
                      <h3>{project.name}</h3>
                      <span className="project-role">{project.role}</span>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tags">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    <div className="project-footer">
                      <div className="project-links">
                        {project.repository ? (
                          <a
                            href={project.repository}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View ${project.name} source on GitHub`}
                          >
                            <GithubMark size={15} />
                            <span>Source</span>
                          </a>
                        ) : null}
                        {project.demo ? (
                          <a className="demo-link" href={project.demo} target="_blank" rel="noreferrer">
                            Live demo <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="section-cta">
            <a className="text-link" href="https://github.com/amanverma-98" target="_blank" rel="noreferrer">
              All repositories on GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="content-section writing-section" id="writing">
          <Reveal>
            <SectionHeading
              index="05"
              label="WRITING"
              title="I WRITE THINGS DOWN"
              description="Find my writing and curated lists on Medium."
            />
          </Reveal>
          <div className="writing-grid">
            <a
              className="writing-profile-card"
              href="https://medium.com/@coderaman18"
              target="_blank"
              rel="noreferrer"
            >
              <span className="writing-profile-type">
                <BookOpen aria-hidden="true" size={18} />
                MEDIUM / CURATED LISTS
              </span>
              <strong>@coderaman18</strong>
              <span className="writing-profile-copy">
                Explore my profile and curated lists on Medium.
              </span>
              <span className="writing-profile-link">
                Visit Medium profile <ArrowUpRight aria-hidden="true" size={15} />
              </span>
            </a>
          </div>
        </section>

        <section className="content-section" id="skills">
          <Reveal>
            <SectionHeading
              index="06"
              label="TOOLKIT"
              title="WHAT I WORK WITH"
            />
          </Reveal>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <Reveal key={group.title}>
                <article className="skill-card">
                  <h3>{group.title}</h3>
                  <div className="skill-list">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="receipts-section">
            <Reveal>
              <SectionHeading
                index="07"
                label="RECEIPTS"
                title="THINGS I WON"
              />
            </Reveal>
            <div className="receipts-grid">
              {achievements.map((achievement) => (
                <AchievementFlipCard
                  description={achievement.description}
                  key={achievement.title}
                  photo={`/assets/${achievement.photo}`}
                  title={achievement.title}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="content-section" id="contact">
          <Reveal>
            <SectionHeading
              index="08"
              label="CONTACT"
              title="SAY SOMETHING"
              description="Hiring, collaborating, building ambitious things, or talking about a little Kohli-inspired aggression, ego and self-belief. The form goes straight to my inbox."
            />
          </Reveal>
          <div className="contact-grid">
            <Reveal>
              <ContactForm />
            </Reveal>
            <Reveal>
              <div className="social-grid">
                <SocialCard
                  href="https://github.com/amanverma-98"
                  label="GitHub"
                  handle="amanverma-98"
                  icon={Code2}
                />
                <SocialCard
                  href="https://www.linkedin.com/in/aman-verma-8126b7324"
                  label="LinkedIn"
                  handle="aman-verma-8126b7324"
                  icon={BriefcaseBusiness}
                />
                <SocialCard
                  href="https://x.com/coderaman18"
                  label="X"
                  handle="@coderaman18"
                  icon={XIcon}
                />
                <SocialCard
                  href="https://medium.com/@coderaman18"
                  label="Medium"
                  handle="coderaman18"
                  icon={BookOpen}
                />
                <SocialCard
                  href="https://www.instagram.com/amanverma._18/"
                  label="Instagram"
                  handle="amanverma._18"
                  icon={Camera}
                />
                <SocialCard
                  href="https://leetcode.com/u/coder_aman_18/"
                  label="LeetCode"
                  handle="coder_aman_18"
                  icon={Code2}
                />
                <SocialCard
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=amanverma3789@gmail.com"
                  label="Email"
                  handle="amanverma3789@gmail.com"
                  icon={Mail}
                />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#top">AMAN<span>.</span></a>
        <span>AI ENGINEER</span>
        <a href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
      </footer>
    </>
  );
}
