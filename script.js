const link = (href, label, className = "button") => `<a class="${className}" href="${href}">${label}</a>`;
const list = (items) => `<ul class="dish-list">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
const menuGroup = (title, items, note = "") => `
  <section class="menu-group">
    <h2>${title}</h2>
    ${note ? `<p class="menu-note">${note}</p>` : ""}
    ${list(items)}
  </section>`;

const pageTop = (eyebrow, title, lead = "") => `
  <section class="page-hero">
    <div class="page-hero-shade"></div>
    <div class="page-hero-copy">
      <p class="eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      ${lead ? `<p>${lead}</p>` : ""}
    </div>
  </section>`;

const pages = {
  "/": {
    title: "Ammos Estiatorio | Greek Seafood in New York",
    render: () => `
      <section class="home-hero">
        <div class="hero-shade"></div>
        <div class="hero-content">
          <img class="brand-logo" src="/assets/logo.svg" alt="Ammos Estiatorio">
          <p class="hero-tagline">Modern Greek Cuisine</p>
        </div>
        <nav class="hero-actions" aria-label="Quick links">
          ${link("/book-a-table/", "Book a Table", "hero-link hero-link--primary")}
          ${link("/book-an-event/", "Plan Your Event", "hero-link")}
          ${link("/menu/", "Our Menu", "hero-link")}
        </nav>
      </section>
      <section class="statement section-wrap">
        <p class="eyebrow">Welcome to Ammos</p>
        <h2>Fresh from the Aegean.<br>Cooked simply.<br>Made for sharing.</h2>
        <p class="statement-copy">Ammos brings Greek seafood and Mediterranean cooking to Midtown Manhattan. Our kitchen celebrates fresh fish, shellfish and the flavours of the Aegean, served in a warm, lively setting near Grand Central &mdash; where every guest is treated like part of the family.</p>
      </section>
      <section class="spaces section-wrap">
        <div class="section-head">
          <p class="eyebrow">Our Rooms</p>
          <h2>A table for every occasion.</h2>
        </div>
        <div class="space-grid">
          <article class="space-card">
            <img src="/assets/gallery/grand-room.jpg" alt="The Grand Room at Ammos" loading="lazy">
            <h3>The Grand Room</h3>
            <p>Our main dining room, set for long lunches and lively dinners.</p>
          </article>
          <article class="space-card">
            <img src="/assets/gallery/private-dining.jpg" alt="Private dining at Ammos" loading="lazy">
            <h3>Private Dining</h3>
            <p>A room of your own for celebrations and company gatherings.</p>
          </article>
          <article class="space-card">
            <img src="/assets/gallery/bar-lounge.jpg" alt="The bar and lounge at Ammos" loading="lazy">
            <h3>The Bar &amp; Lounge</h3>
            <p>Cocktails, Greek wine and small plates before or after dinner.</p>
          </article>
        </div>
        ${link("/photo-gallery/", "View the Gallery", "text-link")}
      </section>
      <section class="visit-band">
        <div class="visit-grid section-wrap">
          <div><p class="eyebrow">Find Us</p><p>52 Vanderbilt Avenue<br>New York, NY 10017</p></div>
          <div><p class="eyebrow">Get in Touch</p><p><a href="tel:+12129229999">212.922.9999</a><br><a href="mailto:info@ammosny.com">info@ammosny.com</a></p></div>
          <div><p class="eyebrow">Opening Times</p><p>Monday to Friday &middot; 11:00am&ndash;10:45pm<br>Saturday &amp; Sunday &middot; 2:00pm&ndash;10:00pm</p></div>
        </div>
      </section>
      <section class="cta-pair">
        <article>
          <h2>Want to visit?</h2>
          <p>Reserve a table at our Midtown dining room.</p>
          ${link("/book-a-table/", "Book a Table")}
        </article>
        <article>
          <h2>Planning a private event?</h2>
          <p>Tell us about the occasion and we will take it from there.</p>
          ${link("/book-an-event/", "Inquire Today", "button button-outline")}
        </article>
      </section>`,
  },
  "/menu/": {
    title: "Menu | Ammos Estiatorio",
    render: () => `${pageTop("A TASTE OF GREECE", "Our Menu", "Fresh Mediterranean seafood, classic Greek flavours and dishes made for sharing.")}<section class="content-section section-wrap">
      <p class="intro-copy">A selection of fresh fish is flown in daily from Mediterranean waters. Our menu brings together traditional favourites, seasonal seafood and comforting Greek classics.</p>
      <div class="menu-columns">
        ${menuGroup("Starters", ["Soup", "Ammos Chips", "Five Spreads Assortment", "Traditional Spreads", "Saganaki", "Traditional Spinach Pie", "Crispy Zucchini Croquettes", "Beets Skordalia", "Meatballs", "Fresh Sardines", "King Shrimp", "Shrimp Saganaki", "Calamari", "Octopus", "Tuna Tartare"])}
        ${menuGroup("Salads", ["Greek Salad", "Dimitri’s Salad", "Beets Carpaccio"])}
        ${menuGroup("Fresh Whole Fish", ["Lavraki · Mediterranean Sea Bass", "Tsipoura · Greek Sea Bream", "Fagri · Greek Porgy", "Turbot", "Red Snapper", "Black Sea Bass", "Fluke", "Dover Sole"], "Choose your fish from the day’s selection. Market availability and preparation may vary.")}
        ${menuGroup("Specialties", ["Market Fish", "Seafood Pasta", "Salmon", "Tuna", "Mousakas", "Grandma’s Pasta", "Half Chicken", "Ammos Burger", "Lamb Shank"])}
        ${menuGroup("Vegetarian", ["Grilled Vegetables", "Mediterranean Pasta"])}
        ${menuGroup("Meats", ["Lamb Chops", "Ribeye Steak", "Tomahawk"], "Served with a complimentary side.")}
        ${menuGroup("Specialties for Sharing", ["Surf & Turf", "Curated selection of fresh seafood or meat specialties"])}
        ${menuGroup("Sides", ["Ammos Fries", "Seasonal sides"])}
      </div>
      <div class="set-menu">
        <p class="eyebrow">A LITTLE OF EVERYTHING</p>
        <h2>Set menus for the table</h2>
        <div class="set-menu-grid">
          <article><h3>Three-course menu</h3><p class="price">$55 per person</p><p>A selection of starters, main courses and dessert. Ask our team about today’s choices.</p></article>
          <article><h3>A curated seven-course journey</h3><p class="price">$175 per person</p><p>A chef-led tasting menu inspired by seasonal Greek ingredients.</p></article>
        </div>
      </div>
      <p class="fine-print">Menu items and market fish are subject to seasonal availability. Please contact the restaurant for current selections and allergen information.</p>
      <div class="centered-action">${link("/book-a-table/", "BOOK A TABLE")}</div>
    </section>`,
  },
  "/wine-list/": {
    title: "Wine List | Ammos Estiatorio",
    render: () => `${pageTop("FROM GREECE AND BEYOND", "Wine List", "Thoughtfully chosen wines to complement our food and make every gathering more special.")}<section class="content-section section-wrap">
      <div class="wine-grid">
        ${menuGroup("White Wines", ["Santorini Assyrtiko · 29 / 115", "Assyrtiko · 21 / 82", "Chardonnay · 19 / 70", "Chardonnay / Assyrtiko · 19 / 77", "Moschofilero · 18 / 67", "Sauvignon Blanc · 18 / 67", "Malagouzia · 18 / 68", "Athiri / Rhoditis / Assyrtiko · 18 / 73", "Retsina · 15 / 62"])}
        ${menuGroup("Rosé Wines", ["Moschofilero · 16 / 63", "Touriga Nacional · 20 / 79", "Pinot Noir Rosé"])}
        ${menuGroup("Red Wines", ["Xinomavro Blend · 19 / 77", "Agiorgitiko · 18 / 67", "Agiorgitiko / Cabernet · 20 / 77", "Merlot · 18 / 69", "Syrah Blend · 19 / 75", "Cabernet Sauvignon · 19 / 73", "Limnio · 18 / 67", "Pinot Noir · 23 / 131"])}
        ${menuGroup("Champagne & Sparkling", ["Moët & Chandon · split", "Snob Brut · 19 / 63", "Snob Rosé · 20 / 67", "Prosecco · 19 / 63", "Lantieri Rosé · 22 / 90"])}
        ${menuGroup("Sangria", ["Ammos Sangria · 18", "Sangria pitcher for four · 64"])}
        ${menuGroup("Dessert Wines", ["Santorini Assyrtiko · 30 / 165", "Malagouzia · 23 / 115", "Malagouzia · 23 / 85"])}
      </div>
      <p class="fine-print">Wine selections and vintages can change. Prices shown as listed; please confirm current availability with your server.</p>
      <div class="centered-action">${link("/book-a-table/", "BOOK A TABLE")}</div>
    </section>`,
  },
  "/cocktails-more/": {
    title: "Cocktails & More | Ammos Estiatorio",
    render: () => `${pageTop("RAISE A GLASS", "Cocktails & More", "Aegean-inspired cocktails, classic spirits and a little something for every occasion.")}<section class="content-section section-wrap">
      <div class="cocktail-feature">
        <p class="eyebrow">SIGNATURE COCKTAILS</p>
        <div class="cocktail-grid">${["Ammos Martini", "Mediterranean Mule", "Sweet & Spicy Margarita", "Aegean Vineyard", "Smoky Espresso Martini", "Yianaki’s Mastiha Garden", "Ammos Old Fashioned", "Carajillo Old Fashioned", "Pornstar Martini", "Cucumber Hugo Spritz", "Mediterranean Sangria", "Aegean Aperol Spritz"].map((item, index) => `<article class="cocktail-item"><span class="cocktail-number">${String(index + 1).padStart(2, "0")}</span><h2>${item}</h2><span class="price">23</span></article>`).join("")}</div>
      </div>
      <div class="menu-columns spirits">
        ${menuGroup("Vodka", ["Tito’s", "Ketel One", "Grey Goose", "Belvedere", "Belvedere Organic Infusions"])}
        ${menuGroup("Tequila", ["Volcan Blanco", "Volcan Reposado", "Volcan Cristalino", "Don Julio Blanco", "Don Julio Reposado", "Don Julio Cristalino", "Casamigos Blanco", "Casamigos Reposado", "Clase Azul Reposado"])}
        ${menuGroup("Cognac", ["Hennessy VS", "Hennessy VSOP", "Hennessy XO"])}
        ${menuGroup("Whiskey & Scotch", ["X by Glenmorangie", "Jameson", "Jack Daniel’s", "Crown Royal"])}
      </div>
      <p class="fine-print">Spirits and cocktail selections are subject to availability. Ask your server about the full bar list.</p>
    </section>`,
  },
  "/about-us/": {
    title: "About Us | Ammos Estiatorio",
    render: () => `${pageTop("OUR STORY", "A little taste of Greece in Manhattan", "Warm hospitality, authentic Greek flavours and the freshest seafood we can find.")}<section class="content-section section-wrap about-layout">
      <div class="about-copy">
        <p class="eyebrow">FEEL THE URGE TO ESCAPE</p>
        <h2>Find a moment of the Aegean in the heart of New York.</h2>
        <p>Near Grand Central Terminal in Midtown East, Ammos brings the spirit of a Greek island table to Manhattan. Owner Dimitris Nakos and the team welcome guests with attentive service and an easygoing sense of hospitality.</p>
        <p>Our kitchen draws on both traditional and contemporary Greek cooking, putting fresh seafood and Mediterranean ingredients at the center of the experience.</p>
        ${link("/menu/", "EXPLORE OUR MENU", "text-link")}
      </div>
      <img class="about-image" src="/assets/gallery/plaki.jpg" alt="Mediterranean-style seafood at Ammos">
      <div class="about-bottom">
        <p class="eyebrow">THE FINEST SEAFOOD</p>
        <h2>Fresh ingredients, thoughtfully sourced.</h2>
        <p>Fish is selected for freshness, while ingredients such as mountain oregano, capers, Greek honey, strained yogurt and barrel-aged feta bring the character of Greece to the table.</p>
      </div>
      <div class="about-image-pair">
        <img src="/assets/gallery/pasta.jpg" alt="A Mediterranean pasta dish">
        <img src="/assets/gallery/chicken.jpg" alt="A prepared dish from the Ammos kitchen">
      </div>
    </section>`,
  },
  "/photo-gallery/": {
    title: "Photo Gallery | Ammos Estiatorio",
    render: () => `${pageTop("A LOOK AROUND AMMOS", "Photo Gallery", "A glimpse of the food, spaces and gatherings that make our table feel like Greece.")}<section class="content-section section-wrap">
      <div class="gallery-grid">
        ${[
          ["plaki.jpg", "Fresh Greek seafood"],
          ["steak.jpg", "Steak from the Ammos kitchen"],
          ["pasta.jpg", "Mediterranean pasta"],
          ["grand-room.jpg", "The Grand Room"],
          ["private-dining.jpg", "Private dining at Ammos"],
          ["bar-lounge.jpg", "The bar and lounge"],
          ["chicken.jpg", "A dish prepared by our kitchen"],
        ].map(([image, alt]) => `<button class="gallery-tile" type="button" data-image="/assets/gallery/${image}" data-alt="${alt}"><img src="/assets/gallery/${image}" alt="${alt}" loading="lazy"><span>${alt}</span></button>`).join("")}
      </div>
      <p class="centered-note">Planning a visit or a private gathering? <a href="/book-an-event/">Explore our event spaces.</a></p>
    </section>`,
  },
  "/book-an-event/": {
    title: "Book an Event | Ammos Estiatorio",
    render: () => `${pageTop("GATHER TOGETHER", "Book an Event", "A welcoming Midtown setting for celebrations, business dinners and gatherings of every size.")}<section class="content-section section-wrap">
      <div class="event-intro">
        <div><p class="eyebrow">PRIVATE DINING AT AMMOS</p><h2>Make your next gathering one to remember.</h2></div>
        <p>Steps from Grand Central Terminal, Ammos offers a sophisticated dining room, a lively bar and enclosed private rooms for special occasions. We can host intimate dinners through larger celebrations, with room layouts and service tailored to your plans.</p>
      </div>
      <div class="room-grid">
        ${[
          ["grand-room.jpg", "Grand Room", "Up to 45 seated"],
          ["private-dining.jpg", "Prive Room", "Up to 24 seated"],
          ["private-dining.jpg", "Wine Cellar", "Up to 35 seated"],
          ["grand-room.jpg", "Main Dining Room", "Up to 125 seated"],
          ["bar-lounge.jpg", "Bar & Lounge", "Up to 150 for a party"],
        ].map(([image, name, capacity]) => `<article class="room-card"><img src="/assets/gallery/${image}" alt="${name}" loading="lazy"><div><h3>${name}</h3><p>${capacity}</p></div></article>`).join("")}
      </div>
      <div class="contact-cta"><div><p class="eyebrow">LET’S PLAN IT TOGETHER</p><h2>Tell us about your event.</h2><p>Our party coordinator will get back to you. You can also call <a href="tel:+12129229999">212.922.9999</a> or email <a href="mailto:events@ammosny.com">events@ammosny.com</a>.</p></div><a class="button" href="mailto:events@ammosny.com?subject=Private%20event%20inquiry">EMAIL OUR EVENTS TEAM</a></div>
    </section>`,
  },
  "/book-a-table/": {
    title: "Book a Table | Ammos Estiatorio",
    render: () => `${pageTop("YOUR TABLE IS WAITING", "Make a Reservation", "We look forward to welcoming you to Ammos.")}<section class="content-section section-wrap reservation-layout">
      <div class="reservation-copy">
        <p class="eyebrow">JOIN US IN MIDTOWN</p>
        <h2>Share a meal around our table.</h2>
        <p>Book online in a moment, or call us and we will find you a table.</p>
        <a class="phone-link" href="tel:+12129229999">212.922.9999</a>
        <p>52 Vanderbilt Avenue<br>New York, NY 10017</p>
        <div class="opening-card"><strong>OPENING TIMES</strong><span>Monday to Friday · 11:00am–10:45pm</span><span>Saturday &amp; Sunday · 2:00pm–10:00pm</span></div>
        <p class="reservation-note">Parties of more than ten are looked after by our events team &mdash; <a href="/book-an-event/">tell us about your event</a>.</p>
      </div>
      <div class="reservation-form booking-mount" data-booking></div>
    </section>`,
  },
  "/contact-us/": {
    title: "Contact Us | Ammos Estiatorio",
    render: () => `${pageTop("WE’RE HERE TO HELP", "Contact Ammos", "Get in touch with our team or find us in Midtown Manhattan.")}<section class="content-section section-wrap">
      <div class="contact-grid">
        <div class="contact-details">
          <article><p class="eyebrow">ADDRESS</p><h2>Find us</h2><p>52 Vanderbilt Avenue<br>New York, NY 10017</p><a class="text-link" href="https://maps.google.com/?q=52+Vanderbilt+Avenue+New+York+NY+10017" target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a></article>
          <article><p class="eyebrow">PHONE</p><h2>Call us</h2><p><a href="tel:+12129229999">212.922.9999</a></p></article>
          <article><p class="eyebrow">EMAIL</p><h2>Write to us</h2><p><a href="mailto:info@ammosny.com">info@ammosny.com</a></p></article>
          <article><p class="eyebrow">OPENING TIMES</p><h2>When to visit</h2><p>Monday to Friday<br>11:00am–10:45pm</p><p>Saturday &amp; Sunday<br>2:00pm–10:00pm</p></article>
        </div>
        <form class="contact-form" data-demo-form>
          <p class="eyebrow">SEND A MESSAGE</p><h2>How can we help?</h2>
          <label>Your name<input name="name" autocomplete="name" required></label>
          <label>Email address<input name="email" type="email" autocomplete="email" required></label>
          <label>Message<textarea name="message" rows="5" required></textarea></label>
          <button class="button" type="submit">PREPARE MESSAGE</button>
          <p class="form-hint">This demo form does not send or store your message. Email us directly at <a href="mailto:info@ammosny.com">info@ammosny.com</a>.</p>
          <p class="form-notice" aria-live="polite"></p>
        </form>
      </div>
    </section>`,
  },
  "/privacy-policy/": {
    title: "Privacy Policy | Ammos Estiatorio",
    render: () => `${pageTop("YOUR INFORMATION", "Privacy Notice", "How we handle the details you give us when you book a table.")}<section class="content-section section-wrap policy-copy">
      <p class="policy-updated">Last updated: December 18, 2026</p>
      <p>This notice explains what Ammos Estiatorio collects through this website, why we need it and how long we keep it.</p>
      <h2>Reservations</h2><p>When you book a table we collect your name, email address, phone number, party size, date and time, and any note you add. We use these details to hold your table, to send your confirmation, to contact you if something changes, and to welcome you on the night. We cannot hold a booking without them.</p>
      <h2>Where it is stored</h2><p>Bookings are stored in our reservation database, hosted by our infrastructure providers in the United States, and are visible to restaurant staff. Confirmation emails are delivered through our email provider. We do not sell your details, and we do not share them for marketing.</p>
      <h2>How long we keep it</h2><p>Reservation records are kept for up to 24 months so we can recognise returning guests and resolve any query about a visit, then deleted.</p>
      <h2>Your choices</h2><p>Every confirmation email contains a link to cancel your booking. To correct your details, ask what we hold, or have your record deleted, email <a href="mailto:info@ammosny.com">info@ammosny.com</a> or call <a href="tel:+12129229999">212.922.9999</a>.</p>
      <h2>Contact and newsletter forms</h2><p>The newsletter and message forms on this site are not yet connected to our systems. Nothing entered in them is transmitted or stored. Please email or call us directly.</p>
      <h2>Cookies</h2><p>We set no analytics or advertising cookies. A single cookie is used to keep restaurant staff signed in to the booking dashboard. Your browser, our hosting provider and external services such as Google Fonts may process technical request information under their own policies.</p>
      <h2>External links</h2><p>Links to maps and social networks lead to third-party services, whose privacy practices are their own.</p>
      <h2>Children’s privacy</h2><p>We do not knowingly collect personal information from children. If you believe a child has given us their details, contact us and we will remove them.</p>
      <h2>Changes</h2><p>We will update this notice if our practices change, and will revise the date above when we do.</p>
    </section>`,
  },
};

if (!document.querySelector(".header")) {
  document.body.insertAdjacentHTML("afterbegin", `
    <header class="header">
      <div class="header-row">
        <a class="header-meta" href="tel:+12129229999">212.922.9999</a>
        <a class="header-brand" href="/" aria-label="Ammos Estiatorio home"><img src="/assets/logo.svg" alt="Ammos Estiatorio"></a>
        <a class="top-book" href="/book-a-table/">Reservations</a>
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
      <nav class="nav-main" aria-label="Primary navigation">
        <a href="/menu/">Menu</a><a href="/wine-list/">Wine List</a><a href="/cocktails-more/">Cocktails &amp; More</a><a href="/about-us/">About Us</a><a href="/photo-gallery/">Photo Gallery</a><a href="/book-an-event/">Book an Event</a>
      </nav>
    </header>`);
}

if (!document.querySelector("#page-content")) {
  document.body.insertAdjacentHTML("beforeend", '<main id="page-content"></main>');
}

if (!document.querySelector(".site-footer")) {
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <section class="newsletter"><div><p class="eyebrow">STAY IN TOUCH</p><h2>SIGN UP TO OUR NEWSLETTER</h2><p>Seasonal menu highlights, new wines, special events and celebrations, delivered from our table to yours.</p></div><form class="newsletter-form" data-demo-form><label>First name<input name="firstName" autocomplete="given-name" required></label><label>Last name<input name="lastName" autocomplete="family-name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><button class="button button-light" type="submit">SIGN UP</button><p class="form-notice" aria-live="polite"></p></form></section>
      <div class="footer-bottom"><a class="footer-logo" href="/"><img src="/assets/logo.svg" alt="Ammos Estiatorio"></a><nav class="footer-links" aria-label="Footer navigation"><a href="/">Home</a><a href="/contact-us/">Contact Us</a><a href="/book-a-table/">Book a Table</a><a href="/privacy-policy/">Privacy Policy</a></nav><div class="footer-hours"><strong>OPENING TIMES</strong><span>Monday to Friday · 11:00am–10:45pm</span><span>Saturday &amp; Sunday · 2:00pm–10:00pm</span></div><div class="footer-social"><a href="https://www.instagram.com/ammosestiatorio/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/AmmosEstiatorio" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.youtube.com/watch?v=ULU6W_7U0wk" target="_blank" rel="noreferrer">YouTube</a></div><p class="copyright">© <span data-year></span> Ammos Estiatorio</p></div>
    </footer>`);
}

