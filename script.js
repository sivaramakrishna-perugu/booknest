// =============================
// BookNest E-Commerce JavaScript
// =============================

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    price: 450,
    category: "Self Help",
    description: "A practical guide to building good habits, breaking bad ones, and making small changes that create remarkable results.",
    image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 300,
    category: "Novel",
    description: "A classic inspirational novel about following your dreams, discovering your purpose, and listening to your heart.",
    image: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg"
  },
  {
    id: 3,
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 550,
    category: "Programming",
    description: "A practical software engineering book about writing readable, maintainable and professional code.",
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
  },
  {
    id: 4,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 420,
    category: "Self Help",
    description: "Timeless lessons about wealth, greed, happiness, risk and the way people think about money.",
    image: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
  },
  {
    id: 5,
    title: "Harry Potter and the Philosopher's Stone",
    author: "J. K. Rowling",
    price: 380,
    category: "Novel",
    description: "The beginning of a magical adventure at Hogwarts School of Witchcraft and Wizardry.",
    image: "https://covers.openlibrary.org/b/isbn/9781408855652-L.jpg"
  },
  {
    id: 6,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    price: 850,
    category: "Textbook",
    description: "A comprehensive textbook covering algorithms, data structures, analysis and computer science fundamentals.",
    image: "https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg"
  },
  {
    id: 7,
    title: "Python Crash Course",
    author: "Eric Matthes",
    price: 620,
    category: "Programming",
    description: "A hands-on introduction to Python programming, projects, testing and practical application development.",
    image: "https://covers.openlibrary.org/b/isbn/9781593279288-L.jpg"
  },
  {
    id: 8,
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    price: 720,
    category: "Textbook",
    description: "A detailed textbook covering database architecture, SQL, transactions, storage and database design.",
    image: "https://covers.openlibrary.org/b/isbn/9780078022159-L.jpg"
  },
  {
    id: 9,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 399,
    category: "Self Help",
    description: "A popular book about money, investing and financial education.",
    image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
  },
  {
    id: 10,
    title: "The Power of Your Subconscious Mind",
    author: "Joseph Murphy",
    price: 299,
    category: "Self Help",
    description: "A classic book about the power of the subconscious mind.",
    image: "https://covers.openlibrary.org/b/isbn/9788194790831-L.jpg"
},
{
    id: 11,
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    price: 350,
    category: "Novel",
    description: "An inspiring autobiography about the life and journey of Dr. A. P. J. Abdul Kalam.",
    image: "https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg"
},
{
    id: 12,
    title: "Java: The Complete Reference",
    author: "Herbert Schildt",
    price: 699,
    category: "Programming",
    description: "A comprehensive reference for learning Java programming.",
    image: "https://covers.openlibrary.org/b/isbn/9781260440232-L.jpg"
},
{
    id: 13,
    title: "Data Structures and Algorithms",
    author: "Narasimha Karumanchi",
    price: 599,
    category: "Textbook",
    description: "A practical book for learning data structures and algorithms.",
    image: "https://covers.openlibrary.org/b/isbn/9788193245279-L.jpg"
},
{
    id: 19,
    title: "Veyi Padagalu",
    author: "Viswanatha Satyanarayana",
    price: 499,
    category: "Telugu Literature",
    description: "A landmark Telugu literary novel depicting social and cultural transformation.",
    image: "https://covers.openlibrary.org/b/isbn/9788125039922-L.jpg"
},

{
    id: 20,
    title: "Maidanam",
    author: "Gudipati Venkata Chalam",
    price: 299,
    category: "Telugu Literature",
    description: "A well-known Telugu literary work exploring society, relationships and individual freedom.",
    image: "https://covers.openlibrary.org/b/isbn/9788172860073-L.jpg"
},

{
    id: 21,
    title: "Amrutham Kurisina Ratri",
    author: "Devarakonda Balagangadhara Tilak",
    price: 299,
    category: "Telugu Poetry",
    description: "A celebrated collection of Telugu poetry.",
    image: "https://covers.openlibrary.org/b/isbn/9788125039922-L.jpg"
},

{
    id: 22,
    title: "Kanyasulkam",
    author: "Gurajada Apparao",
    price: 299,
    category: "Telugu Literature",
    description: "A famous Telugu play addressing social customs and reform.",
    image: "https://covers.openlibrary.org/b/isbn/9788125021149-L.jpg"
},

{
    id: 23,
    title: "Barrister Parvateesam",
    author: "Mokkapati Narasimha Sastry",
    price: 349,
    category: "Telugu Novel",
    description: "A humorous classic Telugu novel following the adventures of Parvateesam.",
    image: "https://covers.openlibrary.org/b/isbn/9788185987064-L.jpg"
},

