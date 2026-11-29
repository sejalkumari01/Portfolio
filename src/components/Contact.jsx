export default function Contact() {
  return (
    <section id="contact">
      <div
        className="fl"
        data-d="30"
        style={{ left: '2%', bottom: '8%', color: '#f6b8bb', opacity: 0.7, rotate: '8deg' }}
      >
        <svg viewBox="0 0 120 220" width="120" fill="none">
          <use href="#br" />
        </svg>
      </div>
      <div className="wrap cx">
        <div>
          <span className="lab4">LET'S CONNECT</span>
          <h2 className="rv">
            Have a project <i>in mind?</i>
          </h2>
          <p>
            I'd love to hear about it. Let's turn your requirements into something clear, useful and
            well delivered.
          </p>
        </div>
        <div className="cl3">
          <a href="mailto:kumaseuj@gmail.com">kumaseuj@gmail.com</a>
          <a href="tel:+917004071013">+91-7004071013</a>
          <a
            href="https://www.linkedin.com/in/sejalkumari01"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="https://github.com/sejalkumari01" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <span>Pune, Maharashtra</span>
        </div>
      </div>
    </section>
  );
}

