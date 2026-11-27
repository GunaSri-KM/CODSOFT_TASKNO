// ========================================
// INKSPIRE - MODERN BLOG WEBSITE
// ========================================

// Blog articles
const posts = [
  {
    id: 1,
    title: "The Future of Artificial Intelligence",
    category: "Technology",
    date: "November 20, 2026",
    author: "Alex Morgan",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
    excerpt:
      "Discover how artificial intelligence is transforming the way we live, work and interact with technology.",
    tags: ["AI", "Innovation", "Technology"],
    content: [
      "Artificial Intelligence has become one of the most influential technologies of our generation. From everyday applications to advanced research, AI is changing how people interact with the digital world.",
      "One of the most interesting developments is the ability of intelligent systems to analyze information, recognize patterns and assist people in solving complex problems.",
      "As technology continues to evolve, responsible development and thoughtful use of AI will become increasingly important. The future is not simply about smarter machines, but about how people use technology to create meaningful solutions.",
    ],
  },
  {
    id: 2,
    title: "Finding Beauty in Everyday Moments",
    category: "Lifestyle",
    date: "November 18, 2026",
    author: "Emma Wilson",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
    excerpt:
      "A gentle reminder that happiness can often be found in the simplest moments of everyday life.",
    tags: ["Mindfulness", "Life", "Inspiration"],
    content: [
      "Life often moves so quickly that we forget to appreciate the little things around us. A quiet morning, a favourite song or a meaningful conversation can make an ordinary day special.",
      "Finding beauty in everyday moments begins with paying attention. Instead of constantly waiting for something extraordinary, we can learn to appreciate what is already present.",
      "Small moments may seem insignificant, but together they create the experiences and memories that make life meaningful.",
    ],
  },
  {
    id: 3,
    title: "A Journey Beyond the Mountains",
    category: "Travel",
    date: "November 15, 2026",
    author: "Daniel Scott",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    excerpt:
      "Explore the peaceful beauty of mountain landscapes and the unforgettable experiences travel brings.",
    tags: ["Adventure", "Nature", "Travel"],
    content: [
      "Travelling to the mountains offers a refreshing break from busy routines. The open landscapes, fresh air and peaceful surroundings create an experience unlike any other.",
      "Every journey introduces new places, people and perspectives. Sometimes the most memorable part of travelling is not reaching a destination, but everything discovered along the way.",
      "Whether it is a short weekend trip or a longer adventure, exploring nature can help us reconnect with the world around us.",
    ],
  },
  {
    id: 4,
    title: "Why Creativity Matters More Than Ever",
    category: "Creativity",
    date: "November 12, 2026",
    author: "Sophia Lee",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900",
    excerpt:
      "Learn why creative thinking is an essential skill in a world that is constantly changing.",
    tags: ["Creativity", "Ideas", "Learning"],
    content: [
      "Creativity is not limited to artists, writers or designers. It is the ability to explore possibilities, ask questions and approach challenges from different perspectives.",
      "In a rapidly changing world, creative thinking helps people adapt and discover new solutions. It encourages experimentation instead of relying only on familiar methods.",
      "The best way to develop creativity is to stay curious, explore different interests and give yourself the freedom to try new ideas.",
    ],
  },
  {
    id: 5,
    title: "Building Better Digital Habits",
    category: "Lifestyle",
    date: "November 10, 2026",
    author: "Olivia Brown",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    excerpt:
      "Simple ways to create a healthier and more intentional relationship with digital technology.",
    tags: ["Digital Life", "Productivity", "Habits"],
    content: [
      "Digital technology makes communication, learning and entertainment easier. However, using digital tools without intention can sometimes make everyday routines feel overwhelming.",
      "Creating better digital habits starts with understanding how technology fits into daily life. Setting aside focused time for important activities can help improve attention and organization.",
      "Technology should support our goals. Developing thoughtful habits allows us to enjoy its benefits while maintaining a balanced routine.",
    ],
  },
  {
    id: 6,
    title: "The Power of Learning Something New",
    category: "Creativity",
    date: "November 8, 2026",
    author: "James Carter",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    excerpt:
      "Discover how curiosity and continuous learning can open new opportunities.",
    tags: ["Learning", "Growth", "Knowledge"],
    content: [
      "Learning does not end when formal education finishes. Every new skill, experience and conversation can introduce us to a different way of thinking.",
      "Starting something new can feel challenging, but consistent practice makes progress possible. Small learning goals can gradually build confidence and knowledge.",
      "Curiosity encourages us to keep exploring. The more we learn, the more opportunities we discover.",
    ],
  },
  {
    id: 7,
    title: "Exploring the World Through Photography",
    category: "Creativity",
    date: "November 5, 2026",
    author: "Mia Anderson",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    excerpt:
      "See how photography can help capture emotions, memories and perspectives.",
    tags: ["Photography", "Art", "Visual"],
    content: [
      "Photography allows people to preserve moments and communicate ideas through images. A single photograph can tell a story without needing many words.",
      "Learning photography begins with observing light, composition and the details that make a scene interesting.",
      "More than technical equipment, photography is about developing a personal perspective and noticing the world in new ways.",
    ],
  },
  {
    id: 8,
    title: "Technology and the Connected World",
    category: "Technology",
    date: "November 2, 2026",
    author: "Noah Taylor",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
    excerpt:
      "Understand how digital connectivity is shaping communication and modern communities.",
    tags: ["Internet", "Digital", "Future"],
    content: [
      "Digital connectivity has changed how people communicate, collaborate and exchange information. Distance is no longer the same barrier it once was.",
      "Online platforms allow communities to share knowledge, build relationships and work together on projects from different parts of the world.",
      "As connectivity continues to expand, digital awareness and responsible communication will remain important.",
    ],
  },
  {
    id: 9,
    title: "Discovering the Joy of Slow Travel",
    category: "Travel",
    date: "October 29, 2026",
    author: "Ethan White",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    excerpt:
      "Experience destinations at your own pace and enjoy meaningful travel experiences.",
    tags: ["Travel", "Culture", "Nature"],
    content: [
      "Slow travel is about spending more time understanding a destination rather than rushing between attractions.",
      "It creates opportunities to experience local culture, discover small neighbourhoods and connect with the places we visit.",
      "A meaningful journey does not need a packed schedule. Sometimes the best experiences happen when we take our time.",
    ],
  },
];