{
    id: 24,
    title: "Chivaraku Migiledi",
    author: "Buchi Babu",
    price: 399,
    category: "Telugu Novel",
    description: "A classic Telugu psychological and literary novel.",
    image: "https://covers.openlibrary.org/b/isbn/9788185987200-L.jpg"
},

{
    id: 25,
    title: "Maha Prasthanam",
    author: "Sri Sri",
    price: 299,
    category: "Telugu Poetry",
    description: "An influential collection of modern Telugu poetry.",
    image: "https://covers.openlibrary.org/b/isbn/9788125017135-L.jpg"
},

{
    id: 26,
    title: "Kaalam Venakki Vellindi",
    author: "Yandamuri Veerendranath",
    price: 349,
    category: "Telugu Novel",
    description: "A Telugu fiction work by one of the popular contemporary Telugu writers.",
    image: "https://covers.openlibrary.org/b/isbn/9788178000541-L.jpg"
},

{
    id: 27,
    title: "Tulasi Dalam",
    author: "Yandamuri Veerendranath",
    price: 399,
    category: "Telugu Novel",
    description: "A popular Telugu thriller novel.",
    image: "https://covers.openlibrary.org/b/isbn/9788178000039-L.jpg"
},

{
    id: 28,
    title: "Duppatlo Minam",
    author: "Yandamuri Veerendranath",
    price: 399,
    category: "Telugu Novel",
    description: "A Telugu fiction title from the popular novelist Yandamuri Veerendranath.",
    image: "https://covers.openlibrary.org/b/isbn/9788178000787-L.jpg"
},

{
    id: 29,
    title: "Jeevana Gita",
    author: "Kaloji Narayana Rao",
    price: 299,
    category: "Telugu Poetry",
    description: "A collection of poetry by renowned Telugu poet Kaloji Narayana Rao.",
    image: "https://covers.openlibrary.org/b/isbn/9788181431233-L.jpg"
},

{
    id: 30,
    title: "Chillara Devullu",
    author: "Dasaradhi Rangacharya",
    price: 399,
    category: "Telugu Literature",
    description: "A Telugu literary work portraying social life during the Nizam period.",
    image: "https://covers.openlibrary.org/b/isbn/9788185820841-L.jpg"
},

{
    id: 31,
    title: "Modati Manishi",
    author: "Chalam",
    price: 299,
    category: "Telugu Literature",
    description: "A Telugu literary work exploring social ideas and human relationships.",
    image: "https://covers.openlibrary.org/b/isbn/9788172860080-L.jpg"
},

{
    id: 32,
    title: "Asamardhuni Jeeva Yatra",
    author: "Tripuraneni Gopichand",
    price: 349,
    category: "Telugu Literature",
    description: "A classic Telugu novel exploring human psychology and society.",
    image: "https://covers.openlibrary.org/b/isbn/9788185987224-L.jpg"
},

{
    id: 33,
    title: "Alpajeevi",
    author: "Rachakonda Viswanatha Sastry",
    price: 349,
    category: "Telugu Literature",
    description: "A significant Telugu literary work.",
    image: "https://covers.openlibrary.org/b/isbn/9788185987156-L.jpg"
},

{
    id: 34,
    title: "Maalapalli",
    author: "Unnava Lakshminarayana",
    price: 399,
    category: "Telugu Literature",
    description: "A landmark Telugu novel with strong social themes.",
    image: "https://covers.openlibrary.org/b/isbn/9788185987019-L.jpg"
},

{
    id: 35,
    title: "Panduranga Mahatyam",
    author: "Tenali Ramakrishna",
    price: 299,
    category: "Telugu Literature",
    description: "A classical Telugu literary work.",
    image: "https://covers.openlibrary.org/b/isbn/9788125015407-L.jpg"
},

{
    id: 36,
    title: "Sri Krishna Devarayalu",
    author: "Various Authors",
    price: 399,
    category: "Telugu History",
    description: "A Telugu historical title exploring the Vijayanagara period.",
    image: "https://covers.openlibrary.org/b/isbn/9788178000404-L.jpg"
},

{
    id: 37,
    title: "Andhra Kavula Charitra",
    author: "Kandukuri Veeresalingam",
    price: 499,
    category: "Telugu History",
    description: "A literary history related to Telugu poets and literature.",
    image: "https://covers.openlibrary.org/b/isbn/9788125021545-L.jpg"
},

{
    id: 38,
    title: "Telugu Sahitya Charitra",
    author: "Various Authors",
    price: 449,
    category: "Telugu Literature",
    description: "An introduction to the history and development of Telugu literature.",
    image: "https://covers.openlibrary.org/b/isbn/9788125035511-L.jpg"
},
{
    id: 39,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 299,
    category: "Novel",
    description: "A philosophical novel about dreams, purpose and following your journey.",
    image: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg"
},

