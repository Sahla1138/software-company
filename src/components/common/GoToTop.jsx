import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

export default function GoToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    visible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-50
                   bg-[rgb(13,32,82)] text-white
                   p-3 rounded-full shadow-lg
                   hover:bg-indigo-600
                   transition duration-300"
        aria-label="Go to top"
      >
        <FaArrowUp />
      </button>
    )
  );
}
