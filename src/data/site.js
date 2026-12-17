// All site content lives here. Edit this file instead of hunting through components.

export const site = {
  name: 'Muhammad Hammas Saddique',
  shortName: 'Hammas Saddique',
  role: 'Web Developer',
  city: 'Lahore, Pakistan',
  phoneDisplay: '0305 1222707',
  phoneHref: '+923051222707',
  email: 'm.hammassiddique07@gmail.com',
  whatsapp: 'https://wa.me/923051222707',
  domain: 'hammassaddique.site',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blogs', to: '/blogs' },
]

export const socials = [
  { label: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/923051222707' },
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/muhammad-hammas-519921317/',
  },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/mhammassiddique07-coder' },
]

export const skills = [
  { name: 'HTML5', level: 90 },
  { name: 'CSS3 / Tailwind CSS', level: 85 },
  { name: 'JavaScript (ES6+)', level: 80 },
  { name: 'React.js', level: 80 },
  { name: 'React Router', level: 75 },
  { name: 'REST APIs / Axios', level: 75 },
  { name: 'Git / GitHub', level: 75 },
  { name: 'Responsive Web Design', level: 90 },
]

export const projects = [
  {
    id: 'hs-collection',
    title: 'Discover. Feel. Belong.',
    description: 'HS Collection Fashion & Lifestyle E-commerce Website',
    type: 'E-commerce',
    image: '/images/project-hs.jpg',
    url: 'https://ecomapp-v1vi.netlify.app/',
    live: true,
    // video: '/videos/hs-collection.mp4',
  },
  {
  id: 'hemoheal',
  title: 'Connecting Donors, Patients, and Care',
  description: 'AI-powered Thalassemia management and real-time blood donor matching mobile application featuring genetic risk assessment, personalized nutrition, and emergency locator.',
  type: 'Healthcare / AI Mobile App',
  image: '/images/project-hemoheal.jpg',
  // video: '/videos/hemoheal.mp4',
},
];
  // Add more practice projects here. Give a project a `video` for a popup demo,
  // or a `url` to link out to the live site.

export const posts = [
  {
    slug: 'why-html-css-react-together-work-best-for-fast-websites',
    title: 'Why HTML, CSS & React Together Work Best for Fast Websites',
    date: '2026-11-20',
    image: '/images/post-html-css.webp',
    imageAlt: 'Web developer working on a website layout and code setup',
    excerpt:
      'Building a modern website is not just about dragging elements onto a screen. It is about understanding how layout, spacing, and responsiveness work behind the scenes.',
    content: [
      {
        type: 'p',
        text: 'Building a modern website with React is not just about writing components—it is about understanding how component-based architecture, state management, routing, and responsive design work together. When you combine React with strong HTML, CSS, and JavaScript skills, you gain the flexibility to build dynamic, interactive, and scalable web applications with complete control over the user experience.',  
      },
      {
        type: 'p',
        text: 'Here are a few habits that make a big difference in everyday web development:',
      },
      {
        type: 'ul',
        items: [
          'Clean Layout Structure: Build reusable React components to keep sections well-organized, maintain consistent layouts across pages, and create a clean, easy-to-navigate user experience.',
          'Responsive Spacing: Use responsive CSS and Tailwind utilities to adjust margins, padding, and grid layouts across different screen sizes, ensuring a smooth, balanced experience on mobile, tablet, and desktop.',
          'Lightweight development: Keep React applications fast and efficient by using reusable components, optimized dependencies, and clean code. Avoid unnecessary libraries and complexity when simple solutions deliver better performance.',
        ],
      },
      {
        type: 'p',
        text: 'Focus on typography, alignment, component consistency, and visual hierarchy to create polished, professional React websites that deliver a seamless and reliable user experience.',
      },
    ],
  },
]

export const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'It depends on pages & features. Message me for a clear quote based on what you actually need.',
  },
  {
    q: 'How long does it take?',
    a: 'A simple site takes 3–7 days. A bigger site depends on the work and content needed.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes, I help with small fixes after launch.',
  },
  {
    q: 'Do you work with clients outside Lahore?',
    a: 'Yes, I work online with anyone in Pakistan.',
  },
]

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
