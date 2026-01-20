const services = [
  {
    title: "Web Development",
    desc: "Build fast, secure, and scalable websites tailored to your business needs.",
    img: "/images/services/web.jpg",
    link: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    desc: "Design and develop high-performance Android and iOS apps with seamless user experiences.",
    img: "/images/services/mobile.jpg",
    link: "/services/mobile-apps",
  },
  {
    title: "Digital Marketing",
    desc: "Grow your brand online with SEO, social media marketing, and data-driven campaigns.",
    img: "/images/services/digital.jpg",
    link: "/services/digital-marketing",
  },
  {
    title: "UI / UX Design",
    desc: "Create intuitive, engaging designs that enhance usability and delight users.",
    img: "/images/services/uiux.jpg",
    link: "/services/ui-ux-design",
  },
];


export default function Services() {
  return (
    <section className="py-16 bg-gradient-to-r from-white to-[#0d2052]">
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