// ========================================
// ELEMENTS
// ========================================

const featuredPost = document.getElementById("featuredPost");
const blogGrid = document.getElementById("blogGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const noResults = document.getElementById("noResults");
const activeFilter = document.getElementById("activeFilter");

const articleDetail = document.getElementById("articleDetail");
const detailContent = document.getElementById("detailContent");
const backToArticles = document.getElementById("backToArticles");
const relatedPosts = document.getElementById("relatedPosts");

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const commentForm = document.getElementById("commentForm");
const commentsList = document.getElementById("commentsList");

// ========================================
// APP STATE
// ========================================

let selectedCategory = "All";
let visiblePosts = 6;
let currentPostId = null;

const POSTS_PER_PAGE = 6;

// ========================================
// FEATURED ARTICLE
// ========================================

function renderFeatured() {
  const post = posts[0];

  featuredPost.innerHTML = `
        <img
            src="${post.image}"
            alt="${post.title}"
            class="featured-image"
        >

        <div class="featured-content">
            <span class="post-category">${post.category}</span>

            <h3>${post.title}</h3>

            <p>${post.excerpt}</p>

            <span class="post-meta">
                ${post.author} · ${post.date} · ${post.readTime}
            </span>

            <button class="read-link" data-open="${post.id}">
                Read Full Story ↗
            </button>
        </div>
    `;
}

// ========================================
// BLOG CARD
// ========================================

function createBlogCard(post) {
  const card = document.createElement("article");
  card.className = "blog-card";

  const image = document.createElement("img");
  image.src = post.image;
  image.alt = post.title;
  image.className = "card-image";
  image.loading = "lazy";

  const content = document.createElement("div");
  content.className = "card-content";

  const category = document.createElement("span");
  category.className = "post-category";
  category.textContent = post.category;

  const heading = document.createElement("h3");
  heading.textContent = post.title;

  const excerpt = document.createElement("p");
  excerpt.textContent = post.excerpt;

  const tags = document.createElement("div");
  tags.className = "card-tags";

  post.tags.forEach((tag) => {
    const tagElement = document.createElement("span");
    tagElement.className = "tag";
    tagElement.textContent = "#" + tag;
    tags.appendChild(tagElement);
  });

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";

  const date = document.createElement("span");
  date.textContent = post.date;

  const readButton = document.createElement("button");
  readButton.textContent = "Read More ↗";
  readButton.dataset.open = post.id;

  bottom.append(date, readButton);

  content.append(category, heading, excerpt, tags, bottom);
  card.append(image, content);

  return card;
}

// ========================================
// SEARCH AND CATEGORY FILTER
// ========================================

function getFilteredPosts() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  return posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;

    const searchableText = [
      post.title,
      post.category,
      post.excerpt,
      post.author,
      ...post.tags,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });
}