{
    id: 40,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 299,
    category: "Novel",
    description: "A classic American novel about wealth, love and the American Dream.",
    image: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg"
},

{
    id: 41,
    title: "1984",
    author: "George Orwell",
    price: 349,
    category: "Dystopian",
    description: "A dystopian novel about surveillance, government control and freedom.",
    image: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg"
},

{
    id: 42,
    title: "Animal Farm",
    author: "George Orwell",
    price: 249,
    category: "Novel",
    description: "A political allegorical novel about power and revolution.",
    image: "https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg"
},

{
    id: 43,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 299,
    category: "Romance",
    description: "A classic romance exploring relationships, society and personal growth.",
    image: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg"
},

{
    id: 44,
    title: "Jane Eyre",
    author: "Charlotte Bronte",
    price: 349,
    category: "Classic",
    description: "A classic coming-of-age novel about independence, love and resilience.",
    image: "https://covers.openlibrary.org/b/isbn/9780141441146-L.jpg"
},

{
    id: 45,
    title: "Wuthering Heights",
    author: "Emily Bronte",
    price: 349,
    category: "Classic",
    description: "A classic novel of passion, revenge and complicated relationships.",
    image: "https://covers.openlibrary.org/b/isbn/9780141439556-L.jpg"
},

{
    id: 46,
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    price: 399,
    category: "Novel",
    description: "A powerful story about friendship, family, guilt and redemption.",
    image: "https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg"
},

{
    id: 47,
    title: "A Thousand Splendid Suns",
    author: "Khaled Hosseini",
    price: 449,
    category: "Novel",
    description: "A moving story of friendship, family and survival.",
    image: "https://covers.openlibrary.org/b/isbn/9781594489501-L.jpg"
},

{
    id: 48,
    title: "The Book Thief",
    author: "Markus Zusak",
    price: 399,
    category: "Historical Fiction",
    description: "A historical novel set during World War II.",
    image: "https://covers.openlibrary.org/b/isbn/9780375842207-L.jpg"
},

{
    id: 49,
    title: "Harry Potter and the Philosopher's Stone",
    author: "J. K. Rowling",
    price: 499,
    category: "Fantasy",
    description: "The first adventure of Harry Potter at Hogwarts.",
    image: "https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg"
},

{
    id: 50,
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    price: 399,
    category: "Fantasy",
    description: "A fantasy adventure following Bilbo Baggins.",
    image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg"
},

{
    id: 51,
    title: "The Lord of the Rings",
    author: "J. R. R. Tolkien",
    price: 699,
    category: "Fantasy",
    description: "An epic fantasy adventure across Middle-earth.",
    image: "https://covers.openlibrary.org/b/isbn/9780544003415-L.jpg"
},

{
    id: 52,
    title: "The Fault in Our Stars",
    author: "John Green",
    price: 349,
    category: "Romance",
    description: "A contemporary novel about love, life and hope.",
    image: "https://covers.openlibrary.org/b/isbn/9780062024039-L.jpg"
},

{
    id: 53,
    title: "It Ends with Us",
    author: "Colleen Hoover",
    price: 449,
    category: "Romance",
    description: "A contemporary romance exploring relationships and difficult choices.",
    image: "https://covers.openlibrary.org/b/isbn/9781501110368-L.jpg"
},

{
    id: 54,
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 399,
    category: "Fantasy",
    description: "A novel exploring choices, possibilities and different lives.",
    image: "https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg"
},

{
    id: 55,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: 449,
    category: "Thriller",
    description: "A psychological thriller centered on a mysterious crime.",
    image: "https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg"
},

{
    id: 56,
    title: "The Da Vinci Code",
    author: "Dan Brown",
    price: 399,
    category: "Thriller",
    description: "A fast-paced mystery thriller involving art, history and secrets.",
    image: "https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg"
},

{
    id: 57,
    title: "The Hunger Games",
    author: "Suzanne Collins",
    price: 399,
    category: "Dystopian",
    description: "A dystopian adventure about survival and rebellion.",
    image: "https://covers.openlibrary.org/b/isbn/9780439023481-L.jpg"
},

{
    id: 58,
    title: "The Catcher in the Rye",
    author: "J. D. Salinger",
    price: 349,
    category: "Classic",
    description: "A classic coming-of-age novel narrated by Holden Caulfield.",
    image: "https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg"
},
{
    id: 59,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    price: 899,
    category: "Computer Science",
    description: "A comprehensive textbook covering algorithms and data structures.",
    image: "https://covers.openlibrary.org/b/isbn/9780262033848-L.jpg"
},

{
    id: 60,
    title: "Operating System Concepts",
    author: "Abraham Silberschatz",
    price: 799,
    category: "Computer Science",
    description: "A comprehensive textbook covering operating system concepts.",
    image: "https://covers.openlibrary.org/b/isbn/9781118063330-L.jpg"
},

