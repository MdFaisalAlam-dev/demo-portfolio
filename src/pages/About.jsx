import mongo from "../assets/mongo.png";
import express from "../assets/express.png";
import reactLogo from "../assets/react.png";
import node from "../assets/node.png";

function About() {
  return (
    <section className="page-section fade-in-up">
      <h2>About Me</h2>
      <p>
        Web Developer with expertise in MERN and Next.js. Skilled in React.js, Node.js, MongoDB, AWS with a strong
        focus on performance, security, and user experience. Experienced in utilizing AI tools like ChatGPT and Copilot to enhance
        development efficiency and streamline debugging.

      </p>
      <p>
        Proficient in React, Node.js, and MERN Stack. Always learning, always
        building.
      </p>

     <div className="mern-logos">
        <img src={mongo} alt="MongoDB" />
        <img src={express} alt="Express" />
        <img src={reactLogo} alt="React" />
        <img src={node} alt="Node.js" />
      </div>
    </section>
  );
}

export default About;
