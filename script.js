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

/* ---------------- Reservation widget ---------------- */

const PHONE_TEXT = "212.922.9999";
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
));

const partyLabel = (n) => `${n} ${Number(n) === 1 ? "guest" : "guests"}`;

function longDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    timeZone: "UTC", weekday: "long", month: "long", day: "numeric",
  });
}

function todayInNewYork() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(new Date()).map((part) => [part.type, part.value])
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}

async function callApi(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  let payload = null;
  try { payload = await response.json(); } catch { /* non-JSON error page */ }
  if (!response.ok) {
    const message = payload && payload.error
      ? payload.error
      : `We could not reach our booking system. Please call ${PHONE_TEXT}.`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return payload;
}

function createBookingWidget(mount) {
  const state = {
    step: "search",
    party: 2,
    date: todayInNewYork(),
    time: null,
    slots: [],
    booking: null,
    error: "",
    busy: false,
  };

  const setState = (changes) => {
    Object.assign(state, changes);
    render();
  };

  function header(title, sub) {
    return `
      <img class="reserve-logo" src="/assets/logo.svg" alt="Ammos Estiatorio">
      <h2 class="reserve-title" id="reserve-title">${escapeHtml(title)}</h2>
      <p class="reserve-sub">${escapeHtml(sub)}</p>
      <hr class="reserve-rule">`;
  }

  function errorBlock() {
    return state.error ? `<p class="booking-error" role="alert">${escapeHtml(state.error)}</p>` : "";
  }

  function searchStep() {
    const options = Array.from({ length: 10 }, (_, i) => i + 1)
      .map((n) => `<option value="${n}"${n === state.party ? " selected" : ""}>${partyLabel(n)}</option>`)
      .join("");
    return `
      ${header("Reservations", "52 Vanderbilt Avenue · Midtown Manhattan")}
      <form class="reserve-form" data-step="search" novalidate>
        <label class="reserve-field">
          <span>Number of People</span>
          <span class="reserve-control">${reserveIcons.people}
            <select name="party" autofocus>${options}</select>
          </span>
        </label>
        <label class="reserve-field">
          <span>Date</span>
          <span class="reserve-control">${reserveIcons.date}
            <input name="date" type="date" value="${escapeHtml(state.date)}" min="${escapeHtml(todayInNewYork())}" required>
          </span>
        </label>
        ${errorBlock()}
        <button class="button reserve-submit" type="submit"${state.busy ? " disabled" : ""}>
          ${state.busy ? "Checking…" : "Find a Table"}
        </button>
        <p class="reserve-hint">Parties over 10? Our
          <a href="/book-an-event/">events team</a> will look after you.</p>
      </form>`;
  }

  function timesStep() {
    const open = state.slots.filter((slot) => slot.available);
    const body = open.length
      ? `<div class="slot-grid" role="group" aria-label="Available times">
          ${state.slots.map((slot) => `
            <button type="button" class="slot${slot.available ? "" : " is-full"}"
              data-time="${escapeHtml(slot.time)}"${slot.available ? "" : " disabled"}>
              ${escapeHtml(slot.label)}
            </button>`).join("")}
        </div>`
      : `<p class="booking-empty">No tables left for ${escapeHtml(partyLabel(state.party))} that day.
          Try another date, or call us on <a href="tel:+12129229999">${PHONE_TEXT}</a>.</p>`;

    return `
      ${header("Choose a Time", `${longDate(state.date)} · ${partyLabel(state.party)}`)}
      ${errorBlock()}
      ${body}
      <button type="button" class="booking-back" data-back="search">← Change date or party</button>`;
  }

  function guestStep() {
    const chosen = state.slots.find((slot) => slot.time === state.time);
    return `
      ${header("Your Details", `${longDate(state.date)} · ${chosen ? chosen.label : ""} · ${partyLabel(state.party)}`)}
      <form class="reserve-form" data-step="guest" novalidate>
        <label class="reserve-field">
          <span>Full Name</span>
          <span class="reserve-control is-plain"><input name="name" autocomplete="name" required autofocus></span>
        </label>
        <label class="reserve-field">
          <span>Email</span>
          <span class="reserve-control is-plain"><input name="email" type="email" autocomplete="email" required></span>
        </label>
        <label class="reserve-field">
          <span>Phone</span>
          <span class="reserve-control is-plain"><input name="phone" type="tel" autocomplete="tel" required></span>
        </label>
        <label class="reserve-field">
          <span>Anything we should know <em>· Optional</em></span>
          <span class="reserve-control is-plain">
            <textarea name="notes" rows="2" maxlength="500" placeholder="Allergies, celebrations, seating preference"></textarea>
          </span>
        </label>
        <input type="text" name="website" class="reserve-trap" tabindex="-1" autocomplete="off" aria-hidden="true">
        ${errorBlock()}
        <button class="button reserve-submit" type="submit"${state.busy ? " disabled" : ""}>
          ${state.busy ? "Booking…" : "Confirm Booking"}
        </button>
        <button type="button" class="booking-back" data-back="times">← Choose another time</button>
      </form>`;
  }

  function doneStep() {
    const booking = state.booking;
    return `
      ${header("Table Confirmed", `Confirmation ${booking.id}`)}
      <dl class="booking-summary">
        <div><dt>Date</dt><dd>${escapeHtml(longDate(booking.date))}</dd></div>
        <div><dt>Time</dt><dd>${escapeHtml(booking.label)}</dd></div>
        <div><dt>Party</dt><dd>${escapeHtml(partyLabel(booking.partySize))}</dd></div>
        <div><dt>Name</dt><dd>${escapeHtml(booking.name)}</dd></div>
      </dl>
      <p class="reserve-hint">A confirmation is on its way to your inbox. Tables are held for 15 minutes.
        To change anything, call us on <a href="tel:+12129229999">${PHONE_TEXT}</a>.</p>
      <button type="button" class="booking-back" data-back="search">Book another table</button>`;
  }

  function cancelledStep() {
    return `
      ${header("Booking Cancelled", `Confirmation ${state.booking.id}`)}
      <p class="booking-empty">Your table on ${escapeHtml(longDate(state.booking.date))} at
        ${escapeHtml(state.booking.label)} has been released. We hope to see you another time.</p>
      <button type="button" class="booking-back" data-back="search">Book a new table</button>`;
  }

  function render() {
    if (state.step === "times") mount.innerHTML = timesStep();
    else if (state.step === "guest") mount.innerHTML = guestStep();
    else if (state.step === "done") mount.innerHTML = doneStep();
    else if (state.step === "cancelled") mount.innerHTML = cancelledStep();
    else mount.innerHTML = searchStep();

    const focusTarget = mount.querySelector("[autofocus]");
    if (focusTarget && state.step !== "search") focusTarget.focus();
  }

  async function loadTimes() {
    setState({ busy: true, error: "" });
    try {
      const data = await callApi(`/api/availability?date=${encodeURIComponent(state.date)}&party=${state.party}`);
      if (data.closed) {
        setState({ busy: false, error: data.reason || "We are closed that day. Please choose another date." });
        return;
      }
      setState({ busy: false, slots: data.slots, step: "times" });
    } catch (error) {
      setState({ busy: false, error: error.message });
    }
  }

  async function submitBooking(form) {
    const data = new FormData(form);
    setState({ busy: true, error: "" });
    try {
      const result = await callApi("/api/reservations", {
        method: "POST",
        body: JSON.stringify({
          date: state.date,
          time: state.time,
          party: state.party,
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          notes: data.get("notes"),
          website: data.get("website"),
        }),
      });
      setState({ busy: false, booking: result.booking, step: "done" });
    } catch (error) {
      // A slot taken in the meantime sends the guest back to a fresh list.
      if (error.status === 409) {
        setState({ busy: false, error: error.message, step: "times" });
        loadTimes();
        return;
      }
      setState({ busy: false, error: error.message });
    }
  }

  mount.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.busy) return;
    const form = event.target;
    if (form.dataset.step === "search") {
      const data = new FormData(form);
      state.party = Number(data.get("party"));
      state.date = String(data.get("date"));
      if (!state.date) { setState({ error: "Please choose a date." }); return; }
      loadTimes();
    } else if (form.dataset.step === "guest") {
      if (!form.reportValidity()) return;
      submitBooking(form);
    }
  });

  mount.addEventListener("click", (event) => {
    const slot = event.target.closest(".slot:not(.is-full)");
    if (slot) { setState({ time: slot.dataset.time, step: "guest", error: "" }); return; }
    const back = event.target.closest("[data-back]");
    if (back) {
      const target = back.dataset.back;
      if (target === "search") setState({ step: "search", error: "", time: null, booking: null });
      else setState({ step: target, error: "" });
    }
  });

  async function runCancellation(id, token) {
    mount.innerHTML = `${header("One moment", "Cancelling your booking")}`;
    try {
      const result = await callApi("/api/cancel", {
        method: "POST",
        body: JSON.stringify({ id, token }),
      });
      setState({ booking: result.booking, step: "cancelled" });
    } catch (error) {
      setState({ step: "search", error: error.message });
    }
  }

  render();
  return { reset: () => setState({ step: "search", error: "", time: null, booking: null }), runCancellation };
}

