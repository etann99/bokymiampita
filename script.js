const CATALOGUE = [
  {"titre": "Room Hate", "auteur": "Penelope Ward"},
  {"titre": "Our Sacred Honor", "auteur": "J.BENNETT"},
  {"titre": "Daughter of Deceit", "auteur": "Laura Walker"},
  {"titre": "Exploring Christian Literature", "auteur": "Michael Liberty Press"},
  {"titre": "Grammaire Malgache", "auteur": "Régis Rajemisa"},
  {"titre": "De sang-froid", "auteur": "Truman Capote"},
  {"titre": "The Day's work", "auteur": "Rudyard Kipling"},
  {"titre": "Le futur dévoilé", "auteur": "Scott Macgregor"},
  {"titre": "Murs de mon cœur", "auteur": "Dr.Bruce Thompson et Barbara Thompson"},
  {"titre": "101 Word Games", "auteur": "George P.McCallum"},
  {"titre": "L'École des femmes", "auteur": "Molière"},
  {"titre": "Vertiges", "auteur": "Robin Cook"},
  {"titre": "La poursuite du bonheur", "auteur": "Douglas Kennedy"},
  {"titre": "Ombres chinoises", "auteur": "Frances Fyfield"},
  {"titre": "La cache", "auteur": "Christophe Boltanski"},
  {"titre": "Seyvoz", "auteur": "Maylis de Kerangal"},
  {"titre": "Trois jours chez ma mère", "auteur": "François Weyergans"},
  {"titre": "Les Chemins de garance", "auteur": "Françoise Bourdon"},
  {"titre": "Tristan et Iseult", "auteur": ""},
  {"titre": "La neige et le sang", "auteur": "Christian de Montella"},
  {"titre": "10 Things Every Minister Needs to Know", "auteur": "Ronnie Floyd"},
  {"titre": "Le Goût âpre des kakis", "auteur": "ZOYÂ PIRZÂD"},
  {"titre": "IN EVIL HOUR", "auteur": "Gabriel Garcià Márquez"},
  {"titre": "Moonlocket", "auteur": "Peter Bunzl"},
  {"titre": "Wrecked", "auteur": "Wrecked"},
  {"titre": "Point de rupture", "auteur": "Tom Clancy"},
  {"titre": "Le messager Évangélique", "auteur": "Vevey"},
  {"titre": "La bonne bonne nouvelle", "auteur": "Vevey"},
  {"titre": "Tiako Madagascar", "auteur": "Ramino Paul"},
  {"titre": "More than a Carpenter", "auteur": "Josh Mc Dowell"},
  {"titre": "new revelations of the americas before columbus", "auteur": "charles c. mann"},
  {"titre": "strengthening your grip", "auteur": "charles R. Swindol"},
  {"titre": "Earth'sBug eyes monsters", "auteur": "Alice L. Hopf"},
  {"titre": "breaking the Barriers", "auteur": "Jason Frenn"},
  {"titre": "cross roads", "auteur": "Jonathan"},
  {"titre": "les évasions particuliers", "auteur": "Véronique Olmi"},
  {"titre": "Horohoro x Lova", "auteur": "Docteur X"},
  {"titre": "Ilay mpitondra Antsamotady", "auteur": "Docteur X"},
  {"titre": "Ireo Andriambavin'ny Fitiavako", "auteur": "Docteur X"},
  {"titre": "The Adventure of Missionary Heroism", "auteur": "John C.Lambert"},
  {"titre": "les merveilleux noms de Jésus", "auteur": "Allegra McBirney"},
  {"titre": "Bonne nuit Seigneur", "auteur": "Dr.John Trent"},
  {"titre": "Ilay fialonana mandrava", "auteur": "Harold Kallemeyen"},
  {"titre": "Insight's Bible Companion", "auteur": "Charles R.Swindoll"},
  {"titre": "Persécution", "auteur": "Stephen Dobyns"},
  {"titre": "Retour à la grande ombre", "auteur": "Håkan NESSER"},
  {"titre": "A joyful heart", "auteur": "Glorianne K.Gibbs"},
  {"titre": "Études sur La Parole", "auteur": "J.-N. DARBY"},
  {"titre": "Fable livres  I à VI", "auteur": "Jean de la Fontaine"},
  {"titre": "Inconnu à cette adresse", "auteur": "Kressmann Taylor"},
  {"titre": "Profondeurs", "auteur": "Henning Mankell"},
  {"titre": "Cache-toi si tu peux", "auteur": "Mary Jane Clark"},
  {"titre": "City girl", "auteur": "Sarah Mlynowski"},
  {"titre": "Lesage", "auteur": "Gil blas"},
  {"titre": "Françoise Dolto", "auteur": "La cause des enfants"},
  {"titre": "Le messager Évangélique", "auteur": "Vevey"},
  {"titre": "Ireo Andriambavi'ny Fitiavako 1", "auteur": "R.Aldo Claude"},
  {"titre": "Lakolisim-paty misasakalina", "auteur": "Docteur X"},
  {"titre": "Raban-Tsahona (2)", "auteur": "Mialisoa"},
  {"titre": "Nosy Wak-Wak (2)", "auteur": "R.Aldo"},
  {"titre": "Le roman des régimes", "auteur": "Jean-Michel Cohen"},
  {"titre": "Les heures", "auteur": "Michael Cunningham"},
  {"titre": "Le livre du rire et de l'oubli", "auteur": "Kundera"},
  {"titre": "Le fil des souvenirs", "auteur": "Victoria Hislop"},
  {"titre": "Une histoire de la science-fiction-1", "auteur": "Jacques sadoul"},
  {"titre": "le savoir écrire", "auteur": "André jouette"},
  {"titre": "Qu'est-ce que tout cela veut dire?", "auteur": "Thomas Nagel"},
  {"titre": "Une histoire de la science-fiction-2", "auteur": "Jacques sadoul"},
  {"titre": "Un si grand amour", "auteur": "Danielle Steel"},
  {"titre": "la Femme qui fuit", "auteur": "Anaïs Barbeau -Lavalette"},
  {"titre": "la fille de sa mère", "auteur": "Jennifer Wiener"},
  {"titre": "Ilay mpitoraka antsamotady", "auteur": "R.Aldo Claude"},
  {"titre": "No et Moi", "auteur": "Delphine De Vigan"},
  {"titre": "La traversée de l'été", "auteur": "Truman Capote"},
  {"titre": "La Maison Etcheverry", "auteur": "André-Jean Lafaurie"},
  {"titre": "The Midnight Library  (2)", "auteur": "Matt Haig"},
  {"titre": "It ends with us (2)", "auteur": "Colleen Hoover"},
  {"titre": "A gentleman in Moscow (2)", "auteur": "Amor Towles"},
  {"titre": "Au secours Pardon", "auteur": "Frédéric Beigbeder"},
  {"titre": "Le dernier bus pour Woodstock", "auteur": "Colin Dexter"},
  {"titre": "Your mental mess", "auteur": "Dr.Caroline leaf"},
  {"titre": "Canada", "auteur": "Richard Ford"},
  {"titre": "I wish I knew That", "auteur": "Patricia A.Halbert"},
  {"titre": "Food and Nutrition for every kid", "auteur": "Janice Vancleave's"},
  {"titre": "les hauts de Hurle-Vent", "auteur": "Emily Brontë"},
  {"titre": "Ireo andriambavin'ny fitiavako II", "auteur": "R.Aldo"},
  {"titre": "Geisha", "auteur": "Arthur Golden"},
  {"titre": "Le livre du prophète Ésaïe", "auteur": ""},
  {"titre": "Queen Bee", "auteur": "Gaïa Alexia"},
  {"titre": "Études sur la parole (2)", "auteur": "J.-N.DARBY"},
  {"titre": "La Bonne Nouvelle", "auteur": ""},
  {"titre": "Étude sur les proverbes", "auteur": ""},
  {"titre": "Ilay litera \"F\"", "auteur": "R.Aldo"},
  {"titre": "La vie à pleines mains", "auteur": ""},
  {"titre": "Bonne nouvelle (3)", "auteur": ""},
  {"titre": "Le messager Évangélique (4)", "auteur": ""},
  {"titre": "A promise to keep", "auteur": "James D. Smart"},
  {"titre": "Horohoro", "auteur": "Docteur X"},
  {"titre": "Ilay mpitoraka antsamotady", "auteur": "R.Aldo Claude"},
  {"titre": "Princesse sans trône", "auteur": "Jude Deveraux"},
  {"titre": "Pierre et Jean", "auteur": "Guy de Maupassant"},
  {"titre": "Deadly voyage", "auteur": "Jamie Laidlaw"},
  {"titre": "How i met your mother", "auteur": "Barney Stinson et Matt kuhn"},
  {"titre": "la pyramide assassinée", "auteur": "Christian Jacq"},
  {"titre": "on frappe à la porte", "auteur": "Bill Ballinger"},
  {"titre": "Nofy an-tsary [Rêve imagé]", "auteur": "Tahina Rakotoarivony"},
  {"titre": "Mon cahier, ma grossesse et Moi", "auteur": "Véronique Deiller"},
  {"titre": "Stephen King", "auteur": "JFK et Jackie"},
  {"titre": "Les rescapés du coeur", "auteur": "Nicholas Sparks"},
  {"titre": "Ireo Andriambavin'fitiavako", "auteur": "R.Aldo Claude et Chandy Rouanne Batsu"},
  {"titre": "Les enfants de la liberté", "auteur": "Marc Levy"},
  {"titre": "Delightful Desserts", "auteur": "The Pampered Chef"},
  {"titre": "Collusion", "auteur": "Stuart Neville"},
  {"titre": "Handyman secrets", "auteur": "By Dr.Myles  H.Bader"},
  {"titre": "Best -Loved Recipes", "auteur": "Hershey's"},
  {"titre": "Racine Bérénice", "auteur": "Larousse"},
  {"titre": "Fablehaven", "auteur": "Brandon Mull"},
  {"titre": "Silk", "auteur": "Alessandro Baricco"},
  {"titre": "She lived a miracle", "auteur": "Karen"},
  {"titre": "The master's Violin", "auteur": "Martelle Reed"},
  {"titre": "God's Little Instruction Book for men", "auteur": ""},
  {"titre": "Le messager Évangélique (3)", "auteur": "Vevey"},
  {"titre": "Le meilleur du monde", "auteur": "Aldous Huxley"},
  {"titre": "La vie à pleines mains", "auteur": ""},
  {"titre": "Beyond ourselves", "auteur": "Catherine Marshall"},
  {"titre": "Beyond ordinary", "auteur": "Justin & Trisha Davis"},
  {"titre": "The story we find ourselves in", "auteur": "Brian D. McLaren"},
  {"titre": "Around the world in eighty Days", "auteur": "Jules Verne"},
  {"titre": "One-Dish meals", "auteur": "America's Favorite Brand Name"},
  {"titre": "La sainte Bible", "auteur": "Louis Second"},
  {"titre": "Abondantlife", "auteur": "Amélie nothomb"},
  {"titre": "Anne of green Gables", "auteur": "L.M.Montgomery"},
  {"titre": "The woman in white", "auteur": "Wilkie Collins"},
  {"titre": "What is a Googly ?", "auteur": "Rob Eastaway"},
  {"titre": "Raiso antanana ny fiainanao", "auteur": "Voniary"},
  {"titre": "Henoy ny Baiboly (3)", "auteur": "Guylaine Jeannin"},
  {"titre": "Les fondamentaux d'un foyer stable et heureus", "auteur": "Samuel et Dorothée Hatzakortzian"},
  {"titre": "Les Ados", "auteur": "Dr Laurence LEVY-DUTEL"},
  {"titre": "As amererican as apple pie", "auteur": "Andrea Boeshaar"},
  {"titre": "Méditations", "auteur": "Par H.H"},
  {"titre": "Richesse enfouies", "auteur": "Luc  Bussière"},
  {"titre": "Beanie ans His Pony", "auteur": "Ruth Latrobe Carroll"},
  {"titre": "Beanie and his Dog", "auteur": "Ruth Latrobe Carroll"},
  {"titre": "Inspecteur Christophe Rabearimanana", "auteur": "Zara Ainga"},
  {"titre": "Evidence Not seen", "auteur": "Darlene Deibler Rose"},
  {"titre": "What Got You Here Won't Get You There", "auteur": "Marshall Goldsmith"},
  {"titre": "La surprise", "auteur": "Allegra McBirney"},
  {"titre": "le message ailé", "auteur": "Allegra McBirney"},
  {"titre": "Le grand test", "auteur": "Allegra McBirney"},
  {"titre": "André, Katie et les envahisseurs", "auteur": "Allegra McBirney"},
  {"titre": "l'animal aux trois costumes le sauveteur", "auteur": "Allegra McBirney"},
  {"titre": "L'explosion", "auteur": "Allegra McBirney"},
  {"titre": "Ilay mpanjono nanan-karena", "auteur": "Marthe Rasoa"},
  {"titre": "Men called him master", "auteur": ""},
  {"titre": "Rabbi!", "auteur": "Yani Maeder"},
  {"titre": "Putting Bible", "auteur": "Dave Pelz's"},
  {"titre": "Game Bible", "auteur": "Dave Pelz's"},
  {"titre": "Wish Sisa Kaye", "auteur": "Audrey Carlan"},
  {"titre": "Angel", "auteur": "Elizabeth Taylor"},
  {"titre": "Avis non autorisés", "auteur": "Françoise Hardy"},
  {"titre": "Les Variants", "auteur": "Robison Wells"},
  {"titre": "Chronique d'un désir d'enfant", "auteur": "Judith Uyterlinde"},
  {"titre": "Le petit livre de l'IKIGAÏ", "auteur": "Ken Mogi"},
  {"titre": "Cinquante nuances de Grey", "auteur": "EL James"},
  {"titre": "Le printemps des Dieux", "auteur": "Leon Garfield/ Edward Blishen"},
  {"titre": "Grenzen Los", "auteur": "Charles Eckert"},
  {"titre": "Culottées", "auteur": "Pénélope Bagieu"},
  {"titre": "Cinquante nuances plus sombres", "auteur": "EL James"},
  {"titre": "Les Verrous inconscients de la fécondité", "auteur": "Joëlle Des Jardins-Simon et Sylvie Debras"},
  {"titre": "Ilay mpanao vy very Tom Shawer", "auteur": "Mark Twain"},
  {"titre": "Éloge de l'énergie vagabonde", "auteur": "Sylvain Tesson"},
  {"titre": "Ordre de tuer", "auteur": "Andy McNAB"},
  {"titre": "Ann, Hôtesse de l'air", "auteur": "Pamela Hawken"},
  {"titre": "Beau comme Apollon", "auteur": "Barbara Cartland"},
  {"titre": "l'appel de l'ange", "auteur": "Guillaume MUSSO"},
  {"titre": "La saison des Américains", "auteur": "Christine Arnothy"},
  {"titre": "Fahr  Mit", "auteur": "Nathan"},
  {"titre": "word and redeemer", "auteur": "James M. Carmody , S.J. Thomas E Clarke, S.J."},
  {"titre": "Les chevaliers d'antarès", "auteur": "Anne Robillard"},
  {"titre": "Resy ny mangina", "auteur": "Rasamy"},
  {"titre": "Soleil hopi", "auteur": "Don C. Talayesva"},
  {"titre": "Romeo and Julia aufL", "auteur": ""},
  {"titre": "Lahatsoratra voafatntina", "auteur": "Prosper Rajaobelina"},
  {"titre": "La symphonie pastorale", "auteur": "Isabelle Paludes"},
  {"titre": "quand serait oooh Ok ok iiÔôôôôô i", "auteur": ""},
  {"titre": "Men called him master", "auteur": ""},
  {"titre": "Rabbi!", "auteur": "Yani Maeder"},
  {"titre": "Putting Bible", "auteur": "Dave Pelz's"},
  {"titre": "Game Bible", "auteur": "Dave Pelz's"},
  {"titre": "Cinquante nuances plus claires", "auteur": "El James"},
  {"titre": "Les trésors de la vie", "auteur": "Belva Plain"}
];

