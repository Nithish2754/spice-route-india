const Reservations = () => {
  return (
    <main className="page">
      <section className="reservations">
        <div className="container">
          <h1 className="page-title">Table Reservation</h1>
          <p className="page-subtitle">
            Booking a table helps us keep your food ready on time, especially on
            weekends and festival days. Same‑day reservations are subject to
            availability.
          </p>

          <div className="reservation-form">
            <form className="form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Rahul Sharma" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="rahul@example.com" />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" placeholder="+91 98765 43210" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" />
                </div>
                <div className="form-group">
                  <label>Time</label>
                  <select>
                    <option>12:30 PM</option>
                    <option>1:30 PM</option>
                    <option>8:00 PM</option>
                    <option>9:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Number of Guests</label>
                <select>
                  <option>2 people</option>
                  <option>3 people</option>
                  <option>4 people</option>
                  <option>5–8 people</option>
                  <option>Group booking (10+)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Special Requests / Occasion</label>
                <textarea
                  rows="4"
                  placeholder="Birthday / anniversary, Jain food, no onion–garlic, high chair, wheelchair access, etc."
                />
              </div>

              <button type="submit" className="btn-primary">
                Reserve Table
              </button>
            </form>
            <p className="reservation-info">
              You will receive a confirmation call or SMS once your booking is noted.
              For urgent or last‑minute reservations, please call the restaurant directly.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Reservations
