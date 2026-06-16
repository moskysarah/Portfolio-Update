import { useState } from "react";
import "./About.css";
import Skills from "./Skills";

function About() {

  const [flip, setFlip] = useState(false);

  return (
    <div className="about" id="about">

      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="content">

        <div
          className="photo-card"
          onClick={() => setFlip(!flip)}
        >

          <div className={flip ? "photo-inner flip" : "photo-inner"}>

            {/* FRONT IMAGE */}

            <div className="photo-front">
              <img src="src/assets/images/sarah ecran.png" alt="" />
            </div>

            {/* BACK IMAGE */}

            <div className="photo-back">
              <img src="public/remove back black.png" alt="" />
            </div>

          </div>

        </div>

        <div className="text-about">
          <p>
          Hi, I'm Sarah, a passionate Frontend Developer and Cybersecurity student.
            I enjoy building modern, responsive, and secure web interfaces that provide a great user
            experience. I focus on clean design, smooth animations, and writing efficient, vulnerability-free code
            using modern web technologies. With a strong mindset in cybersecurity, I'm always learning new
            tools to defend and optimize digital products. My goal is to combine creativity, robust security, and
            technology to build websites that are both beautiful and functional.
            
          </p>
        </div>

      </div>

      <Skills />

    </div>
  );
}

export default About;