const About = () => {
  return (
    <main className="page">
      <section className="about-page">
        <div className="container about-layout">
          <div className="about-text">
            <h1 className="page-title">Our Story</h1>
            <p className="page-subtitle">
              Spice Route India started as a small family restaurant in 2005 with a
              simple idea – serve food that tastes like home but feels special enough
              for celebrations.
            </p>

            <p className="about-paragraph">
              The recipes on our menu come from Delhi, Lucknow, Amritsar, Hyderabad and
              coastal South India. Over the years our chefs have standardised them so
              that every time you visit, your favourite dish tastes the same.
            </p>

            <p className="about-paragraph">
              We grind our main masalas in‑house, prepare fresh tandoori marinades
              every morning and slow‑cook gravies so they develop depth of flavour
              without being overly oily.
            </p>

            <h2 className="section-title">Our kitchen practices</h2>
            <ul className="bullet-list">
              <li>Separate colour‑coded chopping boards for vegetarian and non‑vegetarian prep.</li>
              <li>Limited use of artificial colours; we rely on turmeric, beetroot and spinach for natural colour.</li>
              <li>Hygiene checks and tasting of each batch of gravy before service.</li>
            </ul>
          </div>

          <div className="about-image-placeholder">
            {/* could later replace with real image */}
          </div>
        </div>
      </section>
    </main>
  )
}

export default About

