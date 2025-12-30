const Catering = () => {
  return (
    <main className="page">
      <section className="catering-page">
        <div className="container">
          <h1 className="page-title">Catering & Events</h1>
          <p className="page-subtitle">
            Whether it is a house‑warming, office event or wedding reception, our
            catering team can design a menu that fits your guest list, budget and
            spice preferences.
          </p>

          <h2 className="section-title">Catering packages</h2>
          <div className="card-grid catering-grid">
            <div className="card">
              <h3 className="card-title">House Party (10–25 guests)</h3>
              <p className="card-text">
                Ideal for birthdays, naming ceremonies and festival get‑togethers.
                Includes 2 starters, 2 curries, biryani or pulao, rotis and 1 dessert.
              </p>
              <span className="card-price">Starting ₹800 / person</span>
            </div>

            <div className="card">
              <h3 className="card-title">Corporate Lunch</h3>
              <p className="card-text">
                Packed or buffet‑style North or South Indian thalis with a mix of
                dal, sabzi, rice, roti and dessert – convenient for office meetings
                and training sessions.
              </p>
              <span className="card-price">Menu‑based pricing</span>
            </div>

            <div className="card">
              <h3 className="card-title">Wedding & Sangeet</h3>
              <p className="card-text">
                Full‑service catering with live chaat, tandoor and dessert counters
                plus regional menus such as Punjabi, Rajasthani or Hyderabadi.
              </p>
              <span className="card-price">Custom proposal</span>
            </div>
          </div>

          <h2 className="section-title">How catering works</h2>
          <ul className="bullet-list">
            <li>Share event date, venue, estimated guest count and food preferences.</li>
            <li>Our team suggests 2–3 sample menus with per‑person pricing.</li>
            <li>Once menu is finalised, we handle cooking, delivery and optional on‑site service staff.</li>
          </ul>

          <div className="catering-note">
            For detailed quotations, please call us or mention “Catering enquiry” in the
            Reservation form with your event details.
          </div>
        </div>
      </section>
    </main>
  )
}

export default Catering

