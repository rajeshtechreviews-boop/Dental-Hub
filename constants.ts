import { Service, Doctor } from './types';

// IMPORTANT: For these local images to work:
// 1. Create a folder named 'images' in your project root.
// 2. Download/Add your images to that folder with the exact filenames below.

export const IMAGES = {
  hero: "./images/hero.jpg",
  about: "./images/about.jpg",
  technology: "./images/technology.jpg",
  cta_bg: "./images/cta_bg.jpg",
  logo_placeholder: "./images/logo.png",
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, whitening, and aesthetic bonding.',
    icon: 'Sparkles',
    image: './images/service_cosmetic.jpg'
  },
  {
    id: '2',
    title: 'Dental Implants',
    description: 'Permanent, natural-looking solutions for missing teeth.',
    icon: 'Drill', 
    image: './images/service_implants.jpg'
  },
  {
    id: '3',
    title: 'Orthodontics',
    description: 'Straighten teeth with traditional braces or clear aligners.',
    icon: 'Smile',
    image: './images/service_ortho.jpg'
  },
  {
    id: '4',
    title: 'Root Canal',
    description: 'Pain-free root canal treatments to save your natural teeth.',
    icon: 'Activity',
    image: './images/service_rootcanal.jpg'
  },
  {
    id: '5',
    title: 'Pediatric Dentistry',
    description: 'Gentle care for children ensuring a lifetime of healthy smiles.',
    icon: 'Baby',
    image: './images/service_pediatric.jpg'
  },
  {
    id: '6',
    title: 'Teeth Whitening',
    description: 'Professional whitening services for a brighter, more confident smile.',
    icon: 'Sun',
    image: './images/service_whitening.jpg'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr1',
    name: 'Dr. Sarah Smith',
    role: 'Chief Orthodontist',
    bio: 'With over 15 years of experience, Dr. Smith specializes in creating perfect smiles using the latest technology.',
    image: './images/doctor_sarah.jpg'
  },
  {
    id: 'dr2',
    name: 'Dr. James Wilson',
    role: 'Implant Specialist',
    bio: 'Dr. Wilson is renowned for his expertise in complex restorative procedures and implantology.',
    image: './images/doctor_james.jpg'
  },
  {
    id: 'dr3',
    name: 'Dr. Emily Chen',
    role: 'Cosmetic Dentist',
    bio: 'Dr. Chen combines art and science to deliver stunning cosmetic results for her patients.',
    image: './images/doctor_emily.jpg'
  }
];

export const CONTACT_INFO = {
  phone: "+1 (555) 123-4567",
  email: "care@dentalhub.com",
  address: "123 Smile Boulevard, Wellness City, ST 90210",
  hours: "Mon-Sat: 9:00 AM - 7:00 PM"
};