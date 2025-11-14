import project1 from "../assets/projects/skilllytics.png";
import project2 from "../assets/projects/chatApp.png";
import project3 from "../assets/projects/collabcraft.png";
// import project3 from "../assets/projects/project-3.jpg";
// import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `I am a passionate full-stack developer and college student who loves building dynamic web applications and solving complex problems through competitive programming. 
With a keen eye for innovation, I strive to create efficient and scalable solutions that enhance user experiences.`;

export const ABOUT_TEXT = `Hello there! 👋 I'm a final-year Bachelor of Technology (B. Tech) student at the Indian Institute of Information Technology (IIIT) Ranchi, specializing in Computer Science and Engineering.

I have a passion for full-stack development, competitive programming, and crafting efficient, scalable solutions. When I'm not lost in code, you’ll find me traveling to new places, getting lost in a good book, or exploring new ideas.

I thrive in dynamic environments where I can grow, collaborate with like-minded people, and chill when needed.`;

export const EXPERIENCE = [
  {
    company: "Phoneli",
    role: "Full-Stack Intern",
    duration: "Aug 2025 - Oct 2025",
    points: [
      "Developed and deployed highly responsive web interfaces using React.js, Next.js, and Tailwind CSS, improving page load performance.",
      "Implemented scalable RESTFUL APIs with Node.js and Express.js, enhancing data transfer efficiency and reducing server response time.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institute: "Indian Institute of Information Technology, Ranchi",
    year: "2022 - 2026",
    grade: "7.13 CGPA",
  },
  {
    degree: "Senior Secondary",
    institute: "RS Convent  Sanik School, Varanasi",
    year: "2021",
    grade: "69.8%",
  },
];

export const PROJECTS = [
  {
    title: "Skilllytics -Assesment and Interview Platform",
    repo: "https://github.com/NIKHIL0828/Skilllytics",
    live: "https://skilllytics.vercel.app/",
    image: project1,
    description:
      "An interactive web application for assessment and interview experiences for students and educators.",
    technologies: [
      "Node.js",
      "Express.js",
      "React.js",
      "JavaScript",
      "Mongoose",
      "Socket.IO",
      "Cloudinary",
    ],
  },
  {
    title: "collabCraft - file storage and management system",
    repo: "https://github.com/NIKHIL0828/collabCraft",
    live: "https://collab-craft-rose.vercel.app/",
    image: project3,
    description:
      "A robust and secure file storage and management application.",
    technologies: [
      "Node.js",
      "Express.js",
      "React.js",
      "Next.js",
      "Appwrite",
      "Zod",
    ],
  },
  
    {
    title: "Chat Application",
    repo: "https://github.com/NIKHIL0828/fullstack-chat-app",
    live: "https://fullstack-chat-app-vv4u.onrender.com/",
    image: project2,
    description:
      "A real-time chat application for online chats, group chat creation, group name updates, and member management.",
    technologies: [
      "Express.js",
      "Node.js",
      "React.js",
      "Shadcn - UI",
      "Mongoose",
      "JavaScript",
      "Cloudinary",
    ],
  }
];

export const CONTACT = {
  address: "Ranchi, Jharkhand",
  phoneNo: "+91-6388506462",
  email: "nikhilsonkar616@gmail.com",
};
