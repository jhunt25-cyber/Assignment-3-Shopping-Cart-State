import './Hero.css';

function Hero({ title, subtitle, calltoaction }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <a href="#products" className="hero-button">
          {calltoaction}
        </a>
      </div>
    </section>
  );
}

export default Hero;