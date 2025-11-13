import linkedin from "../assets/linkedin.png";
import github from "../assets/github.png";
import leetcode from "../assets/leetcode.png";

function Contact() {
  return (
    <section className="page-section fade-in-up">
      <h2>Contact Me</h2>
      <p>Want to collaborate or just say hi? Reach out below 👇</p>

      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Message sent!");
        }}
      >
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit" className="btn">
          Send Message
        </button>
      </form>

      <div className="social-links">
        <a
          href="https://www.linkedin.com/in/md-faisal-alam-136291367/"
          target="_blank"
          rel="noopener noreferrer"
        >
           <img src={linkedin} alt="LinkedIn" />
        </a>
        <a
          href="https://github.com/MdFaisalAlam-dev"
          target="_blank"
          rel="noopener noreferrer"
        >
           <img src={github} alt="GitHub" />
        </a>
        <a
          href="https://leetcode.com/u/Faisal_075/"
          target="_blank"
          rel="noopener noreferrer"
        >
           <img src={leetcode} alt="LeetCode" />
        </a>
      </div>
    </section>
  );
}

export default Contact;
