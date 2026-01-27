import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Code,
  Cloud,
  Brain,
  ShieldCheck,
  Palette,
  Briefcase,
  Flower2,
  LucideFlower,
  CloudCogIcon,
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
    icon: <Code size={30} />,
    path: "https://www.mydevteam.com/insights/software-development/custom-software-development-guide",
  },
  {
    title: "Cloud Solutions",
    icon: <CloudCogIcon size={30} />,
    path: "https://www.hostinger.com/in/cloud-hosting?msclkid=99fd80bae4df1a220e1de9ca86570c3d&utm_source=bing&utm_medium=cpc&utm_campaign=Generic-Hosting|NT:Bing|LO:IN&utm_term=best+cloud+hosting+providers&utm_content=Cloud+-+PD:WH",
  },
  {
    title: "Data Analytics & AI",
    icon: <Brain size={30} />,
    path: "https://www.qlik.com/us/lp/sem/generative-ai-report?gclid=d4e7720ab7951ee966a51b7ad54e4506&gclsrc=3p.ds&&utm_team=DIG&utm_subtype=cpc_nb&ppc_id=&kw=ai%20analytics&utm_content=_pcrid__pmt_e_pkw_ai%20analytics_pdv_c_mslid__pgrid_1311718624718239_ptaid_kwd-81982722706350:loc-90&utm_source=bing&utm_medium=cpc&utm_campaign=Qlik_India_Bing_NB_DA_General_EN&utm_term=ai%20analytics&_bt=&_bm=e&_bn=o&msclkid=d4e7720ab7951ee966a51b7ad54e4506",
  },
  {
    title: "Quality Assurance",
    icon: <ShieldCheck size={30} />,
    path: "https://www.lisec.com/solutions/software/?msclkid=42d79ef0f2a41df4cabdf78091ea183b&utm_source=bing&utm_medium=cpc&utm_campaign=Bing_INT_RLSA_Themen&utm_term=quality%20assurance%20software%20ig%20production&utm_content=Glas_Software_Qualit%C3%A4t",
  },
  {
    title: "UI / UX Design",
    icon: <Palette size={30} />,
    path: "https://www.acte.in/ux-ui-design-explained",
  },
  {
    title: "IT Consulting",
    icon: <Briefcase size={30} />,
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
<div className="grid grid-cols-2 md:grid-cols-2 gap-4 mt-20">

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