if (!document.querySelector(".mobile-panel")) {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="mobile-panel" aria-hidden="true"><button class="menu-close" type="button" aria-label="Close menu">&times;</button><nav aria-label="Mobile navigation"><a href="/menu/">Menu</a><a href="/wine-list/">Wine List</a><a href="/cocktails-more/">Cocktails &amp; More</a><a href="/about-us/">About Us</a><a href="/photo-gallery/">Photo Gallery</a><a href="/book-an-event/">Book an Event</a><a href="/contact-us/">Contact Us</a><a href="/book-a-table/">Book a Table</a></nav></div>`);
}

const reserveIcons = {
  people: '<svg class="reserve-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="9" cy="8" r="3.2"></circle><path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5"></path><path d="M16 5.6a3 3 0 0 1 0 5.8"></path><path d="M17.2 14.8c2 .6 3.3 2.3 3.3 4.7"></path></svg>',
  date: '<svg class="reserve-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="1.5"></rect><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"></path></svg>'
};

if (!document.querySelector(".reserve-dialog")) {
  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="reserve-dialog" aria-labelledby="reserve-title">
      <div class="reserve-panel">
        <button class="reserve-close" type="button" aria-label="Close reservations">&times;</button>
        <div class="booking-mount" data-booking></div>
      </div>
    </dialog>`);
}

