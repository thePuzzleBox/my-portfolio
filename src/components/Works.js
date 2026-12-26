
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
    type: 'Documentary Featurette',
    description: 'For over a decade, Nancy Johnston has worked with nomadic herders from Mongolia\'s Khangai Mountains to help source yak fiber.  Over the years, she has formed a deep connection with the land, its people, and a life far removed from her own, becoming part of a world few outsiders ever get to know. A story of east and west, this is her journey championing a community, its livelihood, and fighting to preserve a way of life that is increasingly under threat. And Nancy Johnston is my aunt.',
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
      'The film follows two volunteers who find themselves painting a school in a community in Peru. A testament to human connection, the film highlights unexpected ways in which we develop a deeper understanding of ourselves and our place in the world around us.',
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
