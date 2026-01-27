const services = [
  {
    title: "Web Development",
    desc: "Build fast, secure, and scalable websites tailored to your business needs.",
    img: "/images/services/web.jpg",
    link: "https://alison.com/course/diploma-in-e-commerce-web-development?utm_source=bing&utm_medium=cpc&utm_campaign=531498933&utm_content=1349103304973601&utm_term=kwd-84320121233428:loc-90&msclkid=c213749a141a1e0163bb1dea74edc680",
  },
  {
    title: "Mobile App Development",
    desc: "Design and develop high-performance Android and iOS apps with seamless user experiences.",
    img: "/images/services/mobile.jpg",
    link: "https://www.pega.com/products/platform/ai-app-development?utm_source=bing&utm_medium=cpc&utm_campaign=B_India_Nonbrand_LC_AppDev_IA_Exact_CPNID_EN&utm_term=mobile%20app%20development&gloc=256383&utm_content=pcrid%7C%7Cpkw%7Ckwd-81570352920574%3Aloc-90%7Cpmt%7Ce%7Cpdv%7Cc%7C&gclid=182eef7caaee1c3db5a2860ccba264e4&gclsrc=3p.ds&msclkid=182eef7caaee1c3db5a2860ccba264e4",
  },
  {
    title: "Digital Marketing",
    desc: "Grow your brand online with SEO, social media marketing, and data-driven campaigns.",
    img: "/images/services/digital.jpg",
    link: "https://www.forbes.com/advisor/business/what-is-digital-marketing/",
  },
  {
    title: "UI / UX Design",
    desc: "Create intuitive, engaging designs that enhance usability and delight users.",
    img: "/images/services/uiux.jpg",
    link: "https://www.elegantthemes.com/blog/design/ui-vs-ux-design",
  },
];


export default function Services() {
  return (
    <section id="services" className="py-16 bg-gradient-to-r from-white to-[#0d2052]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-gradient-to-t from-white to-[#0d2052] text-white p-6 min-h-[500px] flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold">OUR SERVICES</h1>
           <p className="mt-6 text-lg">
  We design and develop powerful web and mobile applications,
  craft engaging digital experiences, and help brands grow
  through smart digital marketing solutions.
</p>

          </div>

          <a href="/contact" className="font-semibold underline">
            CONTACT US →
          </a>
        </div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
  key={i}
  className="relative h-[240px] overflow-hidden group rounded-lg"
>
  
  <img
    src={service.img}
    alt={service.title}
    className="absolute inset-0 w-full h-full object-cover
    scale-100 transition-transform duration-700 animate-pulse [animation-duration:2s] ease-out group-hover:scale-150"
  />

  <h5 className=" absolute bottom-0 left-0 w-full
      bg-black/60 text-white text-lg font-semibold
      p-3 z-10
       ease-in-out
      group-hover:shadow-2xl transition-shadow duration-700">
    {service.title}
  </h5>

  
  <div className="    absolute inset-0
      bg-black/70
      opacity-0
      translate-y-6
      transition-all duration-700 ease-out
      group-hover:opacity-100
      group-hover:translate-y-0
      p-5
      flex flex-col justify-end
      z-20
">
    <h3 className="text-white font-semibold text-lg">
      {service.title}
    </h3>
    <p className="text-gray-200 text-sm mt-2 leading-relaxed">
      {service.desc}
    </p>
    <a
      href={service.link}
      className="text-white text-sm mt-4 inline-block
        underline underline-offset-4
        transition-all duration-300
        hover:text-indigo-300"
    >
      Know More
    </a>
  </div>
</div>

          ))}
        </div>

      </div>
    </section>
  );
}
