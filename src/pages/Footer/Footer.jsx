import "./Footer.css";

import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-left">
          <p style={{ margin: 0 }}>© {new Date().getFullYear()} Sarah Ngoya</p>
        </div>

        <div className="social-icons">
          <a href="https://github.com/moskysarah?tab=overview&from=2024-12-01&to=2024-12-31" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/sarah-ngoya-80b0322b1/" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="#" aria-label="Facebook">
            <FaFacebook />
          </a>
        </div>
      </div>
    </footer>
  );
}

