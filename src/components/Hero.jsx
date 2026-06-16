import "../styles/Hero.scss";
import profile from "../assets/profile.jpeg";
import cv from "../assets/NKubhekaCV.pdf";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <h1>
          Hi, I'm <span>Nomcebo Kubheka</span>
        </h1>

        {/* STRONG TITLE */}
        <h2>
          Aspiring Software Developer | React • Java • Python
        </h2>

        <p>
          I am a Computer Science graduate specializing in web development
          using React, Java, and Python. I build modern, responsive, and
          user-friendly web applications with a strong focus on clean design,
          functionality, and performance.
        </p>

        {/* CV BUTTON */}
        <a href={cv} download>
          <button>Download CV</button>
        </a>

        {/* LINKS */}
        <div className="hero-links">
          <a href="https://github.com/Cebelihle-Cebs" target="_blank">
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/nomcebo-kubheka-74ba432b4"
            target="_blank"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src={profile} alt="profile" className="profile-img" />
      </div>

    </section>
  );
}

export default Hero;