// ========================================
// DISPLAY BLOG POSTS
// ========================================

function renderPosts() {
  const filteredPosts = getFilteredPosts();

  blogGrid.innerHTML = "";

  const postsToShow = filteredPosts.slice(0, visiblePosts);

  postsToShow.forEach((post) => {
    blogGrid.appendChild(createBlogCard(post));
  });

  noResults.classList.toggle("hidden", filteredPosts.length !== 0);

  loadMoreBtn.classList.toggle("hidden", filteredPosts.length <= visiblePosts);

  activeFilter.textContent = `Showing ${postsToShow.length} of ${filteredPosts.length} stories`;
}

// ========================================
// CATEGORY BUTTONS
// ========================================

categoryList.addEventListener("click", function (event) {
  const button = event.target.closest(".category-btn");

  if (!button) return;

  selectedCategory = button.dataset.category;
  visiblePosts = POSTS_PER_PAGE;

  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  renderPosts();
});

// ========================================
// SEARCH
// ========================================

searchInput.addEventListener("input", function () {
  visiblePosts = POSTS_PER_PAGE;
  renderPosts();
});

clearSearch.addEventListener("click", function () {
  searchInput.value = "";
  visiblePosts = POSTS_PER_PAGE;
  renderPosts();
});

// ========================================
// LOAD MORE
// ========================================

loadMoreBtn.addEventListener("click", function () {
  visiblePosts += POSTS_PER_PAGE;
  renderPosts();
});

// ========================================
// ARTICLE DETAIL PAGE
// ========================================

