import { Link } from "react-router-dom";
import profileImg from "../assets/profile.jpg"; // 🖼️ place your image in src/assets/

function Home() {
  return (
    <section className="home-section fade-in-up">
      <div className="home-content">
        <div className="home-text">
          <h1>
            Hi, I’m <span>MD Faisal Alam</span>
          </h1>
          <p>
            A passionate Web Developer creating modern, responsive web experiences.
          </p>
          <Link to="/projects" className="btn">
            View My Projects
          </Link>
        </div>

        <div className="home-image">
          <img src={profileImg} alt="MD Faisal Alam" />
        </div>
      </div>
    </section>
  );
}

export default Home;