const bookingWidgets = new Map();
document.querySelectorAll("[data-booking]").forEach((mount) => {
  bookingWidgets.set(mount, createBookingWidget(mount));
});

/* ---------------- Popup wiring ---------------- */

const reserveDialog = document.querySelector(".reserve-dialog");
const dialogWidget = bookingWidgets.get(reserveDialog.querySelector("[data-booking]"));
const pageWidget = bookingWidgets.get(document.querySelector("#page-content [data-booking]"));

function openReserve() {
  setMenu(false);
  reserveDialog.showModal();
  document.body.classList.add("menu-open");
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest('[data-reserve], a[href="/book-a-table/"]');
  if (!trigger || currentPath === "/book-a-table/") return;
  event.preventDefault();
  openReserve();
});

reserveDialog.querySelector(".reserve-close").addEventListener("click", () => reserveDialog.close());
reserveDialog.addEventListener("click", (event) => {
  if (event.target === reserveDialog) reserveDialog.close();
});
reserveDialog.addEventListener("close", () => document.body.classList.remove("menu-open"));

if (window.location.hash === "#reserve" && currentPath !== "/book-a-table/") openReserve();
window.addEventListener("hashchange", () => {
  if (window.location.hash === "#reserve" && currentPath !== "/book-a-table/") openReserve();
});

/* A cancellation link from a confirmation email. */
const params = new URLSearchParams(window.location.search);
if (params.get("cancel") && params.get("token")) {
  const target = pageWidget || dialogWidget;
  if (target) {
    if (!pageWidget) openReserve();
    target.runCancellation(params.get("cancel"), params.get("token"));
  }
}
