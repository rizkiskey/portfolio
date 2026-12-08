import { useEffect, useRef, useState } from "react";

// Animate only when the browser supports it and the user allows motion
function canAnimate() {
  return (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// Fades and slides its children in the first time they enter the viewport
function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  // Content starts visible when animation isn't possible, so nothing stays hidden
  const [isVisible, setIsVisible] = useState(() => !canAnimate());

  useEffect(() => {
    if (isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Animate once, then stop watching
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={`transition duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default Reveal;
