import { Mail, MapPin, Linkedin, Github } from 'lucide-react';

const Header = ({ profile, language, setLanguage }) => {
  
  // Função auxiliar para estilo dos botões
  const getLangBtnStyle = (lang) => {
    return `text-sm font-bold px-3 py-1 rounded-full transition-all ${
      language === lang 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
        : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
    }`;
  };

  return (
    <header className="bg-slate-900 text-white pt-20 pb-24 px-6 md:px-12 relative overflow-hidden">
      
      {/* Botões de Idioma (Fixo no topo direito) */}
      <div className="absolute top-6 right-6 z-50 flex gap-2">
        <button onClick={() => setLanguage('pt')} className={getLangBtnStyle('pt')}>PT</button>
        <button onClick={() => setLanguage('en')} className={getLangBtnStyle('en')}>EN</button>
        <button onClick={() => setLanguage('fr')} className={getLangBtnStyle('fr')}>FR</button>
      </div>

      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          {profile.name}
        </h1>
        <h2 className="text-xl md:text-2xl text-blue-400 mb-6 font-medium">
          {profile.role}
        </h2>
        <p className="max-w-2xl text-slate-300 text-lg leading-relaxed mb-8">
          {profile.summary}
        </p>
        
        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition-all shadow-lg shadow-blue-900/50">
            <Mail size={18} /> {profile.labels.contact}
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-lg transition-all border border-slate-700">
            <Linkedin size={18} /> {profile.labels.linkedin}
          </a>
          <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-lg transition-all border border-slate-700">
            <Github size={18} /> {profile.labels.github}
          </a>
          <div className="flex items-center gap-2 px-5 py-3 text-slate-400">
            <MapPin size={18} /> {profile.location}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;