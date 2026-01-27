import { useEffect, useState } from "react";

export default function About() {
   
   
      const words = [" intelligent "," scalable "," future-ready "];


  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);




  return (
    <section id="about" className="h-full bg-gradient-to-r from-white to-[#0d2052]">
      <div className="bg-[#05143b] text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            About <span className="text-indigo-400">Softiva</span>
          </h1>
          <p className="mt-6 text-lg max-w-3xl mx-auto text-gray-300">
            We are a technology-driven software company focused on building 
              <span className="text-indigo-400 font-semibold transition-colors duration-500">
  {words[index]}
</span>
 digital solutions.
          </p>
        </div>
      </div>

      {/* WHO WE ARE */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#1F3C88]">
            Who We Are
          </h2>
          <p className="mt-6 text-gray-600 leading-relaxed">
            Softiva is a modern software solutions company specializing in
            AI-powered systems, cloud transformation, and digital engineering.
            We help businesses adapt, innovate, and scale through technology.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Our team combines technical expertise with creative problem-solving
            to deliver reliable, secure, and high-performance applications.
          </p>
        </div>

        <div className="bg-gray-100 rounded-xl p-8 shadow">
          <h3 className="text-xl font-semibold text-gray-800">
            What Makes Us Different
          </h3>
          <ul className="mt-6 space-y-4 text-gray-600">
            <li>✔ Client-focused development approach</li>
            <li>✔ Scalable & future-ready architectures</li>
            <li>✔ Clean UI / UX with strong engineering</li>
            <li>✔ Security, performance & quality first</li>
          </ul>
        </div>
      </div>

      {/* MISSION & VISION */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
          <div className="p-8 bg-white rounded-xl shadow">
            <h3 className="text-2xl font-bold text-[#1F3C88]">
              Our Mission
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              To empower businesses with innovative software solutions that
              drive efficiency, growth, and digital excellence.
            </p>
          </div>

          <div className="p-8 bg-white rounded-xl shadow">
            <h3 className="text-2xl font-bold text-[#1F3C88]">
              Our Vision
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              To become a trusted global technology partner known for innovation,
              reliability, and impact-driven digital solutions.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#040720] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">
            Let’s Build the Future Together
          </h2>
          <p className="mt-4 text-gray-300">
            Partner with Softiva to transform your ideas into powerful digital
            solutions.
          </p>
          <a
            href="/Contact"
            className="inline-block mt-8 bg-indigo-600 hover:bg-indigo-700 transition px-8 py-3 rounded-lg font-semibold"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
