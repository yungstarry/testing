import Button from "./Button.jsx";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="container-lg">
        <div className="hero-grid">
          <div className="hero-text">
            <h1>Feel Safe, Seen, and Supported</h1>
            <p>
              Professional birth support in Lagos, Nigeria. Continuous physical,
              emotional, and informational care for a positive birth experience.
            </p>
            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                gap: ".5rem",
                flexWrap: "wrap",
              }}
            >
              <Button href="#booking" variant="primary">
                Book a Connect Call
              </Button>
              <Button href="#services" variant="subtle">
                Explore Services
              </Button>
            </div>
            <div className="hero-badges">
              Based in Lagos • Hospital and home support • Evidence-based care
            </div>
          </div>
          <div className="hero-card">
            <div className="video">
              <iframe
                title="Birth Support Overview"
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/5_iB9P5-OPc"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="video-note">
              A short overview on compassionate birth support
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
