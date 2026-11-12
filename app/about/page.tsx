import Link from 'next/link';

export const metadata = {
  title: 'About Athul Raj P R — Portfolio',
  description: 'Meet Athul Raj P R, a computer science undergraduate, UI/UX designer, and community leader.',
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <div className="about-ambience" aria-hidden="true" />
      <Link className="back-to-planet" href="/" aria-label="Return to the planet">
        <span aria-hidden="true">←</span>
        <span>BACK TO PLANET</span>
      </Link>

      <div className="about-content">
        <header className="about-heading">
          <p className="about-eyebrow"><span /> A LITTLE ABOUT THE BUILDER</p>
          <h1>ATHUL RAJ <span>P R</span></h1>
          <p className="about-deck">DESIGNING AT THE CROSSROADS OF PEOPLE &amp; TECHNOLOGY</p>
        </header>

        <article className="about-article" aria-label="About Athul Raj P R">
          <p>
            I am a Computer Science undergraduate at Rajagiri School of Engineering &amp; Technology (RSET) and a UI/UX designer driven by the intersection of technology, human-centered design, and community leadership. By combining engineering logic with thoughtful interface design, I focus on building intuitive, accessible, and scalable digital experiences.
          </p>
          <p>
            Beyond design and development, I am deeply invested in building communities and empowering peers. As a Google Student Ambassador (2026), I actively lead campus outreach and conduct hands-on workshops at my college to help students explore emerging technologies. I also serve as the Lead Organizer for TEDxRSET—having secured the official license to bring the platform to my campus—and work as the Media Co-Lead at IEDC, where I spearhead content strategy and creative direction.
          </p>
          <p>
            Whether I am prototyping a new digital product in Figma, organizing a large-scale campus event, or leading technical workshops, my goal remains the same: turning ambitious ideas into impactful realities.
          </p>
        </article>

        <footer className="about-footer">
          <span>KOCHI, INDIA</span>
          <a href="https://www.linkedin.com/in/athul-raj-p-r-424035383/" target="_blank" rel="noreferrer">
            CONNECT ON LINKEDIN <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </div>
    </main>
  );
}
