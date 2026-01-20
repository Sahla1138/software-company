import Select from "react-select";
import countryList from "react-select-country-list";
import { useMemo, useState,useRef } from "react";
import emailjs from "@emailjs/browser";


export default function Services() {
  const formRef = useRef();
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const options = useMemo(() => countryList().getData(), []);
  

  const handleSubmit = (e) => {
    e.preventDefault();

  
     emailjs
      .sendForm(
        "service_dbe9jag",
        "template_eho8atp",
        formRef.current,
        { publicKey:"_dw1HXln2QHKl0oHo"}
       
      )
      .then(
        () => {
          setSubmitted(true);
          formRef.current.reset();
          setValue(null);
        },
        (error) => {
          console.error("Email error:", error);
        }
      );
        setSubmitted(true);

    e.target.reset();
    setValue("");
  };

  return (
    <div className="h-screen bg-gradient-to-r from-white to-[rgb(13,32,82)] flex items-center justify-center">
      <form 
      ref={formRef}
      onSubmit={handleSubmit}
      className="bg-white mt-4 mb-4 p-8 rounded-lg shadow-md w-98 ">
       <h1 className=" text-3xl  text-[rgb(13,32,82)] font-extralight  mb-6">Let's Bring Your<br/> Vision to Life with Cutting-Edge Tech</h1>

        

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <input type="text" name="name" placeholder="Full Name" id="name"
             className=" w-full px-4 py-2   bg-[rgb(224,229,243)] border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
             required />
          </div>
          <div className="mt-4 md:mt-0">
            <input type="email" name="email" placeholder="Email" id="email" className=" w-full px-4 py-2  bg-[rgb(224,229,243)]  border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required />
          </div>
         <div className="mb-4">
 

  <input
    type="tel"
    name="phone"
    placeholder="Phone Number "
    className=" w-full px-4 py-2   bg-[rgb(224,229,243)]  border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
    required
  />
</div>
     <div>
        <input
            type="hidden"
            name="country"
            value={value?.label || ""}
          />
       <Select
         options={options}
         value={value}
         onChange={(value) => setValue(value)}
         placeholder="Select Country"
         className=" w-full px-4 py-2  bg-[rgb(224,229,243)]  border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
       />
     </div>
        </div>
        
        <div className="mt-4">
          <textarea id="message" name="message" placeholder="Your Message" rows={4} className="w-full px-4 py-2 bg-[rgb(224,229,243)] border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
        </div>
         {submitted && (
          <div className=" mt-2 rounded-lg bg-green-100 text-green-700 px-4 py-3">
            ✅ Your message has been sent successfully!
          </div>
        )}
        <button type="submit" className="mt-4 w-full bg-[rgb(13,32,82)] text-white py-2 px-4 rounded-lg hover:bg-indigo-600 transition-colors duration-300">
          Submit
        </button>
      </form>
    </div>
  );
}
