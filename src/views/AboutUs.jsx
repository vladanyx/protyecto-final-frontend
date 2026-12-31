const AboutUs = () => {
  return (
    <div className="about-page">
      <h1 className="about-title">About Us</h1>

      <section className="about-card">
        <h2>Welcome to the Wizarding Elixirs Archive</h2>
        <p>
          This web app is a Harry Potter–inspired potion catalog built around
          the Home view. When you open the app, it loads elixirs from the
          Wizard World API so you can explore potion names, effects, side
          effects, and ingredients in one place.
        </p>
      </section>

      <section className="about-card">
        <h2>What You Can Do on Home</h2>
        <ul className="about-features">
          <li>
            <strong>Browse &amp; Search:</strong> View elixirs fetched from the
            API, filter by name in real time, and check the total count shown.
          </li>
          <li>
            <strong>Create Custom Potions:</strong> Add new elixirs with custom
            names, effects, side effects, and comma-separated ingredients.
          </li>
          <li>
            <strong>Edit &amp; Remove Entries:</strong> Load any potion into the
            form to update its details or delete potions you no longer want in
            your list.
          </li>
        </ul>
      </section>

      <p className="about-note">
        <strong>Fan Project Note:</strong> Potion data is sourced from the
        public Wizard World API for learning and exploration; changes made in
        the form or list are managed locally in your current browser session.
      </p>
    </div>
  );
};

export { AboutUs };