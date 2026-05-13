export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  text: string
  image: string
}

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Hope',
    role: 'Manager',
    company: 'TechRoom Services',
    text: 'An exceptional developer who consistently delivers high-quality code. Their problem-solving skills and attention to detail have significantly improved our product quality.',
    image: '/testimonials/hope.jpg'
  },
  {
    id: '2',
    name: 'Chris Chimoge',
    role: 'CEO',
    company: 'Nuedesk Inc',
    text: 'Not only a talented engineer but also a great team player. They mentored our junior developers and helped establish best practices across the team.',
    image: '/testimonials/chris.jpg'
  },
  {
    id: '3',
    name: 'Chidi',
    role: 'Design Lead',
    company: 'Dcarbon Solutions',
    text: 'Excellent collaboration with our design team. They translate designs into pixel-perfect implementations with smooth animations and great performance.',
    image: '/testimonials/chidi.jpg'
  }
]
