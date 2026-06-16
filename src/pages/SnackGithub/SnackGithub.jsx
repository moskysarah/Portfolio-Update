import React from 'react';
import './SnackGithub.css'; // On importe le CSS pur ici

export default function GithubSnake() {
  return (
    <div className="snake-section-container">
      
       <div className="title">
            <h2>Github Contribution</h2>
       </div>
      
      {/* Cadre de l'animation */}
      <div className="cyber-snake-box">
        <img 
          src="https://raw.githubusercontent.com/moskysarah/moskysarah/output/github-contribution-grid-snake.svg" 
          alt="GitHub Snake Contribution Grid" 
          className="snake-grid-img"
          loading="lazy"
        />
      </div>
     
    </div>
  );
}