function openArticle(id) {
  const post = posts.find((item) => item.id === Number(id));

  if (!post) return;

  currentPostId = post.id;

  // Hide homepage sections
  document
    .querySelectorAll(
      ".hero, .featured-section, .categories-section, .articles-section, .newsletter",
    )
    .forEach((section) => {
      section.classList.add("hidden");
    });

  articleDetail.classList.remove("hidden");

  detailContent.innerHTML = `
        <span class="post-category">${post.category}</span>

        <h1 class="detail-title">${post.title}</h1>

        <p class="post-meta">
            By ${post.author} · ${post.date} · ${post.readTime}
        </p>

        <img
            src="${post.image}"
            alt="${post.title}"
            class="detail-image"
        >

        <div class="card-tags">
            ${post.tags.map((tag) => `<span class="tag">#${tag}</span>`).join("")}
        </div>

        <div class="detail-body">
            ${post.content.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </div>
    `;

  renderComments();
  renderRelatedPosts(post);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Open article buttons
document.addEventListener("click", function (event) {
  const button = event.target.closest("[data-open]");

  if (!button) return;

  openArticle(button.dataset.open);
});

// ========================================
// BACK TO HOMEPAGE
// ========================================

backToArticles.addEventListener("click", function () {
  articleDetail.classList.add("hidden");

  document
    .querySelectorAll(
      ".hero, .featured-section, .categories-section, .articles-section, .newsletter",
    )
    .forEach((section) => {
      section.classList.remove("hidden");
    });

  currentPostId = null;

  window.scrollTo({
    top: document.getElementById("articles").offsetTop - 80,
    behavior: "smooth",
  });
});

// ========================================
// RELATED ARTICLES
// ========================================

function renderRelatedPosts(currentPost) {
  relatedPosts.innerHTML = "";

  const related = posts
    .filter(
      (post) =>
        post.id !== currentPost.id && post.category === currentPost.category,
    )
    .slice(0, 3);

  if (related.length === 0) {
    const suggestions = posts
      .filter((post) => post.id !== currentPost.id)
      .slice(0, 3);

    suggestions.forEach((post) => {
      relatedPosts.appendChild(createBlogCard(post));
    });

    return;
  }

  related.forEach((post) => {
    relatedPosts.appendChild(createBlogCard(post));
  });
}

// ========================================
// COMMENTS WITH LOCAL STORAGE
// ========================================

function getComments() {
  try {
    return JSON.parse(localStorage.getItem("inkspire_comments")) || {};
  } catch {
    return {};
  }
}

function renderComments() {
  const allComments = getComments();
  const comments = allComments[currentPostId] || [];

  commentsList.innerHTML = "";

  if (comments.length === 0) {
    commentsList.textContent = "Be the first to share your thoughts!";
    return;
  }

  comments.forEach((comment) => {
    const item = document.createElement("div");
    item.className = "comment-item";

    const name = document.createElement("strong");
    name.textContent = comment.name;

    const message = document.createElement("p");
    message.textContent = comment.text;

    item.append(name, message);
    commentsList.appendChild(item);
  });
}

commentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (currentPostId === null) return;

  const name = document.getElementById("commentName").value.trim();
  const message = document.getElementById("commentText").value.trim();

  if (!name || !message) return;

  const allComments = getComments();

  if (!allComments[currentPostId]) {
    allComments[currentPostId] = [];
  }

  allComments[currentPostId].push({
    name: name,
    text: message,
  });

  localStorage.setItem("inkspire_comments", JSON.stringify(allComments));

  commentForm.reset();
  renderComments();
});

// ========================================
// DARK MODE
// ========================================

function applyTheme(theme) {
  document.body.classList.toggle("dark-mode", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
}

let savedTheme = localStorage.getItem("inkspire_theme") || "light";

applyTheme(savedTheme);

themeToggle.addEventListener("click", function () {
  savedTheme = savedTheme === "light" ? "dark" : "light";

  localStorage.setItem("inkspire_theme", savedTheme);

  applyTheme(savedTheme);
});

// ========================================
// MOBILE NAVIGATION
// ========================================

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");
  });
});

// ========================================
// SOCIAL SHARING
// ========================================

function getCurrentArticle() {
  return posts.find((post) => post.id === currentPostId);
}

document
  .getElementById("shareBtn")
  .addEventListener("click", async function () {
    const post = getCurrentArticle();

    if (!post) return;

    const shareData = {
      title: post.title,
      text: post.excerpt,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(
          post.title + " - " + window.location.href,
        );

        alert("Article link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share this article.");
      }
    }
  });

document
  .getElementById("copyLinkBtn")
  .addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Article link copied successfully!");
    } catch {
      alert("Please copy the page address from your browser.");
    }
  });

// ========================================
// NEWSLETTER DEMO
// ========================================

document
  .getElementById("newsletterForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value.trim();

    if (!email) return;

    alert("Thank you for subscribing to Inkspire!");

    this.reset();
  });

// ========================================
// INITIALIZE WEBSITE
// ========================================

renderFeatured();
renderPosts();

console.log("Inkspire Blog Website Loaded Successfully!");
