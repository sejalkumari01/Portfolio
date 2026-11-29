import logoImg from '../assets/logo.png';

export default function Header() {
  return (
    <>
      <div id="bar" />
      <header className="top">
        <a className="logo" href="#home" aria-label="Sejal Kumari, home">
          <img src={logoImg} alt="Sejal Kumari" />
        </a>
        <nav aria-label="Main">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#gallery">Gallery</a>
          <a href="#exp">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
    </>
  );
}