{
    id: 61,
    title: "Computer Networks",
    author: "Andrew S. Tanenbaum",
    price: 749,
    category: "Networking",
    description: "A textbook covering computer networking, protocols and network architecture.",
    image: "https://covers.openlibrary.org/b/isbn/9780132126953-L.jpg"
},

{
    id: 62,
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    price: 799,
    category: "Database",
    description: "A textbook covering database systems, SQL, transactions and database design.",
    image: "https://covers.openlibrary.org/b/isbn/9780078022159-L.jpg"
},

{
    id: 63,
    title: "Computer Organization and Design",
    author: "David A. Patterson",
    price: 849,
    category: "Computer Architecture",
    description: "An introduction to computer organization, architecture and processor design.",
    image: "https://covers.openlibrary.org/b/isbn/9780124077263-L.jpg"
},

{
    id: 64,
    title: "Computer Architecture",
    author: "John L. Hennessy",
    price: 899,
    category: "Computer Architecture",
    description: "A detailed textbook about computer architecture and processor design.",
    image: "https://covers.openlibrary.org/b/isbn/9780123838728-L.jpg"
},

{
    id: 65,
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 699,
    category: "Programming",
    description: "A practical guide to writing readable, maintainable software.",
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
},

{
    id: 66,
    title: "The Pragmatic Programmer",
    author: "David Thomas and Andrew Hunt",
    price: 699,
    category: "Programming",
    description: "Practical techniques and principles for professional software development.",
    image: "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg"
},

{
    id: 67,
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell and Peter Norvig",
    price: 999,
    category: "Artificial Intelligence",
    description: "A comprehensive introduction to artificial intelligence.",
    image: "https://covers.openlibrary.org/b/isbn/9780134610993-L.jpg"
},

{
    id: 68,
    title: "Machine Learning",
    author: "Tom M. Mitchell",
    price: 799,
    category: "Machine Learning",
    description: "A classic introduction to machine learning algorithms and concepts.",
    image: "https://covers.openlibrary.org/b/isbn/9780070428072-L.jpg"
},

{
    id: 69,
    title: "Deep Learning",
    author: "Ian Goodfellow",
    price: 899,
    category: "Artificial Intelligence",
    description: "A comprehensive textbook covering deep learning techniques.",
    image: "https://covers.openlibrary.org/b/isbn/9780262035613-L.jpg"
},

{
    id: 70,
    title: "Python Crash Course",
    author: "Eric Matthes",
    price: 699,
    category: "Programming",
    description: "A beginner-friendly introduction to Python programming.",
    image: "https://covers.openlibrary.org/b/isbn/9781593279288-L.jpg"
},

{
    id: 71,
    title: "Java: The Complete Reference",
    author: "Herbert Schildt",
    price: 749,
    category: "Programming",
    description: "A comprehensive reference for Java programming.",
    image: "https://covers.openlibrary.org/b/isbn/9781260440232-L.jpg"
},

{
    id: 72,
    title: "Learning SQL",
    author: "Alan Beaulieu",
    price: 599,
    category: "Database",
    description: "A practical introduction to SQL and relational databases.",
    image: "https://covers.openlibrary.org/b/isbn/9780596520830-L.jpg"
},

{
    id: 73,
    title: "Head First Java",
    author: "Kathy Sierra and Bert Bates",
    price: 699,
    category: "Programming",
    description: "An accessible and visual introduction to Java programming.",
    image: "https://covers.openlibrary.org/b/isbn/9780596009205-L.jpg"
},

{
    id: 74,
    title: "Data Structures and Algorithms Made Easy",
    author: "Narasimha Karumanchi",
    price: 599,
    category: "Computer Science",
    description: "A practical guide to data structures and algorithms.",
    image: "https://covers.openlibrary.org/b/isbn/9788193245279-L.jpg"
},

{
    id: 75,
    title: "Discrete Mathematics with Applications",
    author: "Susanna S. Epp",
    price: 799,
    category: "Mathematics",
    description: "A comprehensive textbook covering discrete mathematics concepts.",
    image: "https://covers.openlibrary.org/b/isbn/9780495391326-L.jpg"
},

{
    id: 76,
    title: "Engineering Mathematics",
    author: "K. A. Stroud",
    price: 749,
    category: "Mathematics",
    description: "A practical mathematics textbook for engineering students.",
    image: "https://covers.openlibrary.org/b/isbn/9781137618921-L.jpg"
},

{
    id: 77,
    title: "Fundamentals of Physics",
    author: "David Halliday",
    price: 899,
    category: "Physics",
    description: "A comprehensive physics textbook for undergraduate students.",
    image: "https://covers.openlibrary.org/b/isbn/9781118230725-L.jpg"
},

