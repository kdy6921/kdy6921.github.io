/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  ExternalLink, 
  Mail, 
  Linkedin, 
  Calendar, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Presentation,
  ChevronRight,
  Code2
} from 'lucide-react';

// --- DATA CONFIGURATION ---
// 이 부분을 수정하여 본인의 정보로 업데이트하세요.
const PROFILE = {
  name: "Daeyeon Kim",
  title: "Full-stack Engineer & Product Enthusiast",
  email: "polaris6921@gmail.com",
  location: "Seoul, South Korea",
  github: "https://github.com/polaris6921?tab=repositories",
  linkedin: "https://www.linkedin.com/in/daeyeon-kim-123630140/",
  bio: "사용자 중심의 가치를 창출하는 개발자입니다. 복잡한 문제를 단순화하고, 확장 가능한 시스템을 설계하는 것에 열정이 있습니다."
};

const EXPERIENCES = [
  {
    company: "망고부스트코리아",
    role: "System Software Engineer",
    period: "2023.12~",
    description: "네트워크 가속기인 TOE를 지원하는 라이브러리 개발 및 사내 검증 시스템 자동화 서비스 구현 및 유지를 담당합니다.",
    tags: ["C++", "Python", "Networking", "Automation"]
  },
  {
    company: "팀그라인더",
    role: "Backend Engineer",
    period: "2022.04~2023.10",
    description: "이커머스 사이트의 DB 및 로직 관리를 담당하고, AWS Fargate를 이용한 배포 파이프라인과 리소스 관리를 하였습니다.",
    tags: ["Kotlin", "Spring", "AWS"]
  },
  {
    company: "버즈빌",
    role: "Backend Engineer",
    period: "2019.03~2022.03",
    description: "디지털 광고 할당 로직 구현 및 유지를 했으며, Kubernetes를 이용한 MSA 구축 및 Airflow를 사용한 데이터 파이프라인 구축을 하였습니다.",
    tags: ["Python", "Go", "AWS", "Airflow", "Kubernetes"]
  }
];

const EDUCATION = [
  {
    school: "서울대학교",
    degree: "석사",
    period: "2017.03 - 2019.02",
    details: "컴퓨터공학부 - 아키텍쳐 및 코드 최적화 연구실"
  },
  {
    school: "POSTECH",
    degree: "학사",
    period: "2012.03 - 2017.02",
    details: "컴퓨터공학과"
  }
];

const PROJECTS = [
  {
    title: "Personal Finance Tracker",
    description: "개인 지출을 관리하고 시각화해주는 사이드 프로젝트입니다. 가계부 데이터를 분석하여 소비 패턴을 제안합니다.",
    github: "https://github.com/your-username/finance-tracker",
    demo: "https://finance-tracker.demo",
    tags: ["React", "D3.js", "Firebase"]
  },
  {
    title: "AI Image Generator",
    description: "Gemini API를 활용하여 텍스트 프롬프트로부터 이미지를 생성하는 웹 애플리케이션입니다.",
    github: "https://github.com/your-username/ai-gen",
    tags: ["Gemini API", "Vite", "Tailwind"]
  }
];

const PRESENTATIONS = [
  {
    
  }
];

