const projects = [
  {
    title: "Memory Game",
    desc: "This is a simple memory game where players must match pairs of cards by flipping them over.",
    link: "https://memory-game-075.netlify.app/",
  },
  {
    title: "3D Website",
    desc: "A 3D Website with Smooth scroll animations with Framer Motion.",
    link: "https://space001-faisal.netlify.app/",
  },
  {
    title: "Online Code IDE",
    desc: "A stylish personal Online Code IDE Powered by MERN Stack.",
    link: "https://code-ide003.netlify.app/",
  },
];

function Projects() {
  return (
    <section className="page-section fade-in-up">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p) => (
          <a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Projects;
