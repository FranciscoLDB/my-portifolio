import React, { useState } from 'react';
import { Award, Code, BookOpen, Github, ExternalLink, Layers, Globe } from 'lucide-react';
import { data } from './data/resume';
import Header from './components/header';

function App() {
  const [language, setLanguage] = useState('en');
  const currentData = data[language];
  
  const { profile, skills, experience, projects, education, certifications, languages, sectionTitles } = currentData;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-12 transition-all duration-300">
      
      <Header 
        profile={profile} 
        language={language} 
        setLanguage={setLanguage} 
      />

      <main className="max-w-5xl mx-auto px-6 md:px-12 -mt-10 relative z-20">
        
        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {skills.map((skill, index) => (
            <div key={index} className="bg-white p-4 rounded-xl shadow-md border border-slate-100 flex flex-col items-center justify-center text-center hover:-translate-y-1 transition-transform duration-300 group">
              <div className="text-slate-400 group-hover:text-blue-600 transition-colors mb-2">
                <skill.icon size={24} />
              </div>
              <span className="text-sm font-semibold text-slate-700">{skill.name}</span>
            </div>
          ))}
        </div>

        {/* PROJECTS SECTION */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Layers className="text-blue-600" /> {sectionTitles.projects}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all flex flex-col">
                <div className="p-6 flex-1">
                  <h4 className="text-lg font-bold text-slate-900 mb-2">{project.title}</h4>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-[10px] uppercase tracking-wider font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex gap-4">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">
                    <Github size={16} /> {sectionTitles.repo}
                  </a>
                  {project.liveUrl !== "#" && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">
                      <ExternalLink size={16} /> {sectionTitles.demo}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Left Column */}
          <div className="md:col-span-1 space-y-8">
            
            {/* IDIOMAS / LANGUAGES */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Globe className="text-blue-600" size={20}/> {sectionTitles.languages}
              </h3>
              <ul className="space-y-3">
                {languages && languages.map((lang, idx) => (
                  <li key={idx} className="flex justify-between items-center pb-2 border-b border-slate-100 last:border-0 last:pb-0">
                    <span className="text-slate-700 font-medium text-sm">{lang.name}</span>
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CERTIFICATIONS */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Award className="text-blue-600" size={20}/> {sectionTitles.certifications}
              </h3>
              <ul className="space-y-4">
                {certifications.map((cert, idx) => {
                  const certName = typeof cert === 'object' ? cert.name : cert;
                  const certUrl = typeof cert === 'object' ? cert.url : null;
                  return (
                    <li key={idx} className="pb-3 border-b border-slate-100 last:border-0 last:pb-0 flex items-start justify-between gap-3">
                      <span className="text-sm text-slate-600 leading-snug">{certName}</span>
                      {certUrl && certUrl !== "#" && (
                        <a href={certUrl} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-1 rounded transition-colors flex-shrink-0" title={sectionTitles.credential}>
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* EDUCATION */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <BookOpen className="text-blue-600" size={20}/> {sectionTitles.education}
              </h3>
              {education.map((edu, idx) => (
                <div key={idx}>
                  <p className="font-semibold text-slate-800 leading-tight">{edu.degree}</p>
                  <p className="text-blue-600 text-sm mt-1">{edu.institution}</p>
                  <p className="text-slate-400 text-xs mt-1">{edu.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Experience */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Code className="text-blue-600" /> {sectionTitles.experience}
            </h3>
            
            <div className="space-y-6">
              {experience.map((job, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900">{job.role}</h4>
                      <p className="text-blue-600 font-medium">{job.company}</p>
                    </div>
                    <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full mt-2 sm:mt-0 w-fit font-medium">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {job.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech, i) => (
                      <span key={i} className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-md border border-blue-100">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Francisco Bruginski. React & Tailwind.</p>
      </footer>
    </div>
  );
}

export default App;