// --- COMPONENTS ---

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <div className="flex items-center gap-3 mb-12">
    <div className="p-2 bg-zinc-900 text-white rounded-lg">
      <Icon size={20} />
    </div>
    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 uppercase font-display">
      {children}
    </h2>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-zinc-200/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-display font-bold text-xl tracking-tighter">
            {PROFILE.name}.
          </span>
          <div className="flex gap-6 text-sm font-medium text-zinc-600">
            <a href="#experience" className="hover:text-zinc-900 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-20 section-padding max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter leading-[0.9] mb-8">
            {PROFILE.title}
          </h1>
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <p className="text-xl text-zinc-600 leading-relaxed max-w-lg">
              {PROFILE.bio}
            </p>
            <div className="flex flex-wrap gap-4 justify-end">
              <a href={PROFILE.github} target="_blank" className="p-4 rounded-full border border-zinc-200 hover:bg-zinc-900 hover:text-white transition-all duration-300">
                <Github size={24} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" className="p-4 rounded-full border border-zinc-200 hover:bg-zinc-900 hover:text-white transition-all duration-300">
                <Linkedin size={24} />
              </a>
              <a href={`mailto:${PROFILE.email}`} className="px-8 py-4 rounded-full bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-all duration-300 flex items-center gap-2">
                <Mail size={18} /> Contact Me
              </a>
            </div>
          </div>
        </motion.div>
      </header>

      <main className="max-w-6xl mx-auto">
        {/* Experience & Education */}
        <section id="experience" className="section-padding grid md:grid-cols-2 gap-20">
          <div>
            <SectionTitle icon={Briefcase}>Experience</SectionTitle>
            <div className="space-y-12">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-zinc-200"
                >
                  <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-zinc-900" />
                  <span className="text-sm font-mono text-zinc-500 mb-1 block">{exp.period}</span>
                  <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                  <p className="text-zinc-900 font-medium mb-3">{exp.company}</p>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-zinc-100 text-zinc-600 text-[10px] font-bold uppercase tracking-wider rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle icon={GraduationCap}>Education</SectionTitle>
            <div className="space-y-12">
              {EDUCATION.map((edu, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm"
                >
                  <span className="text-sm font-mono text-zinc-500 mb-1 block">{edu.period}</span>
                  <h3 className="text-xl font-bold mb-1">{edu.school}</h3>
                  <p className="text-zinc-900 font-medium">{edu.degree}</p>
                  <p className="text-zinc-500 text-sm mt-2 italic">{edu.details}</p>
                </motion.div>
              ))}

              <div className="mt-12">
                <SectionTitle icon={Presentation}>Presentations</SectionTitle>
                <div className="space-y-4">
                  {PRESENTATIONS.map((pres, idx) => (
                    <a 
                      key={idx}
                      href={pres.link}
                      className="group flex items-center justify-between p-4 rounded-xl border border-transparent hover:border-zinc-200 hover:bg-white transition-all"
                    >
                      <div>
                        <h4 className="font-bold group-hover:text-zinc-900 transition-colors">{pres.title}</h4>
                        <p className="text-sm text-zinc-500">{pres.event} • {pres.date}</p>
                      </div>
                      <ChevronRight size={18} className="text-zinc-300 group-hover:text-zinc-900 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section-padding bg-zinc-900 text-white rounded-[3rem] mx-6 md:mx-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white text-zinc-900 rounded-lg">
                  <Code2 size={20} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight uppercase font-display">Side Projects</h2>
              </div>
              <p className="text-zinc-400 max-w-md">
                기술적 호기심을 해결하기 위해 진행한 프로젝트들입니다. 모든 코드는 GitHub에서 확인 가능합니다.
              </p>
            </div>
            <a href={PROFILE.github} target="_blank" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-zinc-400 transition-colors">
              View All on GitHub <ChevronRight size={16} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="group bg-zinc-800/50 border border-zinc-700 p-8 rounded-3xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-bold group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                    <div className="flex gap-3">
                      <a href={project.github} target="_blank" className="text-zinc-400 hover:text-white transition-colors">
                        <Github size={20} />
                      </a>
                      {project.demo && (
                        <a href={project.demo} target="_blank" className="text-zinc-400 hover:text-white transition-colors">
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-zinc-400 leading-relaxed mb-8">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-zinc-700 text-zinc-300 text-[10px] font-bold uppercase tracking-wider rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer / Contact */}
        <footer id="contact" className="section-padding text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-display font-bold mb-6">Let's build something together.</h2>
            <p className="text-zinc-500 mb-10">새로운 기회나 협업 제안은 언제나 환영입니다.</p>
            <div className="flex flex-col items-center gap-4">
              <a href={`mailto:${PROFILE.email}`} className="text-2xl font-bold border-b-2 border-zinc-900 pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-all">
                {PROFILE.email}
              </a>
              <div className="flex gap-6 mt-8">
                <a href={PROFILE.github} className="text-zinc-400 hover:text-zinc-900 transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                  <Github size={16} /> GitHub
                </a>
                <a href={PROFILE.linkedin} className="text-zinc-400 hover:text-zinc-900 transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>
            <p className="mt-24 text-zinc-400 text-xs font-mono uppercase tracking-widest">
              © 2024 {PROFILE.name}. Built with React & Tailwind.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
