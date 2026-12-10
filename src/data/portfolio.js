import barcaSimPreview from '../assets/barca-sim-preview.png';

export const navigationItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

export const skills = ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'ReactJS', 'GitHub'];

export const stats = [
  { value: '2+', label: 'Years learning and building' },
  { value: '10+', label: 'Practice projects completed' },
  { value: '100%', label: 'Curious about better UI' },
];

export const projects = [
  {
    number: '01',
    total: '01',
    category: 'Live website',
    title: 'Blaugrana Simulator',
    description: 'A sporting director simulator where you build a squad, find your system, and shape the season.',
    image: barcaSimPreview,
    imageAlt: 'Blaugrana Simulator season setup with a squad budget selector.',
    websiteUrl: 'https://barca-sim.vercel.app/',
  },
];

export const contactLinks = [
  { label: 'Email', value: 'rpulkit410@gmail.com', href: 'mailto:rpulkit410@gmail.com' },
  { label: 'Phone', value: '+91 81681 76764', href: 'tel:+918168176764' },
  { label: 'GitHub', value: '@pulkitrathee', href: 'https://github.com/pulkitrathee', external: true },
];

export const githubRepositoriesUrl = 'https://github.com/pulkitrathee?tab=repositories';