if (!document.querySelector(".find-table-bar")) {
  document.body.insertAdjacentHTML("beforeend", '<button class="find-table-bar" type="button" data-reserve>Find a Table</button>');
}

if (!document.querySelector(".gallery-dialog")) {
  document.body.insertAdjacentHTML("beforeend", '<dialog class="gallery-dialog" aria-label="Photo viewer"><button class="gallery-close" type="button" aria-label="Close photo">&times;</button><img alt=""><p></p></dialog>');
}

const routeSegments = window.location.pathname.split("/").filter(Boolean);
const currentPath = routeSegments.length ? `/${routeSegments.join("/")}/` : "/";
const currentPage = pages[currentPath] || pages["/"];
document.title = currentPage.title;
document.body.classList.toggle("is-home", currentPath === "/");
document.querySelector("#page-content").innerHTML = currentPage.render();
document.querySelector("[data-year]").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const mobilePanel = document.querySelector(".mobile-panel");
const menuClose = document.querySelector(".menu-close");

function setMenu(open) {
  mobilePanel.classList.toggle("open", open);
  mobilePanel.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", open);
}

const siteHeader = document.querySelector(".header");
const setHeaderState = () => siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle.addEventListener("click", () => setMenu(true));
menuClose.addEventListener("click", () => setMenu(false));
mobilePanel.querySelectorAll("a").forEach((item) => item.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const notice = form.querySelector(".form-notice");
    if (notice) notice.textContent = "Thanks — this is a demo form and nothing was sent. Please contact Ammos directly to follow up.";
    form.reset();
  });
});

