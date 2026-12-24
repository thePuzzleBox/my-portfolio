
import React, { useEffect, useRef } from 'react';

import Featured from './Featured';

import img from '../assets/images/wide.jpg';
import img1 from '../assets/images/lastn.jpg';

const projects = [
 {
    id: 'the-last-nomad',
    image: img1,
    alt: 'Last Nmd poster',
    //imageLink: '',
    //titleLink: '',
    title: 'The Last Nomad',
    year: 'In Development',
    type: 'Documentary Feature',
    description: 'For over a decade, Nancy Johnston has worked with nomadic herders from the Khangai Mountains of Mongolia to help source yak fiber. A story of east and west, the film follows her relationship with the land and its people, offering a look into the world of nomadic pastoralism and the larger fight to save a dying way of life. And Nancy Johnston is my aunt.',
    reverse: true,
  },
  {
    id: 'living-in-color',
    image: img,
    alt: 'color film poster',
    imageLink:
      'https://alumni.yale.edu/news/peru-close-week-yale-alumni-service-corps',
    titleLink: 'https://filmfreeway.com/LivingInColorDoc',
    title: 'Living in Color',
    year: '2026',
    type: 'Documentary Short',
    description:
      'The film tells the story of two volunteers whose paths cross while working on a painting project in Peru. A portrait of human connection, the documentary explores how we reach a deeper understanding of ourselves and our place in the world around us.',
    reverse: false,
  },

];

const Works = () => {
  const titleRef = useRef(null);

  useEffect(() => {
    const element = titleRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="works-section">
      <h2 ref={titleRef} className="works-title">
        Featured Stories
      </h2>
      {projects.map((project) => (
        <Featured key={project.id} {...project} />
      ))}
    </section>
  );
};

export default Works;
