import React from 'react';
import './Hero.css';

// Remplacez par le nom réel de votre fichier image dans le dossier public
import graduateImage from '/Gemini_Generated_Image_as4evaas4evaas4e.png'; 

export default function Hero() {
  return (
    <div className="hero" id="hero">
      {/* Container principal pour centrer le contenu */}
      <div className="hero-container">
        
        {/* Section supérieure : Image et Texte à côté */}
        <div className="hero-header">
          <div className="hero-image-wrapper">
            <img 
              src={graduateImage} 
              alt="Sarah Ngoya, diplômée winking" 
              className="hero-image"
            />
          </div>
          <div className="hero-text-wrapper">
            <h1 className="hero-title">
              Hi !<br />
              I'm Sarah Ngoya
            </h1>
          </div>
        </div>

        {/* Section inférieure : Les Boutons
        <div className="hero-actions">
          <a href="#contact" className="buttn-primary">Contact</a>
          <a href="#about" className="buttn-secondary">Who I Am</a>
        </div> */}

      </div>
    </div>
  );
}