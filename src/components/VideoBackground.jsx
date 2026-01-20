import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Code,
  Cloud,
  Brain,
  ShieldCheck,
  Palette,
  Briefcase,
} from "lucide-react";


export default function VideoBackground() {
      const words = [" Welcome to Softiva"," Experience the future of software development"];


  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const services = [
  {
    title: "Custom Software Development",
    icon: <Code size={22} />,
    path: "/services/software",
  },
  {
    title: "Cloud Solutions",
    icon: <Cloud size={22} />,
    path: "/services/cloud",
  },
  {
    title: "Data Analytics & AI",
    icon: <Brain size={22} />,
    path: "/services/ai",
  },
  {
    title: "Quality Assurance",
    icon: <ShieldCheck size={22} />,
    path: "/services/qa",
  },
  {
    title: "UI / UX Design",
    icon: <Palette size={22} />,
    path: "/services/ui-ux",
  },
  {
    title: "IT Consulting",
    icon: <Briefcase size={22} />,
    path: "/services/consulting",
  },
];




  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/bg-video.mp4" type="video/mp4" />
      </video>

      
      <div className="absolute inset-0 bg-black/50"></div>

      
      <div className="relative z-10 grid h-full md:grid-cols-2 items-center px-10 text-white">

        <div className="animate-slide-up delay-400">
          <h1 className=" text-5xl font-bold text-outline
    bg-gradient-to-r from-[#0d2052] via-white to-[#0d2052]
    bg-[length:200%_100%]
    bg-clip-text text-transparent
    animate-shine">
            {words[index]}
          </h1>
        
        </div>

<div>
<div className="grid grid-cols-2 md:grid-cols-2 gap-4 mt-4">

  {services.map((service, i) => (
    <Link
      key={i}
      to={service.path}
      className="p-4 rounded-xl bg-black/30 backdrop-blur-md
                 text-white shadow-lg hover:bg-black/70 transition
                 border border-white/10 hover:scale-105"
    >
      <div className="flex items-center gap-3 mb-2 text-[#6B5BFF]">
        {service.icon}
        <h3 className="font-semibold text-sm">
          {service.title}
        </h3>
      </div>

      <p className="text-xs text-gray-200">
        Learn more →
      </p>
    </Link>
  ))}
     

</div>
<div className="items-center mt-6 md:mt-8 md:flex md:justify-center">
  <Link
              to="/contact"
              className="bg-indigo-900 text-white text-center px-5 mt-0 py-2 rounded-lg hover:bg-indigo-700"
            >
                   Contact Us    
            </Link> 
</div>

</div>



      </div>
    </div>
  );
}
