import { Github, Linkedin, Mail } from "lucide-react";

export const DATA = {
 
  profile: {
    name: "Odevilma Sousa",
    role: "Desenvolvedora Front-end",
    bio: "Estudante de Análise e Desenvolvimento de Sistemas. Foco em criar interfaces modernas, acessíveis e responsivas com React e Next.js.",
    location: "Salvador, Bahia, Brasil",
    status: "Open to Work",
    avatar: "/eu.png", 
  },

  
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/Odevilma",
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/odevilma-sousa-285964359",
      icon: Linkedin,
    },
    {
      name: "Email",
      url: "mailto:odevilma@gmail.com",
      icon: Mail,
    },
  ],


  stack: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Git",
    "HTML/CSS",
    "Figma"
  ],

  // SEUS PROJETOS
  projects: [
    {
      title: "Landing Page Advocacia",
      description: "Site responsivo de alta conversão para escritório jurídico.",
      image: "/advogada.png", // Nome da foto do projeto na pasta public
      link: "https://site-consumidor.vercel.app/",
      tags: ["Freelance", "Online"],
    },
    // Aqui você pode adicionar mais projetos no futuro facilmente!
  ],
};