// ===============================
// BOKY MIAMPITA - SCRIPT GLOBAL (no fetch, inlined data)
// ===============================

let filteredBooks = [];

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav a[data-section], a[data-section].section-cta, a[data-section].hero-cta");
  const sections = document.querySelectorAll(".page-section");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");

  function showSection(id) {
    sections.forEach(sec => sec.classList.toggle("active", sec.id === id));
    navLinks.forEach(link => {
      if (link.closest("nav")) {
        const target = link.getAttribute("data-section");
        link.classList.toggle("active", target === id);
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (nav && nav.classList.contains("open")) nav.classList.remove("open");
  }

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      const target = link.getAttribute("data-section");
      if (target) { e.preventDefault(); showSection(target); }
    });
  });

  if (menuToggle && nav) menuToggle.addEventListener("click", () => nav.classList.toggle("open"));

  // Default section
  showSection("fandraisana");

  // Initialize catalogue from inlined data
  initCatalogue();
});

function initCatalogue() {
  filteredBooks = [...CATALOGUE];
  renderBooks();
  setupSearchAndFilters();
  loadRecentBooks();
}

function renderBooks() {
  const container = document.getElementById('book-container');
  const countDiv = document.getElementById('book-count');
  const noResults = document.getElementById('no-results');
  if (!container) return;

  if (filteredBooks.length === 0) {
    container.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    if (countDiv) countDiv.textContent = '';
    return;
  }
  if (noResults) noResults.style.display = 'none';
  if (countDiv) countDiv.textContent = `Boky ${filteredBooks.length} no hita`;

  container.innerHTML = filteredBooks.map(book => createBookCard(book)).join('');
}

