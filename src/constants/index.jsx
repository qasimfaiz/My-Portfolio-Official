import {
  FaXTwitter,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaDiscord,
  FaInstagram,
  FaHtml5,
  FaCss3,
  FaBootstrap,
} from "react-icons/fa6";

import projectImage1 from "../assets/project1.png";
import projectImage2 from "../assets/project2.png";
import projectImage3 from "../assets/project3.png";
import projectImage4 from "../assets/project4.png";
import projectImage5 from "../assets/project5.png";
import projectImage6 from "../assets/project6.png";

import { RiReactjsLine } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { SiMongodb } from "react-icons/si";
import { DiRedis } from "react-icons/di";
import { FaNodeJs } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";

export const NAVIGATION_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Bio", href: "#bio" },
  { label: "Skills", href: "#skills" },
  { label: "Work Experience", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  name: "M QASIM FAIZ ",
  greet: "Hello there! 👋🏻",
  description:
    "I am a passionate frontend developer with a knack for creating beautiful and functional user interfaces. I like transforming ideas into engaging web experiences for over a decade.",
};

export const PROJECTS = [
  {
    id: 1,
    name: "Courier Company",
    description:
      "Efficient and reliable courier delivery service designed for fast and secure parcel handling. Track your shipments in real-time and enjoy streamlined scheduling with a user-friendly interface. Ideal for both personal and business needs, ensuring timely and accurate deliveries.",
    image: projectImage1,
    githubLink: "https://github.com/qasimfaiz/mooving-papa.git",
  },
  {
    id: 2,
    name: "E-Commerce Platform",
    description:
      "An e-commerce web application developed using Mern Stack and Stripe for payment integration, featuring a comprehensive product catalog, shopping cart, and checkout system.",
    image: projectImage2,
    githubLink: "https://github.com/user/ecommerce-platform",
  },
  {
    id: 3,
    name: "Portfolio Design",
    description:
      "A sleek, modern portfolio showcasing your work with a clean layout and intuitive navigation. Features high-quality visuals, easy project categorization, and responsive design. Perfectly crafted to highlight your skills and accomplishments effectively.",
    image: projectImage3,
    githubLink: "https://github.com/qasimfaiz/portfolio.git",
  },
  {
    id: 4,
    name: "Tic Tac Toe",
    description:
      "A classic Tic-Tac-Toe game with a modern twist. Play against a friend in a clean, intuitive interface. Enjoy quick and fun gameplay with adjustable difficulty levels.",
    image: projectImage4,
    githubLink: "https://github.com/qasimfaiz/Tic-Tac-Toe.git",
  },
  {
    id: 5,
    name: "Online Car Showroom",
    description:
      "A blogging platform developed with Next.js and Markdown for creating, editing, and publishing blog posts. It features a rich text editor, tag system, and user authentication.",
    image: projectImage5,
    githubLink: "https://github.com/qasimfaiz/amir-task.gitExplore our Online Car Showroom, a virtual platform designed to revolutionize the car-buying experience. Browse a diverse inventory of vehicles, from the latest models to pre-owned gems, all from the comfort of your home.",
  },
  {
    id: 6,
    name: "Password Generator",
    description:
      "In an era where digital security is paramount, this Password Generator offers a robust solution for creating strong, unique passwords that help safeguard personal and professional accounts.",
    image: projectImage6,
    githubLink: "https://github.com/qasimfaiz/calculator.git",
  },
];

export const BIO = [
  "Muhammad Qasim, recently Graduated from GCUF in 2024. With a strong passion for technology and programming, I have immersed myself in the world of web development, specializing in front-end development using the React framework.",
  "Throughout my academic journey, I have maintained a commendable CGPA , showcasing my commitment to excellence and my ability to balance both theoretical knowledge and practical application. My coursework has provided me with a solid foundation in various computer science concepts, which I continuously strive to apply in real-world scenarios.",
  "As a skilled software developer, I specialize in JavaScript, with expertise in React, Node.js, and Express.js frameworks. I collaborate closely with clients to create efficient, scalable, and user-friendly solutions. Let's work together to bring your ideas to life!",
];

export const SKILLS = [
  {
    icon: < FaHtml5 className="text-4xl text-sky-700 lg:text-5xl" />,
    name: "HTML5",
    experience: "2+ year",
  },
  {
    icon: <FaCss3 className="text-4xl text-red-600 lg:text-5xl" />,
    name: "CSS",
    experience: "2+ year",
  },
 
  {
    icon: <FaBootstrap className="text-4xl text-red-600 lg:text-5xl" />,
    name: "Bootstrap",
    experience: "1+ year",
  },
  {
    icon: <RiReactjsLine className="text-4xl text-cyan-400 lg:text-5xl" />,
    name: "React",
    experience: "6+ months",
  },

  {
    icon: <SiMongodb className="text-4xl text-green-600 lg:text-5xl" />,
    name: "MongoDB",
    experience: "6+ months",
  },
 
  {
    icon: <FaNodeJs className="text-4xl text-green-600 lg:text-5xl" />,
    name: "Node.js",
    experience: "6+ months",
  },
  
];

export const EXPERIENCES = [

 
  {
    title: "Fresher",
    duration: "August 2022 - January 2024",
    description:
      "In my role as a Junior Web Developer, I assisted in the development and maintenance of various web applications. I gained hands-on experience in utilizing HTML, CSS, Bootstrap, Tailwind and ReactJs to create user-friendly interfaces. I am creating different projects for practices.",
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Government College University, Faisalabad",
    duration: "November 2020 - June 2024",
    description:
      "Focused on web development, programming languages, and database management. Actively involved in coding clubs and hackathons, where I developed several web applications using HTML, CSS, Bootstrap, Tailwind and ReactJs. Completed a senior project on developing an e-commerce platform. Graduated with a high CGPA.",
  },
  {
    degree: "FSC in Pre-Engineering",
    institution: "Oxbridge College, RYK",
    duration: "May 2018 - June 2024",
    description:
      "Focused on foundational studies in computer science and mathematics, with an emphasis on problem-solving and analytical skills. Actively participated in academic projects and group activities, where I enhanced my knowledge in programming and technology. Graduated with a strong academic record and a solid foundation for advanced studies in the field.",
  },
 
];

export const SOCIAL_MEDIA_LINKS = [
  {
    href: "https://www.facebook.com/profile.php?id=61560975464934&mibextid=ZbWKwL",
    icon: <FaFacebook fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "704435136585924719",
    icon: <FaDiscord fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://www.instagram.com/xx.qasim_?igsh=ajNkMGt2dzBrMnZk",
    icon: <FaInstagram fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://x.com/QasimCh46075527?s=09",
    icon: <FaXTwitter fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://github.com/qasimfaiz",
    icon: <FaGithub fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://www.linkedin.com/in/muhammad-qasim-faiz-92b18a259?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    icon: <FaLinkedin fontSize={25} className="hover:opacity-80" />,
  },
];