const galleryDialog = document.querySelector(".gallery-dialog");
const galleryImage = galleryDialog.querySelector("img");
const galleryCaption = galleryDialog.querySelector("p");

document.querySelectorAll(".gallery-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    galleryImage.src = tile.dataset.image;
    galleryImage.alt = tile.dataset.alt;
    galleryCaption.textContent = tile.dataset.alt;
    galleryDialog.showModal();
  });
});

document.querySelector(".gallery-close").addEventListener("click", () => galleryDialog.close());
galleryDialog.addEventListener("click", (event) => {
  if (event.target === galleryDialog) galleryDialog.close();
});

const findTableBar = document.querySelector(".find-table-bar");
if (currentPath === "/book-a-table/") {
  if (findTableBar) findTableBar.remove();
  document.body.style.paddingBottom = "0";
}

/* ---------------- Reservation widget (email-based, no backend) ---------------- */
/*
 * Bookings are saved to a Google Sheet and emailed (restaurant alert + guest thank-you).
 * Setup: see booking-sheet/SETUP.txt. Paste the Apps Script web app URL below.
 * Until then, the form falls back to an "Email my request" button.
 */
const BOOKING_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzyg8--kGffbSnTDaJpB3JLw3oJAX-IJ1xO9uWN_ixR3zwbfI2z1KqYsWmC1kH2dlqhFw/exec";
const RESTAURANT_EMAIL = "info@ammosny.com";
const PHONE_TEXT = "212.922.9999";

