import { TeamMember, Service, Client, Stat, Slide } from '../types';

export const slides: Slide[] = [
  {
    id: 1,
    title: 'Civil Engineering Excellence',
    subtitle: 'Expert Excavation, Concreting & Construction Services',
    image: '/img/civilEng.jpg',
  },
  {
    id: 2,
    title: 'Competitive Civil Rates',
    subtitle: 'Quality Work at Affordable Prices',
    image: '/img/civilRate.png',
  },
  {
    id: 3,
    title: 'Trusted by Leading Industries',
    subtitle: 'Your Partner in Infrastructure Development',
    image: '/img/trusted.png',
  },
];

export const stats: Stat[] = [
  { id: 1, number: 249, label: 'EXPERT WORKERS', icon: 'fa-users' },
  { id: 2, number: 77, label: 'HAPPY CLIENTS', icon: 'fa-smile' },
  { id: 3, number: 57, label: 'COMPLETED PROJECTS', icon: 'fa-check-circle' },
  { id: 4, number: 20, label: 'RUNNING PROJECTS', icon: 'fa-cog' },
];

export const services: Service[] = [
  {
    id: 1,
    title: 'Excavation (0.0 to 3.0 Mtr)',
    description:
      'Material to be Excavated: Ordinary Soil. Excavation using Excavator, Sub-Contractor to Mobilise. Labour, Material, P&M, Tools and Tackles. Scope includes: levelling and dressing complete in all respect including dosing, disposal of soil upto a lead of 1 km from the excavated area, levelling at the site of filling.',
    image: '/img/excavation.jpg',
    rate: 55,
    unit: 'Cum',
    category: 'Excavation',
  },
  {
    id: 2,
    title: 'Excavation (3.0 to 6.0 Mtr)',
    description:
      'Material to be Excavated: Ordinary Soil. Excavation using Excavator, Sub-Contractor to Mobilise. Labour, Material, P&M, Tools and Tackles. Scope includes: levelling and dressing complete in all respect including dosing, disposal of soil upto a lead of 1 km from the excavated area.',
    image: '/img/excavation.jpg',
    rate: 65,
    unit: 'Cum',
    category: 'Excavation',
  },
  {
    id: 3,
    title: 'Excavation (6.0 to 9.0 Mtr)',
    description:
      'Material to be Excavated: Ordinary Soil. Excavation using Excavator, Sub-Contractor to Mobilise. Labour, Material, P&M, Tools and Tackles. Scope includes: levelling and dressing complete in all respect including dosing, disposal of soil upto a lead of 1 km.',
    image: '/img/excavation.jpg',
    rate: 80,
    unit: 'Cum',
    category: 'Excavation',
  },
  {
    id: 4,
    title: 'Excavation (9.0 to 12.0 Mtr)',
    description:
      'Material to be Excavated: Ordinary Soil. Excavation using Excavator, Sub-Contractor to Mobilise. Labour, Material, P&M, Tools and Tackles. Scope includes: levelling and dressing complete in all respect including dosing, disposal of soil upto a lead of 1 km.',
    image: '/img/excavation.jpg',
    rate: 100,
    unit: 'Cum',
    category: 'Excavation',
  },
  {
    id: 5,
    title: 'Hard Rock Excavation',
    description:
      'Material to be Excavated: Hard rock. Excavation using Excavator / blasting / drilling, Sub-Contractor to Mobilise. Labour, Material, consumables, P&M, Tools and Tackles. Scope includes: breaking and removal of hard rock by drilling / blasting / jack hammering at all depths.',
    image: '/img/excavation.jpg',
    rate: 425,
    unit: 'Cum',
    category: 'Excavation',
  },
  {
    id: 6,
    title: 'Backfilling',
    description:
      'Selected available excavated earth filling in layer and compacting with Mini Vibratory Roller. Sub-Contractor to Mobilise. Labour, Material, P&M, Tools and Tackles. Backfilling in all positions and heights and descents with approved excavated earth from available heaps at all depths.',
    image: '/img/backfilling.jpg',
    rate: 35,
    unit: 'Cum',
    category: 'Earthwork',
  },
  {
    id: 7,
    title: 'PCC M 15: Concreting',
    description:
      'M15 grade Plain Cement Concrete at any depth below ground and upto existing ground level. Sub-Contractor to Mobilise. Labour, Material, Machinery, P&M, Tools and Tackles. M15 PCC providing and laying at any depth in blinding, horizontal and screed flooring as directed by Engineer in charge.',
    image: '/img/concreting.jpg',
    rate: 2550,
    unit: 'Cum',
    category: 'Concreting',
  },
  {
    id: 8,
    title: 'RCC M 20: Concreting',
    description:
      'M20 grade Reinforced Cement Concrete at any depth below ground, upto existing ground and above ground level. Sub-Contractor to Mobilise. Labour, Material, Machinery, P&M, Tools and Tackles. M20 RCC providing and laying at any depth in blinding, horizontal and screed flooring.',
    image: '/img/concreting.jpg',
    rate: 3400,
    unit: 'Cum',
    category: 'Concreting',
  },
  {
    id: 9,
    title: 'RCC M 25: Concreting',
    description:
      'M20 grade Reinforced Cement Concrete at any depth below ground, upto existing ground and above ground level. Sub-Contractor to Mobilise. Labour, Material, Machinery, P&M, Tools and Tackles. M25 RCC providing and laying at any depth in blinding, horizontal and screed flooring.',
    image: '/img/concreting.jpg',
    rate: 3850,
    unit: 'Cum',
    category: 'Concreting',
  },
  {
    id: 10,
    title: 'Formwork for Concrete Structure',
    description:
      'Fixing of shuttering materials at all depths with necessary bracings, propping with concrete all as per drawings, specifications and directions of the Engineer/Consultant. Scope includes: Subsequent removal of shuttering, placing after specified periods for all types of shuttering.',
    image: '/img/concreting.jpg',
    rate: 410,
    unit: 'Sqm',
    category: 'Formwork',
  },
  {
    id: 11,
    title: 'Reinforcement Work',
    description:
      'Taking delivery from Employer\'s stores/stockyard or directly from trucks at site, loading, transporting, unloading, straightening, decoiling, cutting, bending, tack welding as necessary, placing and fixing in position steel reinforcement including angles / joist provided for the reinforced cement concrete.',
    image: '/img/concreting.jpg',
    rate: 5500,
    unit: 'MT',
    category: 'Reinforcement',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'SIBA SAHOO',
    position: 'Manager',
    image: '/img/emp.jpg',
    social: {
      facebook: '#',
      twitter: '#',
      linkedin: '#',
      instagram: '#',
    },
  },
  {
    id: 2,
    name: 'NIRANJAN MOHAPATRA',
    position: 'Co-ordinator',
    image: '/img/emp.jpg',
    social: {
      facebook: '#',
      twitter: '#',
      linkedin: '#',
      instagram: '#',
    },
  },
  {
    id: 3,
    name: 'SK NIAZ AHEMED',
    position: 'Scaffolding In-Charge',
    image: '/img/emp.jpg',
    social: {
      facebook: '#',
      twitter: '#',
      linkedin: '#',
      instagram: '#',
    },
  },
  {
    id: 4,
    name: 'TRIBHUBAN SAHOO',
    position: 'Planning Engineer',
    image: '/img/emp.jpg',
    social: {
      facebook: '#',
      twitter: '#',
      instagram: '#',
    },
  },
];

export const clients: Client[] = [
  {
    id: 1,
    name: 'Tata Steel',
    description:
      'Leading steel manufacturing company in India. We have successfully delivered excavation, concreting, and civil construction services for their Kalinganagar plant and expansion projects.',
    image: '/img/client-tata.png',
  },
  {
    id: 2,
    name: 'Paradeep Phosphates Limited (PPL)',
    description:
      "Major fertilizer producer in Odisha. We provide expert excavation, earthwork, and structural concrete services to support PPL's industrial infrastructure development and plant maintenance.",
    image: '/img/client-ppl.jpg',
  },
  {
    id: 3,
    name: 'Indian Oil Corporation',
    description:
      "India's largest commercial oil company. We support Indian Oil with comprehensive civil engineering services including excavation, PCC/RCC work, and foundation construction for their facilities.",
    image: '/img/client-ioc.png',
  },
  {
    id: 4,
    name: 'Essar Projects',
    description:
      'Reputed EPC contractor with diverse industrial projects. We deliver high-quality excavation, concreting, formwork, and reinforcement services that meet the demands of complex construction sites.',
    image: '/img/client-essar.png',
  },
];