{
    id: 78,
    title: "Campbell Biology",
    author: "Jane B. Reece",
    price: 999,
    category: "Biology",
    description: "A comprehensive introduction to biology and biological sciences.",
    image: "https://covers.openlibrary.org/b/isbn/9780321775658-L.jpg"
}
];

// ---------- Local storage ----------
const getJSON = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const setJSON = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const getCart = () => getJSON("booknest_cart", []);
const setCart = (cart) => setJSON("booknest_cart", cart);

const getWishlist = () => getJSON("booknest_wishlist", []);
const setWishlist = (list) => setJSON("booknest_wishlist", list);

const getUsers = () => getJSON("booknest_users", []);
const setUsers = (users) => setJSON("booknest_users", users);

const getCurrentUser = () => getJSON("booknest_current_user", null);
const getOrder = () => getJSON("booknest_order", null);
const setOrder = (order) => setJSON("booknest_order", order);

function isLoggedIn() {
  return !!getCurrentUser();
}

function money(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function findBook(id) {
  return books.find(book => book.id === Number(id));
}

// ---------- Common UI ----------
function updateHeader() {
  const cartCount = getCart().reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = getWishlist().length;

  const cartEl = document.getElementById("cartCount");
  const wishEl = document.getElementById("wishlistCount");
  if (cartEl) cartEl.textContent = cartCount;
  if (wishEl) wishEl.textContent = wishlistCount;

  const authArea = document.getElementById("authArea");
  if (authArea) {
    const user = getCurrentUser();
    authArea.innerHTML = user
      ? `<span class="user-name">Hi, ${escapeHTML(user.name.split(" ")[0])}</span>
         <a href="#" id="logoutLink">Logout</a>`
      : `<a href="login.html">Sign In</a>`;

    const logout = document.getElementById("logoutLink");
    if (logout) {
      logout.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.removeItem("booknest_current_user");
        showToast("You have been signed out.");
        setTimeout(() => location.href = "index.html", 500);
      });
    }
  }
}

function setupMenu() {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("mainNav");
  if (btn && nav) btn.addEventListener("click", () => nav.classList.toggle("open"));
}

function showToast(message, type = "success") {
  const holder = document.getElementById("toast");
  if (!holder) return;
  const el = document.createElement("div");
  el.className = `toast ${type === "error" ? "error" : ""}`;
  el.textContent = message;
  holder.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  }[char]));
}