const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
));

/* --- Opening hours (New York time), ported client-side so no server is needed --- */
const HOURS = {
  0: { open: 14 * 60, close: 22 * 60 },        // Sun  2:00pm–10:00pm
  1: { open: 11 * 60, close: 22 * 60 + 45 },   // Mon 11:00am–10:45pm
  2: { open: 11 * 60, close: 22 * 60 + 45 },
  3: { open: 11 * 60, close: 22 * 60 + 45 },
  4: { open: 11 * 60, close: 22 * 60 + 45 },
  5: { open: 11 * 60, close: 22 * 60 + 45 },
  6: { open: 14 * 60, close: 22 * 60 },        // Sat  2:00pm–10:00pm
};
const LAST_SEATING_BUFFER = 75;   // minutes before close for the last seating
const SLOT_MINUTES = 30;          // gap between bookable times
const SEATING_MINUTES = 105;      // how long a table is held
const MIN_LEAD_MINUTES = 60;      // minimum notice for a same-day booking
const ADVANCE_DAYS = 90;          // how far ahead guests may book
const MAX_PARTY = 10;             // largest party bookable online

const partyLabel = (n) => `${n} ${Number(n) === 1 ? "guest" : "guests"}`;

function weekdayOf(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function longDate(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
}

function minutesToLabel(min) {
  const h24 = Math.floor(min / 60);
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(min % 60).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
}
function minutesToHHMM(min) {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

function nowInNewYork() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}
const todayInNewYork = () => nowInNewYork().date;

function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/* Every bookable time (in minutes) for a date, trimmed for same-day lead time. */
function timesFor(dateStr) {
  if (!dateStr) return [];
  const hours = HOURS[weekdayOf(dateStr)];
  if (!hours) return [];
  const now = nowInNewYork();
  const earliest = dateStr === now.date ? now.minutes + MIN_LEAD_MINUTES : -1;
  const last = hours.close - LAST_SEATING_BUFFER;
  const times = [];
  for (let t = hours.open; t <= last; t += SLOT_MINUTES) {
    if (t >= earliest) times.push(t);
  }
  return times;
}

function makeReference(dateStr) {
  const compact = (dateStr || todayInNewYork()).replace(/-/g, "");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AM-${compact}-${rand}`;
}

/* --- Calendar helpers for the confirmation screen --- */
function calendarLinks(b) {
  const startMin = b.timeMin;
  const endMin = startMin + SEATING_MINUTES;
  const ymd = b.date.replace(/-/g, "");
  const endYmd = endMin >= 24 * 60 ? addDays(b.date, 1).replace(/-/g, "") : ymd;
  const em = endMin % (24 * 60);
  const start = `${ymd}T${minutesToHHMM(startMin).replace(":", "")}00`;
  const end = `${endYmd}T${minutesToHHMM(em).replace(":", "")}00`;
  const title = encodeURIComponent("Table at Ammos Estiatorio");
  const loc = encodeURIComponent("52 Vanderbilt Avenue, New York, NY 10017");
  const details = encodeURIComponent(`Reservation ${b.ref} for ${partyLabel(b.seats)}.`);
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&ctz=America/New_York&location=${loc}&details=${details}`;

  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ammos Estiatorio//Reservation//EN",
    "BEGIN:VEVENT", `UID:${b.ref}@ammosny.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART;TZID=America/New_York:${start}`, `DTEND;TZID=America/New_York:${end}`,
    "SUMMARY:Table at Ammos Estiatorio",
    "LOCATION:52 Vanderbilt Avenue\\, New York\\, NY 10017",
    `DESCRIPTION:Reservation ${b.ref} for ${partyLabel(b.seats)}.`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
  return { google, icsHref };
}

function mailtoFallback(b) {
  const lines = [
    "New table reservation", "",
    `Reference: ${b.ref}`,
    `Name: ${b.name}`,
    `Email: ${b.email}`,
    `Phone: ${b.phone}`,
    `Date: ${longDate(b.date)}`,
    `Time: ${b.timeLabel}`,
    `Guests: ${b.seats}`,
    `Special requests: ${b.notes || "—"}`,
  ];
  return `mailto:${RESTAURANT_EMAIL}?subject=${encodeURIComponent("Table reservation — " + b.name)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

async function sendReservationEmail(b) {
  if (!BOOKING_SCRIPT_URL || BOOKING_SCRIPT_URL.startsWith("YOUR_")) {
    return { ok: false, reason: "nokey" };
  }
  try {
    // Apps Script web apps don't return CORS headers, so the response can't be read.
    // A resolved request means the booking reached the script; the script handles emails.
    await fetch(BOOKING_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        ref: b.ref,
        name: b.name,
        email: b.email,
        phone: b.phone,
        date: b.date,
        dateLong: longDate(b.date),
        timeLabel: b.timeLabel,
        seats: b.seats,
        notes: b.notes,
      }),
    });
    return { ok: true };
  } catch {
    return { ok: false, reason: "network" };
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneDigits = (v) => String(v || "").replace(/[^\d]/g, "");

function createBookingWidget(mount) {
  const state = {
    step: 1,
    date: "",
    time: "",            // "HH:MM"
    seats: 2,
    name: "", email: "", phone: "", notes: "",
    ref: "",
    busy: false,
    sendResult: null,    // {ok} | {ok:false, reason}
    errors: {},
  };

  const setState = (changes) => { Object.assign(state, changes); render(); };

  const minDate = todayInNewYork();
  const maxDate = addDays(minDate, ADVANCE_DAYS);

  function brand() {
    return `
      <img class="reserve-logo" src="/assets/logo.svg" alt="Ammos Estiatorio">
      <h2 class="reserve-title" id="reserve-title">Reservations</h2>
      <p class="reserve-sub">52 Vanderbilt Avenue · Midtown Manhattan</p>
      <hr class="reserve-rule">`;
  }

  function stepper() {
    const labels = ["Date & time", "Details", "Check out"];
    const current = state.step === "done" ? 4 : state.step;
    return `<ol class="rz-steps">${labels.map((label, i) => {
      const n = i + 1;
      const cls = n === current ? "is-current" : (n < current ? "is-done" : "");
      return `<li class="rz-step ${cls}" data-goto="${n}"><span class="rz-step-num">${n}</span><span class="rz-step-label">${label}</span></li>`;
    }).join("")}</ol>`;
  }

  function stepDateTime() {
    const seatOptions = Array.from({ length: MAX_PARTY }, (_, i) => i + 1)
      .map((n) => `<option value="${n}"${n === state.seats ? " selected" : ""}>${partyLabel(n)}</option>`).join("");

    const times = timesFor(state.date);
    let timeControl;
    if (!state.date) {
      timeControl = `<select name="time" disabled><option>Choose a date first</option></select>`;
    } else if (!times.length) {
      timeControl = `<select name="time" disabled><option>No times left — pick another date</option></select>`;
    } else {
      timeControl = `<select name="time" required>
        <option value="" ${state.time ? "" : "selected"} disabled>Select a time</option>
        ${times.map((t) => { const hhmm = minutesToHHMM(t); return `<option value="${hhmm}"${hhmm === state.time ? " selected" : ""}>${minutesToLabel(t)}</option>`; }).join("")}
      </select>`;
    }

    const chip = state.date && state.time
      ? `<p class="rz-chip">📅 Booking on ${escapeHtml(longDate(state.date))} · ${escapeHtml(minutesToLabel(hhmmToMin(state.time)))}</p>` : "";

    return `
      <form class="reserve-form rz-form" data-step="1" novalidate>
        <label class="reserve-field"><span>Date</span>
          <span class="reserve-control">
            <input name="date" type="date" value="${escapeHtml(state.date)}" min="${minDate}" max="${maxDate}" required>
          </span>
        </label>
        <label class="reserve-field"><span>Choose a Time</span>
          <span class="reserve-control">${timeControl}</span>
        </label>
        <label class="reserve-field"><span>Number of People</span>
          <span class="reserve-control"><select name="seats">${seatOptions}</select></span>
        </label>
        ${chip}
        <p class="rz-venue">The venue is located at 52 Vanderbilt Ave, New York, NY 10017, USA.</p>
        ${state.errors.step1 ? `<p class="booking-error" role="alert">${escapeHtml(state.errors.step1)}</p>` : ""}
        <div class="rz-nav">
          <span></span>
          <button class="button rz-next" type="submit">Next ›</button>
        </div>
        <p class="reserve-hint">Parties over ${MAX_PARTY}? Our <a href="/book-an-event/">events team</a> will look after you.</p>
      </form>`;
  }

  function fieldError(key) {
    return state.errors[key] ? `<em class="rz-field-error">${escapeHtml(state.errors[key])}</em>` : "";
  }

  function stepDetails() {
    return `
      <form class="reserve-form rz-form" data-step="2" novalidate>
        <label class="reserve-field"><span>Full Name</span>
          <span class="reserve-control is-plain"><input name="name" autocomplete="name" value="${escapeHtml(state.name)}" required></span>
          ${fieldError("name")}
        </label>
        <label class="reserve-field"><span>Email</span>
          <span class="reserve-control is-plain"><input name="email" type="email" autocomplete="email" value="${escapeHtml(state.email)}" required></span>
          ${fieldError("email")}
        </label>
        <label class="reserve-field"><span>Phone</span>
          <span class="reserve-control is-plain"><input name="phone" type="tel" autocomplete="tel" value="${escapeHtml(state.phone)}" required></span>
          ${fieldError("phone")}
        </label>
        <label class="reserve-field"><span>Anything we should know <em>· Optional</em></span>
          <span class="reserve-control is-plain">
            <textarea name="notes" rows="3" maxlength="500" placeholder="Allergies, celebrations, seating preference">${escapeHtml(state.notes)}</textarea>
          </span>
        </label>
        <input type="text" name="website" class="reserve-trap" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="rz-nav">
          <button class="rz-prev" type="button" data-back="1">‹ Prev</button>
          <button class="button rz-next" type="submit">Next ›</button>
        </div>
      </form>`;
  }

  function stepReview() {
    const rows = [
      ["Date", longDate(state.date)],
      ["Time", minutesToLabel(hhmmToMin(state.time))],
      ["Party", partyLabel(state.seats)],
      ["Name", state.name],
      ["Email", state.email],
      ["Phone", state.phone],
    ];
    if (state.notes) rows.push(["Anything we should know", state.notes]);
    return `
      <div class="rz-form">
        <dl class="booking-summary rz-review">
          ${rows.map(([dt, dd]) => `<div><dt>${escapeHtml(dt)}</dt><dd>${escapeHtml(dd)}</dd></div>`).join("")}
        </dl>
        ${state.errors.submit ? `<p class="booking-error" role="alert">${escapeHtml(state.errors.submit)}</p>` : ""}
        <div class="rz-nav">
          <button class="rz-prev" type="button" data-back="2"${state.busy ? " disabled" : ""}>‹ Prev</button>
          <button class="button rz-complete" type="button" data-complete${state.busy ? " disabled" : ""}>${state.busy ? "Sending…" : "Complete reservation"}</button>
        </div>
      </div>`;
  }

  function stepDone() {
    const b = {
      ref: state.ref, date: state.date, time: state.time,
      timeMin: hhmmToMin(state.time), timeLabel: minutesToLabel(hhmmToMin(state.time)),
      seats: state.seats, name: state.name, email: state.email, phone: state.phone, notes: state.notes,
    };
    const cal = calendarLinks(b);
    const sent = state.sendResult && state.sendResult.ok;
    const banner = sent
      ? `<p class="rz-confirm-lead">Thank you for booking with us. Your request has been sent to the restaurant — please check your email for further reference.</p>`
      : `<p class="rz-confirm-lead">Thank you — your reservation is ready. To make sure the restaurant receives it, tap the button below to send it from your email app.</p>`;
    const fallbackBtn = sent ? "" : `<a class="button rz-complete" href="${mailtoFallback(b)}">Email my request ›</a>`;
    return `
      <div class="rz-form rz-confirm">
        <div class="rz-confirm-badge" aria-hidden="true">✓</div>
        ${banner}
        <p class="rz-ref">Reference number: <strong>${escapeHtml(state.ref)}</strong></p>
        <dl class="booking-summary rz-review">
          <div><dt>Date</dt><dd>${escapeHtml(longDate(state.date))}</dd></div>
          <div><dt>Time</dt><dd>${escapeHtml(b.timeLabel)}</dd></div>
          <div><dt>Guests</dt><dd>${escapeHtml(partyLabel(state.seats))}</dd></div>
          <div><dt>Name</dt><dd>${escapeHtml(state.name)}</dd></div>
        </dl>
        ${fallbackBtn}
        <p class="rz-cal">Add to calendar: <a href="${cal.google}" target="_blank" rel="noreferrer">Google</a> · <a href="${cal.icsHref}" download="ammos-reservation.ics">Apple / Outlook</a></p>
        <button type="button" class="booking-back" data-restart>Book another table</button>
      </div>`;
  }

  function render() {
    let body;
    if (state.step === 1) body = stepDateTime();
    else if (state.step === 2) body = stepDetails();
    else if (state.step === 3) body = stepReview();
    else body = stepDone();

    mount.innerHTML = `${brand()}${state.step === "done" ? "" : stepper()}${body}`;

    const focusTarget = mount.querySelector("input:not([type=hidden]):not(.reserve-trap), select:not([disabled])");
    if (focusTarget && state.step !== 1) { /* avoid stealing focus on first open */ }
  }

  function hhmmToMin(hhmm) {
    const [h, m] = String(hhmm).split(":").map(Number);
    return h * 60 + m;
  }

  // ---- interactions ----
  mount.addEventListener("change", (event) => {
    const t = event.target;
    if (t.name === "date") { state.date = t.value; state.time = ""; state.errors = {}; render(); }
    else if (t.name === "time") { state.time = t.value; render(); }
    else if (t.name === "seats") { state.seats = Number(t.value); }
  });

  mount.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    if (form.dataset.step === "1") {
      const data = new FormData(form);
      state.date = String(data.get("date") || "");
      state.seats = Number(data.get("seats") || state.seats);
      state.time = String(data.get("time") || state.time);
      if (!state.date) return setState({ errors: { step1: "Please choose a date." } });
      if (!state.time) return setState({ errors: { step1: "Please choose a time." } });
      setState({ step: 2, errors: {} });
    } else if (form.dataset.step === "2") {
      const data = new FormData(form);
      if (String(data.get("website") || "").trim()) return; // honeypot
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const notes = String(data.get("notes") || "").trim();
      const errors = {};
      if (!name) errors.name = "Please enter your name.";
      if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
      if (phoneDigits(phone).length < 7) errors.phone = "The phone number is incorrect.";
      Object.assign(state, { name, email, phone, notes });
      if (Object.keys(errors).length) return setState({ errors });
      setState({ step: 3, errors: {} });
    }
  });

  mount.addEventListener("click", async (event) => {
    const back = event.target.closest("[data-back]");
    if (back) return setState({ step: Number(back.dataset.back), errors: {} });

    const goto = event.target.closest("[data-goto]");
    if (goto) {
      const n = Number(goto.dataset.goto);
      if (n < (state.step === "done" ? 4 : state.step)) setState({ step: n, errors: {} });
      return;
    }

    if (event.target.closest("[data-restart]")) {
      return setState({ step: 1, date: "", time: "", name: "", email: "", phone: "", notes: "", ref: "", sendResult: null, errors: {} });
    }

    if (event.target.closest("[data-complete]")) {
      if (state.busy) return;
      const ref = state.ref || makeReference(state.date);
      setState({ busy: true, ref, errors: {} });
      const b = {
        ref, date: state.date, time: state.time, timeLabel: minutesToLabel(hhmmToMin(state.time)),
        seats: state.seats, name: state.name, email: state.email, phone: state.phone, notes: state.notes,
      };
      const result = await sendReservationEmail(b);
      setState({ busy: false, sendResult: result, step: "done" });
    }
  });

  render();
  return { reset: () => setState({ step: 1, date: "", time: "", name: "", email: "", phone: "", notes: "", ref: "", sendResult: null, errors: {} }) };
}

const bookingWidgets = new Map();
document.querySelectorAll("[data-booking]").forEach((mount) => {
  bookingWidgets.set(mount, createBookingWidget(mount));
});

/* ---------------- Popup wiring ---------------- */

const reserveDialog = document.querySelector(".reserve-dialog");
const dialogWidget = reserveDialog ? bookingWidgets.get(reserveDialog.querySelector("[data-booking]")) : null;

function openReserve() {
  setMenu(false);
  if (dialogWidget) dialogWidget.reset();
  reserveDialog.showModal();
  document.body.classList.add("menu-open");
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest('[data-reserve], a[href="/book-a-table/"]');
  if (!trigger || currentPath === "/book-a-table/") return;
  event.preventDefault();
  openReserve();
});

if (reserveDialog) {
  reserveDialog.querySelector(".reserve-close").addEventListener("click", () => reserveDialog.close());
  reserveDialog.addEventListener("click", (event) => {
    if (event.target === reserveDialog) reserveDialog.close();
  });
  reserveDialog.addEventListener("close", () => document.body.classList.remove("menu-open"));
}

if (window.location.hash === "#reserve" && currentPath !== "/book-a-table/") openReserve();
window.addEventListener("hashchange", () => {
  if (window.location.hash === "#reserve" && currentPath !== "/book-a-table/") openReserve();
});