function createBookCard(book) {
  const colors = [
    'linear-gradient(135deg, #FFE5D9, #F8D7DA)',
    'linear-gradient(135deg, #D4E5F7, #E8DFF5)',
    'linear-gradient(135deg, #D5E8D4, #FFE5D9)',
    'linear-gradient(135deg, #F8D7DA, #D4E5F7)',
    'linear-gradient(135deg, #E8DFF5, #D5E8D4)'
  ];
  const icons = ['📖', '📚', '📕', '📘', '📗', '📙'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const randomIcon = icons[Math.floor(Math.random() * icons.length)];

  return `
    <article class="book-card">
      <div class="book-cover" style="background: ${randomColor};">${randomIcon}</div>
      <h3 class="book-title">${escapeHtml(book.titre)}</h3>
      <p class="book-author">${escapeHtml(book.auteur || 'Mpanoratra tsy fantatra')}</p>
    </article>
  `;
}

function loadRecentBooks() {
  const container = document.getElementById('recent-books');
  if (!container || CATALOGUE.length === 0) return;
  const recent = CATALOGUE.slice(-3).reverse();
  container.innerHTML = recent.map(book => createBookCard(book)).join('');
}

function setupSearchAndFilters() {
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  if (searchInput) searchInput.addEventListener('input', applyFilters);
  if (sortSelect) sortSelect.addEventListener('change', applyFilters);
}

function applyFilters() {
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  let books = [...CATALOGUE];

  if (searchInput && searchInput.value.trim()) {
    const q = searchInput.value.toLowerCase().trim();
    books = books.filter(b =>
      (b.titre && b.titre.toLowerCase().includes(q)) ||
      (b.auteur && b.auteur.toLowerCase().includes(q))
    );
  }

  if (sortSelect) {
    switch (sortSelect.value) {
      case 'title-asc':
        books.sort((a,b) => (a.titre||'').localeCompare(b.titre||''));
        break;
      case 'title-desc':
        books.sort((a,b) => (b.titre||'').localeCompare(a.titre||''));
        break;
      case 'author-asc':
        books.sort((a,b) => (a.auteur||'').localeCompare(b.auteur||''));
        break;
      case 'recent':
      default:
        break;
    }
  }

  filteredBooks = books;
  renderBooks();
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
