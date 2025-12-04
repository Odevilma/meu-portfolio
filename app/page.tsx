import BentoCard from "@/components/BentoCard";
import { Github, Linkedin, Mail, MapPin, Code2, ExternalLink, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-4 md:p-8 flex items-center justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-full md:h-[850px]">
        
        {}
        <BentoCard className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-indigo-900 to-purple-900 border-none relative overflow-hidden">
          <div className="z-10 relative h-full flex flex-col justify-between">
            <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium mb-4 backdrop-blur-sm border border-white/20">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Open to Work
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold mb-2 leading-tight">
                Olá, sou a <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200">
                    Odevilma Sousa
                </span>
                </h1>
                
                <p className="text-gray-200 text-sm md:text-base max-w-sm leading-relaxed mb-4">
                Estudante de Análise e Desenvolvimento de Sistemas. 
                <br/>
                Foco em criar interfaces modernas, acessíveis e responsivas com <strong>React</strong> e <strong>Next.js</strong>.
                </p>
            </div>
            {}
          </div>

          {}
          <img 
            src="/eu.png" 
            alt="Foto de Odevilma" 
            className="absolute -bottom-0 -right-0 w-64 h-64 md:w-80 md:h-80 object-cover rounded-tl-full border-l-4 border-t-4 border-white/10 shadow-2xl opacity-90 hover:opacity-100 transition-opacity"
          />
        </BentoCard>

        {}
        <BentoCard className="flex items-center justify-center bg-neutral-900">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3 text-blue-400">
              <MapPin size={24} />
            </div>
            <h3 className="font-semibold text-xl">Salvador</h3>
            <p className="text-gray-400 text-sm">Bahia, Brasil</p>
          </div>
        </BentoCard>

        {}
        <BentoCard className="bg-neutral-900">
          <div className="flex flex-col h-full justify-center">
             <div className="flex items-center gap-2 mb-4 text-gray-400">
                <Code2 size={18} />
                <span className="text-xs uppercase tracking-wider">Minha Stack</span>
             </div>
             <div className="flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Tailwind", "Git", "HTML/CSS"].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-neutral-800 rounded-md text-sm border border-neutral-700 hover:bg-neutral-700 transition-colors cursor-default">
                    {tech}
                  </span>
                ))}
             </div>
          </div>
        </BentoCard>

        {}
        <BentoCard className="md:col-span-1 md:row-span-2 bg-neutral-900">
          <div className="flex flex-col gap-3 h-full justify-center">
             <a href="https://github.com/Odevilma" target="_blank" className="p-4 bg-neutral-800 rounded-xl flex items-center gap-3 hover:bg-neutral-700 transition-colors group">
                <Github size={24} className="group-hover:scale-110 transition-transform"/>
                <span className="font-medium">GitHub</span>
             </a>
             <a href="https://linkedin.com/in/odevilma-sousa-285964359" target="_blank" className="p-4 bg-[#0077b5]/10 text-[#0077b5] rounded-xl flex items-center gap-3 hover:bg-[#0077b5]/20 transition-colors border border-[#0077b5]/20 group">
                <Linkedin size={24} className="group-hover:scale-110 transition-transform"/>
                <span className="font-medium">LinkedIn</span>
             </a>
             <a href="mailto:odevilma@gmail.com" className="p-4 bg-neutral-800 rounded-xl flex items-center gap-3 hover:bg-neutral-700 transition-colors group">
                <Mail size={24} className="group-hover:scale-110 transition-transform"/>
                <span className="font-medium">Email</span>
             </a>
          </div>
        </BentoCard>

        {}
        <BentoCard className="md:col-span-2 md:row-span-1 bg-neutral-800 group relative cursor-pointer overflow-hidden">
           <a href="https://site-consumidor.vercel.app/" target="_blank" className="absolute inset-0 z-30" />
           
           {}
           <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
           
           <img 
             src="/advogada.png" 
             alt="Site Advocacia" 
             className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
           />
           
           {}
           <div className="relative z-20 mt-auto h-full flex flex-col justify-end p-4">
              <div className="bg-black/50 backdrop-blur-sm p-3 rounded-lg border border-white/10"> {}
                <div className="flex justify-between items-end">
                  <div>
                    <div className="flex gap-2 mb-2">
                      <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded border border-green-500/20">Online</span>
                      <span className="bg-white/10 text-white text-xs font-bold px-2 py-1 rounded border border-white/10">Freelance</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                      Landing Page Advocacia
                    </h3>
                    <p className="text-gray-300 text-sm max-w-sm">
                      Site responsivo de alta conversão.
                    </p>
                  </div>
                  <div className="bg-white/10 p-2 rounded-full backdrop-blur-sm group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </div>
                </div>
              </div>
           </div>
        </BentoCard>
        {}
        <BentoCard className="md:col-span-1 md:row-span-1 bg-yellow-500/5 border-yellow-500/10 flex items-center justify-center relative">
           <Sparkles className="text-yellow-500/20 absolute top-4 right-4" />
           <p className="text-yellow-100 font-serif italic text-xl text-center leading-relaxed">
             "Code is Poetry."
           </p>
        </BentoCard>

      </div>
    </main>
  );
}