// ---------- Books ----------
function renderBooks(container, list) {
  if (!container) return;
  const wishlist = getWishlist();

  container.innerHTML = list.map(book => {
    const saved = wishlist.includes(book.id);
    return `
      <article class="book-card">
        <div class="book-cover">
          <img src="${book.image}" alt="${escapeHTML(book.title)}"
               onerror="this.src='https://placehold.co/500x700/e9f1ed/176b4d?text=Book+Cover'">
        </div>
        <button class="wish-btn ${saved ? "saved" : ""}" onclick="toggleWishlist(${book.id})"
                aria-label="Add ${escapeHTML(book.title)} to wishlist">
          ${saved ? "♥" : "♡"}
        </button>
        <div class="book-info">
          <span class="pill">${escapeHTML(book.category)}</span>
          <h3>${escapeHTML(book.title)}</h3>
          <p class="author">${escapeHTML(book.author)}</p>
          <p class="price">${money(book.price)}</p>
          <div class="book-actions">
            <a class="btn secondary small" href="product.html?id=${book.id}">Details</a>
            <button class="btn primary small" onclick="addToCart(${book.id})">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function setupBookListing() {
  const grid = document.getElementById("bookGrid");
  const search = document.getElementById("searchInput");
  const category = document.getElementById("categoryFilter");
  const sort = document.getElementById("sortFilter");
  const info = document.getElementById("resultInfo");
  const empty = document.getElementById("emptyState");

  function applyFilters() {
    const term = search.value.trim().toLowerCase();
    let result = books.filter(book => {
      const matchesText = book.title.toLowerCase().includes(term) || book.author.toLowerCase().includes(term);
      const matchesCategory = category.value === "All" || book.category === category.value;
      return matchesText && matchesCategory;
    });

    if (sort.value === "low") result.sort((a,b) => a.price - b.price);
    if (sort.value === "high") result.sort((a,b) => b.price - a.price);
    if (sort.value === "name") result.sort((a,b) => a.title.localeCompare(b.title));

    renderBooks(grid, result);
    info.textContent = `${result.length} book${result.length !== 1 ? "s" : ""} found`;
    empty.classList.toggle("hidden", result.length !== 0);
    grid.classList.toggle("hidden", result.length === 0);
  }

  if (search) search.addEventListener("input", applyFilters);
  if (category) category.addEventListener("change", applyFilters);
  if (sort) sort.addEventListener("change", applyFilters);
  applyFilters();
}

function renderProductDetails() {
  const container = document.getElementById("productContainer");
  const id = new URLSearchParams(location.search).get("id");
  const book = findBook(id);

  if (!book) {
    container.innerHTML = `<div class="empty-state"><div>❌</div><h2>Book not found</h2><p>The selected book does not exist.</p><a class="btn primary" href="books.html">Back to Books</a></div>`;
    return;
  }

  const saved = getWishlist().includes(book.id);
  container.innerHTML = `
    <div class="product-detail">
      <div class="product-image">
        <img src="${book.image}" alt="${escapeHTML(book.title)}"
             onerror="this.src='https://placehold.co/500x700/e9f1ed/176b4d?text=Book+Cover'">
      </div>
      <div class="product-info">
        <div class="detail-meta"><span class="pill">${escapeHTML(book.category)}</span></div>
        <h1>${escapeHTML(book.title)}</h1>
        <p class="author">by ${escapeHTML(book.author)}</p>
        <p class="large-price">${money(book.price)}</p>
        <p class="product-description">${escapeHTML(book.description)}</p>
        <p><strong>Quantity</strong></p>
        <div class="qty-control">
          <button id="detailMinus">−</button>
          <span id="detailQty">1</span>
          <button id="detailPlus">+</button>
        </div>
        <div class="detail-actions">
          <button class="btn primary" id="detailAdd">🛒 Add to Cart</button>
          <button class="btn secondary" id="detailWish">${saved ? "♥ Saved" : "♡ Add to Wishlist"}</button>
        </div>
        <p style="margin-top:25px;color:var(--muted)">✓ Browse without logging in<br>✓ Secure checkout for signed-in users<br>✓ Wishlist and cart saved in your browser</p>
      </div>
    </div>
  `;

  let quantity = 1;
  const qtyEl = document.getElementById("detailQty");
  document.getElementById("detailMinus").onclick = () => {
    quantity = Math.max(1, quantity - 1);
    qtyEl.textContent = quantity;
  };
  document.getElementById("detailPlus").onclick = () => {
    quantity++;
    qtyEl.textContent = quantity;
  };
  document.getElementById("detailAdd").onclick = () => addToCart(book.id, quantity);
  document.getElementById("detailWish").onclick = () => {
    toggleWishlist(book.id);
    const nowSaved = getWishlist().includes(book.id);
    document.getElementById("detailWish").textContent = nowSaved ? "♥ Saved" : "♡ Add to Wishlist";
  };
}

// ---------- Cart ----------
function addToCart(bookId, quantity = 1) {
  const book = findBook(bookId);
  if (!book) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === book.id);

  if (existing) existing.quantity += quantity;
  else cart.push({ id: book.id, quantity });

  setCart(cart);
  updateHeader();
  showToast(`${book.title} added to cart.`);
}

function changeCartQuantity(bookId, delta) {
  const cart = getCart();
  const item = cart.find(item => item.id === Number(bookId));
  if (!item) return;
  item.quantity += delta;

  if (item.quantity <= 0) {
    setCart(cart.filter(i => i.id !== Number(bookId)));
    showToast("Book removed from cart.");
  } else {
    setCart(cart);
  }
  updateHeader();
  renderCart();
}

function removeFromCart(bookId) {
  const book = findBook(bookId);
  setCart(getCart().filter(item => item.id !== Number(bookId)));
  updateHeader();
  renderCart();
  if (book) showToast(`${book.title} removed from cart.`);
}

function cartTotal() {
  return getCart().reduce((sum, item) => {
    const book = findBook(item.id);
    return sum + (book ? book.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const container = document.getElementById("cartContainer");
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div>🛒</div><h2>Your cart is empty</h2>
        <p>Start shopping for your favorite books.</p>
        <a class="btn primary" href="books.html">Browse Books</a>
      </div>`;
    return;
  }

  const itemsHTML = cart.map(item => {
    const book = findBook(item.id);
    if (!book) return "";
    return `
      <div class="cart-item">
        <div class="cart-thumb"><img src="${book.image}" alt="${escapeHTML(book.title)}"
          onerror="this.src='https://placehold.co/300x400/e9f1ed/176b4d?text=Book'"></div>
        <div>
          <h3>${escapeHTML(book.title)}</h3>
          <p>${escapeHTML(book.author)}</p>
          <p class="price">${money(book.price)}</p>
        </div>
        <div class="cart-qty">
          <button onclick="changeCartQuantity(${book.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeCartQuantity(${book.id}, 1)">+</button>
        </div>
        <strong class="item-total">${money(book.price * item.quantity)}</strong>
        <button class="btn danger small remove-item" onclick="removeFromCart(${book.id})">Remove</button>
      </div>`;
  }).join("");

  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-list">${itemsHTML}</div>
      <aside class="summary-card">
        <h2>Order Summary</h2>
        <div class="summary-row"><span>Items</span><span>${cart.reduce((s,i)=>s+i.quantity,0)}</span></div>
        <div class="summary-row"><span>Subtotal</span><span>${money(cartTotal())}</span></div>
        <div class="summary-row"><span>Delivery</span><span>Free</span></div>
        <div class="summary-total"><span>Total</span><span>${money(cartTotal())}</span></div>
        <button class="btn primary full" style="margin-top:20px" onclick="goToCheckout()">Proceed to Checkout →</button>
        <a class="btn secondary full" style="margin-top:8px" href="books.html">Continue Shopping</a>
      </aside>
    </div>`;
}

function goToCheckout() {
  if (getCart().length === 0) {
    showToast("Your cart is empty.", "error");
    return;
  }
  if (!isLoggedIn()) {
    sessionStorage.setItem("booknest_return", "checkout.html");
    showToast("Please sign in to continue.");
    setTimeout(() => location.href = "login.html", 600);
    return;
  }
  location.href = "checkout.html";
}

// ---------- Wishlist ----------
function toggleWishlist(bookId) {
  const list = getWishlist();
  const id = Number(bookId);
  const index = list.indexOf(id);

  if (index >= 0) {
    list.splice(index, 1);
    showToast("Removed from wishlist.");
  } else {
    list.push(id);
    showToast("Added to wishlist.");
  }

  setWishlist(list);
  updateHeader();

  const grid = document.getElementById("wishlistGrid");
  if (grid) renderWishlist();

  const bookGrid = document.getElementById("bookGrid");
  if (bookGrid) {
    const search = document.getElementById("searchInput");
    if (search) search.dispatchEvent(new Event("input"));
  }
}

function renderWishlist() {
  const grid = document.getElementById("wishlistGrid");
  const empty = document.getElementById("wishlistEmpty");
  if (!grid || !empty) return;

  const list = getWishlist();
  const savedBooks = list.map(id => findBook(id)).filter(Boolean);

  renderBooks(grid, savedBooks);
  grid.classList.toggle("hidden", savedBooks.length === 0);
  empty.classList.toggle("hidden", savedBooks.length !== 0);
}

// ---------- Authentication ----------
function setupSignup() {
  const form = document.getElementById("signupForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirm").value;
    const error = document.getElementById("signupError");

    error.textContent = "";

    if (password.length < 6) {
      error.textContent = "Password must contain at least 6 characters.";
      return;
    }
    if (password !== confirm) {
      error.textContent = "Passwords do not match.";
      return;
    }

    const users = getUsers();
    if (users.some(user => user.email === email)) {
      error.textContent = "An account with this email already exists.";
      return;
    }

    // Demo-only frontend authentication. Real applications must use a backend.
    users.push({ name, email, password });
    setUsers(users);
    setJSON("booknest_current_user", { name, email });

    showToast("Account created successfully.");
    setTimeout(() => {
      const returnTo = sessionStorage.getItem("booknest_return") || "index.html";
      sessionStorage.removeItem("booknest_return");
      location.href = returnTo;
    }, 600);
  });
}

function setupLogin() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const error = document.getElementById("loginError");

    error.textContent = "";

    const user = getUsers().find(u => u.email === email && u.password === password);
    if (!user) {
      error.textContent = "Invalid email or password.";
      return;
    }

    setJSON("booknest_current_user", { name: user.name, email: user.email });
    showToast("Signed in successfully.");

    setTimeout(() => {
      const returnTo = sessionStorage.getItem("booknest_return") || "index.html";
      sessionStorage.removeItem("booknest_return");
      location.href = returnTo;
    }, 600);
  });
}

// ---------- Checkout ----------
function setupCheckout() {
  if (!isLoggedIn()) {
    sessionStorage.setItem("booknest_return", "checkout.html");
    location.href = "login.html";
    return;
  }

  const container = document.getElementById("checkoutContainer");
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state"><div>🛒</div><h2>Your cart is empty</h2><p>Add a book before checkout.</p><a class="btn primary" href="books.html">Browse Books</a></div>`;
    return;
  }

  const user = getCurrentUser();

  container.innerHTML = `
    <div class="checkout-layout">
      <div class="checkout-card">
        <h2>Delivery Information</h2>
        <form id="checkoutForm" class="checkout-form">
          <div>
            <label>Full Name</label>
            <input id="checkoutName" value="${escapeHTML(user.name)}" required>
          </div>
          <div>
            <label>Email</label>
            <input id="checkoutEmail" type="email" value="${escapeHTML(user.email)}" required>
          </div>
          <div class="full-field">
            <label>Address</label>
            <textarea id="checkoutAddress" placeholder="House number, street, area..." required></textarea>
          </div>
          <div>
            <label>City</label>
            <input id="checkoutCity" required>
          </div>
          <div>
            <label>PIN Code</label>
            <input id="checkoutPin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required>
          </div>
          <div class="full-field">
            <button class="btn primary full" type="submit">Place Order • ${money(cartTotal())}</button>
          </div>
        </form>
      </div>

      <aside class="summary-card">
        <h2>Order Summary</h2>
        <div class="order-list">
          ${cart.map(item => {
            const book = findBook(item.id);
            return `<div class="order-mini"><span>${escapeHTML(book.title)} × ${item.quantity}</span><strong>${money(book.price * item.quantity)}</strong></div>`;
          }).join("")}
        </div>
        <div class="summary-total"><span>Total</span><span>${money(cartTotal())}</span></div>
      </aside>
    </div>`;

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const pin = document.getElementById("checkoutPin").value.trim();

    if (!/^\d{6}$/.test(pin)) {
      showToast("Please enter a valid 6-digit PIN code.", "error");
      return;
    }

    const orderId = "BN" + Date.now().toString().slice(-7);
    setCart([]);
    updateHeader();

    container.innerHTML = `
      <div class="empty-state">
        <div>🎉</div>
        <h2>Order placed successfully!</h2>
        <p>Your demo order <strong>${orderId}</strong> has been created.</p>
        <p>Thank you for shopping with BookNest.</p>
        <a class="btn primary" href="books.html">Continue Shopping</a>
      </div>`;
  });
}

