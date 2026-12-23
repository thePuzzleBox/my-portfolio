import React from 'react';

import Featured from './Featured';

import img from '../assets/images/wide.jpg';
import img1 from '../assets/images/lastn.jpg';
//import img2 from '../assets/images/oba.jpg';

const projects = [
 {
    id: 'the-last-nomad',
    image: img1,
    alt: 'Last Nmd poster',
    //imageLink: '',
    //titleLink: '',
    title: 'The Last Nomad',
    year: 'TBD',
    type: 'Documentary In Development',
    description: 'For over a decade, Nancy Johnston has worked with nomadic herders from the Khangai Mountians of Mongolia to help bring yak fiber to the global market. A story of east and west, her connection to the land and its people give a glimpse into the larger fight of saving nomadic pastoralism and preserving a dying way of life. Interestingly, Nancy Johnston is also my aunt.',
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

const Recents = () => (
  <>
    {projects.map((project) => (
      <Featured key={project.id} {...project} />
    ))}
  </>
);

export default Recents;