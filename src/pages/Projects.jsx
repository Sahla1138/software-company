import { useState } from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare
} from "react-icons/fa";




const projects = [
  {
    name: "Amazone",
    desc: "Online Shopping India - Buy mobiles, laptops, cameras, books, watches, apparel, shoes and e-Gift Cards. Free Shipping & Cash on Delivery Available.",
    image: "images/projects/amazone.webp",
    link: "https://www.amazon.in/?tag=msndeskabkin-21&ref=pd_sl_1tmvcmz30t_e&adgrpid=1329311168025487&hvadid=83082214468070&hvnetw=o&hvqmt=e&hvbmt=be&hvdev=c&hvlocint=&hvlocphy=150117&hvtargid=kwd-83082829756950:loc-90&hydadcr=5650_2377261&mcid=6233a7c588f136ff9af0c63d9f6745bc",
     tech: [FaHtml5, FaCss3Alt, FaJsSquare],
  },
  {
    name: "Wether app",
    desc: "Brace yourself for the monsoon. Here’s a list of weather apps available in India if your built-in weather app does not meet your needs.",
    image: "images/projects/wether.jpeg",
    link:  "https://www.1weatherapp.com/",
    tech: [FaReact, FaCss3Alt],
  },
  {
    name: "Canva",
    desc: "Canva is a free-to-use online graphic design tool. Use it to create social media posts, presentations, posters, videos, logos and more.",
    image: "images/projects/canva.webp",
    link: "https://www.canva.com/templates",
        tech: [FaReact, FaHtml5, FaCss3Alt],
  },
  {
    name: "ixigo",
    desc: "Book train tickets with ixigo’s Alternate Travel Plan—get up to 3X refund! Search & book IRCTC train tickets. Track live status and check seat availability now!",
    image: "images/projects/ixigo.webp",
    link: "https://www.ixigo.com/trains?utm_source=bing&utm_medium=paid_search_bing_trains&utm_campaign=brand_search_desktop_bing&msclkid=083d626b512018d58ae70b0d409eabc8&utm_term=ixigo.&utm_content=Ad%20group%201",
     tech: [FaReact, FaJsSquare],
  },
];


export default function Projects() {
   const [activeProject, setActiveProject] = useState(projects[0]);
 
 
   return (
    <section id="projects" className="h-full  bg-gradient-to-r from-white to-[#0d2052]">
      <h1 className="font-extrabold text-center bg-[#0d2052] pt-10 mt-0 pb-0 animation-pulse text-4xl">our</h1>
      <h2 className="text-3xl text-center font-bold bg-[#0d2052]  pt-0 pb-10  text-black
      ">Top-tier products</h2>
    <div className="grid md:grid-cols-2">
       <aside className="w-64 py-5  bg-gradient-to-t from-white to-[#0d2052] text-white h-screen">
        <ul>
          {projects.map((project,index) => (
            <li
              key={index}
              onClick={() => setActiveProject(project)}
              className={`cursor-pointer underline px-4 py-3 border- hover:bg-indigo-900 ${
                activeProject.name === project.name
                  ? "bg-[#0d2052] text-white font-medium text-4xl"
                  : ""
              }`}
            >
              {project.name}
            </li>
          ))}
        </ul>
      </aside>
       <main className="flex-1 p-8">
        <img
          src={activeProject.image}
          alt={activeProject.name}
          className="w-28 h-28 object-cover mb-2 rounded-lg shadow animate-bounce  [animation-duration:4.5s]"
        />
        <h1 className="text-3xl font-bold mb-2">
          {activeProject.name}
        </h1>

        <p className="text-white mb-6">
          {activeProject.desc}
        </p>

        
<div className="flex gap-4 mt-4">
  {activeProject.tech?.map((Icon, index) => (
    <Icon
      key={index}
      className="text-white text-2xl
        transition-transform duration-300
        hover:scale-125 hover:text-yellow-400"
    />
  ))}
</div>
        <a
          href={activeProject.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 px-6 py-2 bg-indigo-600 text-white font-semibold rounded hover:bg-indigo-700 transition-colors duration-300"
        >
          Visit Project
        </a>
      </main>
         
        </div>
        </section>
  );
}