// ---------- Start common features ----------
document.addEventListener("DOMContentLoaded", () => {
  updateHeader();
  setupMenu();
});
/* =========================
   PAYMENT METHOD
========================= */

document.addEventListener("DOMContentLoaded", function () {

    const paymentMethods =
        document.querySelectorAll('input[name="paymentMethod"]');

    const upiDetails =
        document.getElementById("upiDetails");

    const cardDetails =
        document.getElementById("cardDetails");

    paymentMethods.forEach(function (method) {

        method.addEventListener("change", function () {

            if (this.value === "UPI") {

                upiDetails.style.display = "block";
                cardDetails.style.display = "none";

            }

            else if (this.value === "Card") {

                upiDetails.style.display = "none";
                cardDetails.style.display = "block";

            }

            else if (this.value === "COD") {

                upiDetails.style.display = "none";
                cardDetails.style.display = "none";

            }

        });

    });

});
/* =========================
   ORDER TRACKING
========================= */

function displayOrderTracking() {

    const orderContainer =
        document.getElementById("orderContainer");

    if (!orderContainer) {
        return;
    }

    const order =
        JSON.parse(localStorage.getItem("booknestOrder"));

    if (!order) {

        orderContainer.innerHTML = `
            <div class="order-card">
                <h2>No orders found</h2>

                <p>
                    You haven't placed an order yet.
                </p>

                <br>

                <a href="books.html" class="btn primary">
                    Browse Books
                </a>
            </div>
        `;

        return;
    }


    const steps = [
        {
            title: "Order Placed",
            description: "Your order has been successfully placed."
        },
        {
            title: "Order Confirmed",
            description: "Your order has been confirmed by BookNest."
        },
        {
            title: "Shipped",
            description: "Your books have been shipped."
        },
        {
            title: "Out for Delivery",
            description: "Your order is on the way."
        },
        {
            title: "Delivered",
            description: "Your order has been delivered."
        }
    ];


    orderContainer.innerHTML = `

        <div class="order-card">

            <div class="order-info">

                <div>
                    <h3>Order ID</h3>
                    <p>${order.orderId}</p>
                </div>

                <div>
                    <h3>Payment</h3>
                    <p>${order.paymentMethod}</p>
                </div>

                <div>
                    <h3>Total</h3>
                    <p>₹${order.total}</p>
                </div>

            </div>


            <div class="order-status">

                ${steps.map((step, index) => {

                    const completed =
                        index <= order.status;

                    const current =
                        index === order.status;

                    return `

                        <div class="
                            tracking-step
                            ${completed ? "completed" : ""}
                            ${current ? "current" : ""}
                        ">

                            <div class="tracking-icon">

                                ${
                                    completed
                                    ? "✓"
                                    : index + 1
                                }

                            </div>

                            <div class="tracking-content">

                                <h3>
                                    ${step.title}
                                </h3>

                                <p>
                                    ${step.description}
                                </p>

                            </div>

                        </div>

                    `;

                }).join("")}

            </div>

        </div>
    `;
}


document.addEventListener(
    "DOMContentLoaded",
    displayOrderTracking
);
