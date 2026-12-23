import React, { useEffect, useRef, useState } from 'react';

const Intro = () => {
  const introRef = useRef(null);
  const [introVisible, setIntroVisible] = useState(false);

  useEffect(() => {
    const section = introRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntroVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="video"
      ref={introRef}
      className={`original-landing-image ${
        introVisible ? 'intro-visible' : ''
      }`}
    >
      <div className="landing-overlay">
        <div className="landing-overlay-content">
          <div className="landing-overlay-text">
            <h2 className="intro-title">
              Stories that bring us closer to the natural world.
            </h2>

            <p className="intro-description">
              At 21, I left home to chase a dream of filming wildlife. What began as a desire to see the natural world became a lifelong passion to help others discover that connection for themselves.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;