import Select from "react-select";
import countryList from "react-select-country-list";
import { useMemo, useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import callCenter from "../assets/lottie/call-center.json";
import Lottie from "lottie-react";

export default function Services() {
  const formRef = useRef();
  const [value, setValue] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const options = useMemo(() => countryList().getData(), []);

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_dbe9jag",
        "template_eho8atp",
        formRef.current,
        { publicKey: "_dw1HXln2QHKl0oHo" }
      )
      .then(() => {
        setSubmitted(true);
        formRef.current.reset();
        setValue(null);
      })
      .catch((error) => {
        console.error("Email error:", error);
      });
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-r from-white to-[rgb(13,32,82)] pt-10 grid md:grid-cols-2 gap-5 items-center"
    >
      {/* Lottie */}
      <div className="flex justify-center">
        <Lottie animationData={callCenter} loop />
      </div>

      {/* Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="bg-white my-4 mx-5 p-8 ring-4 ring-gray-600 rounded-lg shadow-md"
      >
        <h1 className="text-3xl text-[rgb(13,32,82)] font-extralight mb-6">
          Let's Bring Your <br /> Vision to Life with Cutting-Edge Tech
        </h1>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full px-4 py-2 ring-1 ring-gray-400 bg-[rgb(224,229,243)] rounded-lg"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-2 ring-1 ring-gray-400 bg-[rgb(224,229,243)] rounded-lg"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="w-full px-4 py-2 ring-1 ring-gray-400 bg-[rgb(224,229,243)] rounded-lg"
            required
          />

          {/* Country */}
          <div className="ring-1 ring-gray-400 rounded-lg bg-[rgb(224,229,243)]">
            <input type="hidden" name="country" value={value?.label || ""} />
            <Select
              options={options}
              value={value}
              onChange={setValue}
              placeholder="Select Country"
              classNamePrefix="react-select"
            />
          </div>
        </div>

        <textarea
          name="message"
          placeholder="Your Message"
          rows={4}
          className="mt-4 w-full px-4 py-2 ring-1 ring-gray-400 bg-[rgb(224,229,243)] rounded-lg"
        />

        {submitted && (
          <div className="mt-3 bg-green-100 text-green-700 px-4 py-3 rounded-lg">
            ✅ Your message has been sent successfully!
          </div>
        )}

        <button
          type="submit"
          className="mt-4 w-full bg-[rgb(13,32,82)] text-white py-2 rounded-lg hover:bg-indigo-600 transition"
        >
          Submit
        </button>
      </form>
    </section>
  );
}
