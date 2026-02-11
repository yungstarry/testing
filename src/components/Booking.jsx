import SectionHeader from "./SectionHeader.jsx";
import Button from "./Button.jsx";

export default function Booking() {
  return (
    <section id="booking" className="section section-muted">
      <div className="container">
        <SectionHeader
          eyebrow="Contact and Booking"
          title="Ready To Feel Supported?"
          subtitle="Connect on Instagram or send an email to begin"
        />
        <div className="grid grid-3" style={{ marginTop: "1.5rem" }}>
          <div className="card" style={{ borderColor: "#d1fae5" }}>
            <div className="pill-title">Instagram</div>
            <div className="card-desc">@midebirthdoula</div>
            <div style={{ marginTop: ".75rem" }}>
              <Button
                href="https://instagram.com/midebirthdoula"
                variant="primary"
              >
                Book a Connect Call
              </Button>
            </div>
            <div
              className="card-desc"
              style={{ marginTop: ".25rem", fontSize: ".8125rem" }}
            >
              Primary platform for labor tips and booking.
            </div>
          </div>
          <div className="card" style={{ borderColor: "#d1fae5" }}>
            <div className="pill-title">Email</div>
            <div className="card-desc">info@mide.world</div>
            <div style={{ marginTop: ".75rem" }}>
              <Button href="mailto:info@mide.world" variant="subtle">
                Email Now
              </Button>
            </div>
          </div>
          <div className="card" style={{ borderColor: "#d1fae5" }}>
            <div className="pill-title">Email</div>
            <div className="card-desc">info.mideworld@gmail.com</div>
            <div style={{ marginTop: ".75rem" }}>
              <Button href="mailto:info.mideworld@gmail.com" variant="subtle">
                Email Now
              </Button>
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: "1.5rem",
            display: "flex",
            gap: ".5rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Button href="https://instagram.com/midebirthdoula" variant="primary">
            Book on Instagram
          </Button>
          <Button href="#services" variant="subtle">
            View Services
          </Button>
        </div>
      </div>
    </section>
  );
}
