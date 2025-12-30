const Menu = () => {
  return (
    <main className="page">
      <section className="menu-page">
        <div className="container">
          <h1 className="page-title">Our Menu</h1>
          <p className="page-subtitle">
            Build a complete Indian meal: start with chaat or tandoori starters,
            add a couple of curries, share biryani or rice, and finish with a
            traditional Indian dessert.
          </p>

          {/* Starters */}
          <h2 className="section-title">Starters & Chaat</h2>
          <p className="section-intro">
            Small plates to share at the table – inspired by popular street‑food
            from Delhi and Mumbai.
          </p>
          <div className="card-grid">
            <div className="card">
              <h3 className="card-title">
                Punjabi Samosa <span className="tag-veg">VEG</span>
              </h3>
              <p className="card-text">
                Crisp pastry filled with spiced potato and peas,
                served with tamarind and mint chutneys.
              </p>
              <span className="card-price">₹120</span>
            </div>
            <div className="card">
              <h3 className="card-title">
                Pani Puri Shots <span className="tag-veg">VEG</span>
              </h3>
              <p className="card-text">
                Hollow puris with potato filling served with tangy and spicy
                flavoured water in shot glasses.
              </p>
              <span className="card-price">₹160</span>
            </div>
            <div className="card">
              <h3 className="card-title">
                Chicken Tikka <span className="tag-nonveg">NON‑VEG</span>
              </h3>
              <p className="card-text">
                Boneless chicken pieces marinated in yoghurt and spices,
                cooked in the tandoor till lightly charred.
              </p>
              <span className="card-price">₹340</span>
            </div>
          </div>

          {/* Main Course */}
          <h2 className="section-title">Main Course</h2>
          <p className="section-intro">
            Classic North and South Indian gravies, designed to pair with naan,
            roti or steamed rice.
          </p>
          <div className="card-grid">
            <div className="card">
              <h3 className="card-title">
                Dal Makhani <span className="tag-veg">VEG</span>
              </h3>
              <p className="card-text">
                Black lentils slow‑cooked overnight with tomatoes and finished
                with butter and cream for a smoky, rich flavour.
              </p>
              <span className="card-price">₹360</span>
            </div>
            <div className="card">
              <h3 className="card-title">
                Palak Paneer <span className="tag-veg">VEG</span>
              </h3>
              <p className="card-text">
                Cottage cheese cubes simmered in smooth spinach gravy tempered
                with garlic and whole spices.
              </p>
              <span className="card-price">₹380</span>
            </div>
            <div className="card">
              <h3 className="card-title">
                Chicken Chettinad <span className="tag-nonveg">NON‑VEG</span>
              </h3>
              <p className="card-text">
                Fiery South Indian chicken curry made with roasted coconut and
                pepper‑based masala.
              </p>
              <span className="card-price">₹430</span>
            </div>
          </div>

          {/* Breads & Rice */}
          <h2 className="section-title">Breads & Rice</h2>
          <div className="card-grid">
            <div className="card">
              <h3 className="card-title">Garlic Butter Naan</h3>
              <p className="card-text">
                Soft refined‑flour flatbread cooked in a tandoor and brushed
                with garlic butter.
              </p>
              <span className="card-price">₹90</span>
            </div>
            <div className="card">
              <h3 className="card-title">Tandoori Roti</h3>
              <p className="card-text">
                Whole‑wheat roti cooked in the clay oven, a lighter option with curries.
              </p>
              <span className="card-price">₹60</span>
            </div>
            <div className="card">
              <h3 className="card-title">Steamed Basmati Rice</h3>
              <p className="card-text">
                Long‑grain basmati rice steamed till each grain is separate.
              </p>
              <span className="card-price">₹150</span>
            </div>
          </div>

          {/* Desserts */}
          <h2 className="section-title">Desserts</h2>
          <p className="section-intro">
            Traditional Indian mithai to end your meal on a sweet note.
          </p>
          <div className="card-grid">
            <div className="card">
              <h3 className="card-title">
                Gulab Jamun <span className="tag-veg">VEG</span>
              </h3>
              <p className="card-text">
                Soft milk‑solid dumplings fried and soaked in warm sugar syrup
                flavoured with cardamom and rose.
              </p>
              <span className="card-price">₹180</span>
            </div>
            <div className="card">
              <h3 className="card-title">
                Rasmalai <span className="tag-veg">VEG</span>
              </h3>
              <p className="card-text">
                Cottage cheese patties served chilled in saffron‑cardamom milk,
                garnished with nuts.
              </p>
              <span className="card-price">₹220</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Menu
