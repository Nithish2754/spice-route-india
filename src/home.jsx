const Home = () => {
  return (
    <main className="page">
      {/* HERO */}
      <section className="home-hero">
        <div className="container home-hero-content">
          <p className="home-eyebrow">Authentic Indian Kitchen · Since 2005</p>
          <h1 className="home-title">Experience the Spice Route of India</h1>
          <p className="home-subtitle">
            Travel from Delhi to Hyderabad on one plate – chaats, tandoor grills,
            rich curries and fragrant biryanis, cooked with homemade masalas and
            ghee‑tadka flavours.
          </p>
          <div className="home-actions">
            <a href="/reservations" className="btn-primary">Reserve a Table</a>
            <a href="/menu" className="btn-secondary">View Full Menu</a>
          </div>
          <p className="home-note">
            Dine‑in · Takeaway · Corporate Lunches · Party Orders.
          </p>
        </div>
      </section>

      {/* CONCEPT */}
      <section className="home-concept">
        <div className="container home-concept-grid">
          <div>
            <h2 className="section-title">What makes us different?</h2>
            <p className="section-intro">
              Spice Route India brings together dishes from popular food cities like
              Delhi, Amritsar, Mumbai and Hyderabad in one kitchen.
              Recipes are tuned for consistent quality while keeping the traditional taste.
            </p>
            <ul className="bullet-list">
              <li>Spice mixes roasted and ground fresh in‑house every day.</li>
              <li>Separate tandoors and prep boards for vegetarian and non‑vegetarian dishes.</li>
              <li>Customisable spice levels – Mild, Medium or Desi Spicy on request.</li>
            </ul>
          </div>
          <div className="home-concept-card">
            <h3 className="card-title">Ideal for</h3>
            <ul className="bullet-list">
              <li>Office team lunches and client meetings.</li>
              <li>Family dinners, anniversaries and birthdays.</li>
              <li>Weekend biryani or butter chicken cravings.</li>
            </ul>
            <p className="home-concept-extra">
              Jain and no‑onion‑no‑garlic options are available for most popular dishes.
            </p>
          </div>
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="home-featured">
        <div className="container">
          <h2 className="section-title">Signature Dishes</h2>
          <p className="section-intro">
            These are the dishes regular guests recommend to friends who are visiting us
            for the first time.
          </p>
          <div className="card-grid">
            <div className="card">
              <h3 className="card-title">
                Paneer Tikka <span className="tag-veg">VEG</span>
              </h3>
              <p className="card-text">
                Char‑grilled cottage cheese marinated overnight in yoghurt, ginger,
                garlic and house spice blend, finished in the tandoor.
              </p>
              <span className="card-price">₹320</span>
            </div>
            <div className="card">
              <h3 className="card-title">
                Butter Chicken <span className="tag-nonveg">NON‑VEG</span>
              </h3>
              <p className="card-text">
                Tender tandoori chicken simmered in a rich tomato‑cashew gravy with
                butter and cream, mildly spiced and kids‑friendly.
              </p>
              <span className="card-price">₹420</span>
            </div>
            <div className="card">
              <h3 className="card-title">
                Hyderabadi Dum Biryani
              </h3>
              <p className="card-text">
                Long‑grain basmati layered with spiced meat or vegetables, sealed and
                slow‑cooked on dum for smoky aroma and fluffy grains.
              </p>
              <span className="card-price">₹450</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
