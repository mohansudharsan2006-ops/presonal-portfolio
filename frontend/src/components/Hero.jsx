import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">
        <h1>
          I'm <span>Mohanavarsan S R</span>
        </h1>

        <h2>AI & Full-Stack Developer</h2>

        <p>
          Building intelligent solutions using AI, IoT,
          Computer Vision and Modern Web Technologies.
        </p>

        <a href="/resume.pdf" className="btn">
          Download Resume
        </a>
      </div>

      <div className="hero-image">
        <img src={profile} alt="profile" />
      </div>

    </section>
  );
}