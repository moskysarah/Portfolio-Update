import "./Project.css";

import img1 from "../../assets/images/apple.png";
import img2 from "../../assets/images/cm.png";
import img3 from "../../assets/images/daily.png";
import img4 from "../../assets/images/ndaku.png";
import img5 from "../../assets/images/epic.png";
import img6 from "../../assets/images/login face.png";
import img7 from "../../assets/images/film.png";
import img8 from "../../assets/images/finder.png";
import img9 from "../../assets/images/nexus.png";

const projects = [
  {
    title: "Apple Store",
    img: img1,
    desc: "A modern Apple-inspired e-commerce platform featuring product browsing, a responsive design, and an integrated payment system.",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/moskysarah/Apple-Store.git", // 
    demo: "https://apple-store-new.onrender.com/",   // 
  },

  {
    title: "CRM Dashboard",
    img: img2,
    desc: "A modern CRM dashboard for managing customers, products, payments, and business analytics.",
    skills: ["React", "TypeScript", "Tailwind CSS", "API"],
    github: "https://github.com/moskysarah/crm-dashboard",
    demo: "https://poste-smart-crm.onrender.com",
  },

  {
    title: "Vodacom Daily ",
    img: img3,
    desc: "An elegant and responsive web application transforming how users interact with daily telecom subscriptions and usage tracking.",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/moskysarah/vodacom-daily",
    demo: "https://vodacom-daily-demo.com",
  },

  {
    title: "Ndaku Proche",
    img: img4,
    desc: "A real estate platform that helps users search, explore, and discover homes available for rent or purchase.",
    skills: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/moskysarah/ndaku-proche",
    demo: "https://frontend-react-ndaku-proche-immo.onrender.com",
  },

  {
    title: "EpicTaste",
    img: img5,
    desc: "An online food ordering platform with a modern interface for browsing menus and placing orders.",
    skills: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/moskysarah/epictaste",
    demo: "https://dashboard-epictaste.onrender.com",
  },

  {
    title: "Facebook Dashboard",
    img: img6,
    desc: "A Facebook-inspired login interface optimized for both mobile and desktop devices with a clean UI.",
    skills: ["React", "Tailwind CSS", "Supabase", "JavaScript"],
    github: "https://github.com/moskysarah/facebook-dashboard",
    demo: "https://dashboard-facebook.onrender.com",
  },

  {
    title: "Netflix Website",
    img: img7,
    desc: "A Netflix-inspired movie platform featuring a modern interface for discovering and exploring movies.",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/moskysarah/netflix-clone",
    demo: "",
  },

  {
    title: "Food Finder",
    img: img8,
    desc: "A Tinder-inspired food discovery web app with a dynamic dashboard to match, order, and track local food in real time.",
    skills: ["React", "Tailwind CSS", "JavaScript", "TypeScript"],
    github: "https://github.com/moskysarah/food-finder",
    demo: "https://foodfinder2.vercel.app/",
  },

  {
    title: "Nexus Dashboard",
    img: img9,
    desc: "A sleek and responsive dashboard for managing multiple applications, analytics, and user activities.",
    skills: ["React", "Tailwind CSS", "JavaScript", "Python"],
    github: "https://github.com/moskysarah/nexus-dashboard",
    demo: "https://nexus-web-auth.onrender.com",
  },
];

export default function Project() {
  return (
    <section className="project reveal" id="project">
      <div className="title">
        <h2>Projects</h2>
      </div>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.img} alt={project.title} />

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <div className="skills">
              {project.skills.map((skill, i) => (
                <a href="#" key={i}>
                  {skill}
                </a>
              ))}
            </div>

            <div className="btns">
              {/* 🛠️ Liens modifiés pour devenir dynamiques avec target="_blank" pour ouvrir dans un nouvel onglet */}
              <a href={project.github} className="btn" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i> GitHub
              </a>

              <a href={project.demo} className="btn" target="_blank" rel="noopener noreferrer">
                <i className="fas fa-external-link-alt"></i> Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}