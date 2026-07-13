/**
 * CoWorkHub – Coworking Space Management Platform
 * Frontend prototype logic using Local Storage for data storage and CRUD operations.
 */

// Global State
let workspaces = [];
let bookings = [];

// Seed Workspaces Data
const DEFAULT_WORKSPACES = [
  {
    id: "ws_1",
    name: "Tech Hub",
    location: "Hyderabad",
    seats: 25,
    price: 499,
    facilities: ["WiFi", "Coffee", "AC", "Parking"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ws_2",
    name: "Bengaluru Central",
    location: "Bengaluru",
    seats: 40,
    price: 699,
    facilities: ["WiFi", "Coffee", "AC", "Parking"],
    image: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ws_3",
    name: "Mumbai Business Park",
    location: "Mumbai",
    seats: 15,
    price: 899,
    facilities: ["WiFi", "AC", "Parking"],
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ws_4",
    name: "Delhi Nomad Studio",
    location: "Delhi",
    seats: 30,
    price: 399,
    facilities: ["WiFi", "Coffee", "AC"],
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ws_5",
    name: "Chennai Elite Desk",
    location: "Chennai",
    seats: 12,
    price: 599,
    facilities: ["WiFi", "Coffee", "AC", "Parking"],
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ws_6",
    name: "Pune Creative Nest",
    location: "Pune",
    seats: 20,
    price: 450,
    facilities: ["WiFi", "Coffee", "AC"],
    image: "https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=600&q=80"
  }
];

// Seed Bookings Data
const DEFAULT_BOOKINGS = [
  {
    id: "BK-4829",
    name: "Aditya Kumar",
    email: "aditya@example.com",
    workspaceId: "ws_1",
    workspaceName: "Tech Hub",
    deskType: "Hot Desk",
    meetingRoom: "No",
    date: "2026-07-15",
    time: "09:30",
    duration: 3,
    status: "Active",
    totalAmount: 1497 // 499 * 3
  },
  {
    id: "BK-7193",
    name: "Sneha Reddy",
    email: "sneha@designco.in",
    workspaceId: "ws_3",
    workspaceName: "Mumbai Business Park",
    deskType: "Private Cabin",
    meetingRoom: "Yes",
    date: "2026-07-18",
    time: "10:00",
    duration: 1,
    status: "Active",
    totalAmount: 1399 // 899 + 500 (meeting room demo charge)
  }
];

// Initialize Platform Data
function initData() {
  // Load or Seed Workspaces
  const storedWorkspaces = localStorage.getItem("cowork_workspaces");
  if (storedWorkspaces) {
    workspaces = JSON.parse(storedWorkspaces);
  } else {
    workspaces = [...DEFAULT_WORKSPACES];
    localStorage.setItem("cowork_workspaces", JSON.stringify(workspaces));
  }

  // Load or Seed Bookings
  const storedBookings = localStorage.getItem("cowork_bookings");
  if (storedBookings) {
    bookings = JSON.parse(storedBookings);
  } else {
    bookings = [...DEFAULT_BOOKINGS];
    localStorage.setItem("cowork_bookings", JSON.stringify(bookings));
  }
}

// Save Workspaces to Local Storage
function saveWorkspaces() {
  localStorage.setItem("cowork_workspaces", JSON.stringify(workspaces));
}

// Save Bookings to Local Storage
function saveBookings() {
  localStorage.setItem("cowork_bookings", JSON.stringify(bookings));
}

// Document Load Listener
document.addEventListener("DOMContentLoaded", () => {
  // Hide loading spinner
  setTimeout(() => {
    const loadingScreen = document.getElementById("loading-screen");
    if (loadingScreen) {
      loadingScreen.style.opacity = "0";
      setTimeout(() => loadingScreen.classList.add("d-none"), 300);
    }
  }, 800);

  // Initialize Data
  initData();

  // Setup Date and Time clock
  updateClock();
  setInterval(updateClock, 1000);

  // Setup Theme Preference
  initTheme();

  // Bind Listeners & Render UI
  renderAll();
  bindEvents();
});

// Real-time Clock in Header
function updateClock() {
  const dateSpan = document.getElementById("header-date");
  const timeSpan = document.getElementById("header-time");
  if (!dateSpan || !timeSpan) return;

  const now = new Date();
  
  // Format Date
  const dateOptions = { day: '2-digit', month: 'short', year: 'numeric' };
  dateSpan.textContent = now.toLocaleDateString('en-US', dateOptions);

  // Format Time
  const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
  timeSpan.textContent = now.toLocaleTimeString('en-US', timeOptions);
}

// Initialize Dark/Light Mode Theme
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem("cowork_theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="theme-icon-dark"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
  } else {
    document.body.classList.remove("dark-mode");
    themeToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="theme-icon-light"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("cowork_theme", isDark ? "dark" : "light");
    
    if (isDark) {
      themeToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="theme-icon-dark"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
      showToast("Dark Mode Enabled", "info");
    } else {
      themeToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="theme-icon-light"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
      showToast("Light Mode Enabled", "info");
    }
  });
}

// Toast Notifications System
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  // Icon based on type
  let icon = "🔔";
  if (type === "success") icon = "✓";
  if (type === "danger") icon = "⚠️";
  if (type === "warning") icon = "⚡";

  toast.innerHTML = `
    <span style="font-size: 1.15rem;">${icon}</span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Trigger Slide In
  setTimeout(() => toast.classList.add("show"), 10);

  // Auto Dismiss after 4s
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// Render All Components
function renderAll() {
  populateLocationFilter();
  renderWorkspaces();
  populateWorkspaceSelects();
  renderMyBookings();
  renderDashboardStats();
  renderWorkspaceCRUD();
  renderBookingHistory();
}

// Populate Location Select Option
function populateLocationFilter() {
  const locSelect = document.getElementById("location-filter");
  if (!locSelect) return;

  // Retrieve unique locations
  const locations = ["All", ...new Set(workspaces.map(ws => ws.location))];
  
  locSelect.innerHTML = locations.map(loc => `<option value="${loc}">${loc}</option>`).join("");
}

// Calculate Seat Availability Live
function getOccupiedSeatsMap() {
  const occupiedMap = {};
  
  // Initialize map
  workspaces.forEach(ws => {
    occupiedMap[ws.id] = 0;
  });

  // Calculate based on Active bookings
  bookings.forEach(bk => {
    if (bk.status === "Active") {
      occupiedMap[bk.workspaceId] = (occupiedMap[bk.workspaceId] || 0) + 1;
    }
  });

  return occupiedMap;
}

// Render Workspaces on Landing Grid
function renderWorkspaces() {
  const wsGrid = document.getElementById("workspace-grid");
  if (!wsGrid) return;

  const searchQuery = document.getElementById("workspace-search").value.toLowerCase();
  const locationFilter = document.getElementById("location-filter").value;

  const occupiedMap = getOccupiedSeatsMap();

  // Filter workspaces
  const filtered = workspaces.filter(ws => {
    const matchesSearch = ws.name.toLowerCase().includes(searchQuery) || ws.location.toLowerCase().includes(searchQuery);
    const matchesLocation = locationFilter === "All" || ws.location === locationFilter;
    return matchesSearch && matchesLocation;
  });

  if (filtered.length === 0) {
    wsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 4rem; text-align: center; background: var(--bg-primary); border-radius: var(--border-radius-lg); border: 1px solid var(--border-color);">
        <p style="color: var(--text-secondary); font-weight: 500;">No workspaces found matching filters.</p>
      </div>
    `;
    return;
  }

  wsGrid.innerHTML = filtered.map(ws => {
    const occupied = occupiedMap[ws.id] || 0;
    const available = Math.max(0, ws.seats - occupied);
    
    // Facilities list markup
    const facTags = ws.facilities.map(fac => `
      <span class="amenity-tag">
        ${fac === "WiFi" ? "📶 Wi-Fi" : fac === "Coffee" ? "☕ Coffee" : fac === "AC" ? "❄️ AC" : "🚗 Parking"}
      </span>
    `).join("");

    return `
      <div class="workspace-card animate-slide-up">
        <div class="workspace-img-container">
          <img src="${ws.image}" alt="${ws.name}" class="workspace-img-placeholder" onerror="this.src='https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'">
          <span class="workspace-badge">${ws.location}</span>
        </div>
        <div class="workspace-info">
          <div class="workspace-meta">
            <span class="workspace-loc">📍 ${ws.location}</span>
            <span class="workspace-price">₹${ws.price}/day</span>
          </div>
          <h3 class="workspace-name">${ws.name}</h3>
          
          <div class="workspace-amenities">
            ${facTags}
          </div>

          <div class="workspace-seats-status">
            <span>Available Seats: <strong style="color: var(--success);">${available}</strong></span>
            <span>Total: ${ws.seats}</span>
          </div>

          <button class="btn btn-primary btn-sm btn-quick-book" data-ws-id="${ws.id}" style="width: 100%;">Book Now</button>
        </div>
      </div>
    `;
  }).join("");
}

// Populate workspace options in Booking form
function populateWorkspaceSelects() {
  const bookingWS = document.getElementById("booking-workspace");
  const editBookingWS = document.getElementById("edit-booking-workspace");

  const optionsHTML = `
    <option value="" disabled selected>Choose a workspace</option>
    ${workspaces.map(ws => `<option value="${ws.id}">${ws.name} (${ws.location}) - ₹${ws.price}/day</option>`).join("")}
  `;

  if (bookingWS) bookingWS.innerHTML = optionsHTML;
  if (editBookingWS) editBookingWS.innerHTML = optionsHTML;
}

// Render User's Active Bookings
function renderMyBookings() {
  const container = document.getElementById("my-bookings-container");
  const noBookingsMsg = document.getElementById("no-bookings-message");
  if (!container || !noBookingsMsg) return;

  if (bookings.length === 0) {
    container.innerHTML = "";
    noBookingsMsg.classList.remove("d-none");
    return;
  }

  noBookingsMsg.classList.add("d-none");

  container.innerHTML = bookings.map(bk => {
    const ws = workspaces.find(w => w.id === bk.workspaceId) || {};
    const statusClass = bk.status === "Active" ? "active" : "cancelled";
    
    return `
      <div class="booking-card animate-slide-up">
        <div>
          <div class="booking-card-header">
            <span class="booking-id-tag">ID: ${bk.id}</span>
            <span class="booking-status ${statusClass}">${bk.status}</span>
          </div>
          <div class="booking-card-body">
            <h4>${bk.workspaceName}</h4>
            <div class="booking-detail-item">
              👤 <span><strong>Guest:</strong> ${bk.name}</span>
            </div>
            <div class="booking-detail-item">
              🏢 <span><strong>Desk Type:</strong> ${bk.deskType}</span>
            </div>
            <div class="booking-detail-item">
              📅 <span><strong>Date:</strong> ${bk.date}</span>
            </div>
            <div class="booking-detail-item">
              ⏰ <span><strong>Time & Duration:</strong> ${bk.time} (${bk.duration} day(s))</span>
            </div>
            <div class="booking-detail-item">
              💸 <span><strong>Total Paid:</strong> ₹${bk.totalAmount}</span>
            </div>
          </div>
        </div>
        
        <div class="booking-card-actions">
          ${bk.status === "Active" ? `
            <button class="btn btn-secondary btn-sm btn-edit-booking" data-bk-id="${bk.id}">Edit</button>
            <button class="btn btn-danger btn-sm btn-cancel-booking" data-bk-id="${bk.id}">Cancel</button>
          ` : `
            <button class="btn btn-danger btn-sm btn-delete-booking" data-bk-id="${bk.id}" style="width: 100%;">Delete Record</button>
          `}
        </div>
      </div>
    `;
  }).join("");
}

// Render Dashboard Statistics & Occupancy Charts
function renderDashboardStats() {
  const totalWS = workspaces.length;
  const totalBK = bookings.length;

  // Calculate live seat allocations
  let totalSeats = 0;
  workspaces.forEach(ws => totalSeats += ws.seats);

  const occupiedMap = getOccupiedSeatsMap();
  let occupiedSeats = 0;
  Object.values(occupiedMap).forEach(val => occupiedSeats += val);

  const availableSeats = Math.max(0, totalSeats - occupiedSeats);

  // Revenue calculation
  let revenue = 0;
  bookings.forEach(bk => {
    if (bk.status === "Active") {
      revenue += bk.totalAmount;
    }
  });

  // Inject statistics counters
  document.getElementById("stat-total-spaces").textContent = totalWS;
  document.getElementById("stat-total-bookings").textContent = totalBK;
  document.getElementById("stat-available-seats").textContent = availableSeats;
  document.getElementById("stat-occupied-seats").textContent = occupiedSeats;
  document.getElementById("stat-revenue").textContent = `₹${revenue.toLocaleString("en-IN")}`;

  // Update Conic Gradient Pie Chart
  const occupancyPercent = totalSeats > 0 ? Math.round((occupiedSeats / totalSeats) * 100) : 0;
  const pieChart = document.getElementById("occupancy-pie-chart");
  const percentLabel = document.getElementById("occupancy-percentage-label");
  
  if (pieChart && percentLabel) {
    percentLabel.textContent = `${occupancyPercent}%`;
    pieChart.style.background = `conic-gradient(var(--primary) 0% ${occupancyPercent}%, var(--bg-tertiary) ${occupancyPercent}% 100%)`;
  }

  // Render Occupancy progress bars per workspace
  const progressContainer = document.getElementById("dashboard-progress-container");
  if (progressContainer) {
    if (workspaces.length === 0) {
      progressContainer.innerHTML = `<p style="font-size: 0.9rem; color: var(--text-secondary);">No workspaces available.</p>`;
      return;
    }

    progressContainer.innerHTML = workspaces.map(ws => {
      const occupied = occupiedMap[ws.id] || 0;
      const pct = Math.round((occupied / ws.seats) * 100);
      return `
        <div class="progress-item">
          <div class="progress-meta">
            <span class="progress-label">${ws.name}</span>
            <span>${occupied}/${ws.seats} Seats (${pct}%)</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join("");
  }
}

// Workspace CRUD Table Render
function renderWorkspaceCRUD() {
  const tbody = document.getElementById("workspace-crud-table-body");
  if (!tbody) return;

  if (workspaces.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center" style="color: var(--text-secondary);">No workspaces registered in system.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = workspaces.map(ws => {
    const facilitiesList = ws.facilities.join(", ");
    return `
      <tr>
        <td>
          <img src="${ws.image}" alt="${ws.name}" style="width: 50px; height: 50px; border-radius: var(--border-radius-sm); object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'">
        </td>
        <td><strong>${ws.name}</strong></td>
        <td>${ws.location}</td>
        <td>${ws.seats}</td>
        <td>₹${ws.price}</td>
        <td><span style="font-size: 0.8rem; background: var(--bg-tertiary); padding: 0.25rem 0.5rem; border-radius: var(--border-radius-sm);">${facilitiesList}</span></td>
        <td>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-secondary btn-sm btn-edit-ws" data-ws-id="${ws.id}" style="padding: 0.25rem 0.5rem;">Edit</button>
            <button class="btn btn-danger btn-sm btn-delete-ws" data-ws-id="${ws.id}" style="padding: 0.25rem 0.5rem;">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

// Booking History Admin View Render
function renderBookingHistory() {
  const tbody = document.getElementById("history-table-body");
  if (!tbody) return;

  const searchQuery = document.getElementById("history-search").value.toLowerCase();
  const statusFilter = document.getElementById("history-filter-status").value;
  const sortOption = document.getElementById("history-sort").value;

  // Filter Bookings
  let filtered = bookings.filter(bk => {
    const matchesSearch = bk.name.toLowerCase().includes(searchQuery) || bk.id.toLowerCase().includes(searchQuery) || bk.workspaceName.toLowerCase().includes(searchQuery);
    const matchesStatus = statusFilter === "All" || bk.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Sort Bookings
  filtered.sort((a, b) => {
    if (sortOption === "date-desc") {
      return new Date(b.date + "T" + b.time) - new Date(a.date + "T" + a.time);
    }
    if (sortOption === "date-asc") {
      return new Date(a.date + "T" + a.time) - new Date(b.date + "T" + b.time);
    }
    if (sortOption === "name-asc") {
      return a.name.localeCompare(b.name);
    }
    if (sortOption === "price-desc") {
      return b.totalAmount - a.totalAmount;
    }
    return 0;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center" style="color: var(--text-secondary);">No booking records matching criteria.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(bk => {
    const statusHTML = bk.status === "Active" 
      ? `<span class="booking-status active">Active</span>`
      : `<span class="booking-status cancelled">Cancelled</span>`;

    return `
      <tr>
        <td><code style="font-weight: 700;">${bk.id}</code></td>
        <td><strong>${bk.name}</strong><br><small style="color: var(--text-secondary);">${bk.email}</small></td>
        <td>${bk.workspaceName}</td>
        <td>${bk.date} @ ${bk.time}</td>
        <td>${bk.duration} Day(s)</td>
        <td>${statusHTML}</td>
        <td>
          ${bk.status === "Active" ? `
            <button class="btn btn-danger btn-sm btn-cancel-booking" data-bk-id="${bk.id}" style="padding: 0.25rem 0.5rem;">Cancel</button>
          ` : `
            <button class="btn btn-secondary btn-sm btn-delete-booking" data-bk-id="${bk.id}" style="padding: 0.25rem 0.5rem; opacity: 0.6;">Delete</button>
          `}
        </td>
      </tr>
    `;
  }).join("");
}

// Generate Random Booking ID
function generateBookingId() {
  return "BK-" + Math.floor(1000 + Math.random() * 9000);
}

// Setup Event Listeners
function bindEvents() {
  // Navigation Links SPA switching highlight
  const navLinks = document.querySelectorAll(".nav-link, footer .footer-links a");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      // Find matching nav element in header
      const targetHref = link.getAttribute("href");
      const targetNav = document.querySelector(`.nav-links a[href="${targetHref}"]`);
      
      document.querySelectorAll(".nav-link").forEach(nl => nl.classList.remove("active"));
      if (targetNav) {
        targetNav.classList.add("active");
      }

      // Close mobile navigation drawer
      const navContainer = document.getElementById("nav-links");
      const hamburger = document.getElementById("hamburger-menu");
      if (navContainer && navContainer.classList.contains("open")) {
        navContainer.classList.remove("open");
        hamburger.querySelectorAll("span").forEach(s => s.removeAttribute("style"));
      }
    });
  });

  // Hamburger menu toggle
  const hamburger = document.getElementById("hamburger-menu");
  const navContainer = document.getElementById("nav-links");
  if (hamburger && navContainer) {
    hamburger.addEventListener("click", () => {
      navContainer.classList.toggle("open");
      const open = navContainer.classList.contains("open");
      const spans = hamburger.querySelectorAll("span");
      if (open) {
        spans[0].style.transform = "rotate(45deg) translate(6px, 6px)";
        spans[1].style.opacity = "0";
        spans[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
      } else {
        spans[0].removeAttribute("style");
        spans[1].removeAttribute("style");
        spans[2].removeAttribute("style");
      }
    });
  }

  // Back to Top Button
  const backToTop = document.getElementById("back-to-top-btn");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Ripple effect on all buttons
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    
    const circle = document.createElement("div");
    const d = Math.max(btn.clientWidth, btn.clientHeight);
    const rect = btn.getBoundingClientRect();
    
    circle.style.width = circle.style.height = d + 'px';
    circle.style.left = e.clientX - rect.left - d/2 + 'px';
    circle.style.top = e.clientY - rect.top - d/2 + 'px';
    circle.classList.add("ripple");
    
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });

  // Workspace live filter & search
  const wsSearch = document.getElementById("workspace-search");
  const locFilter = document.getElementById("location-filter");
  if (wsSearch) wsSearch.addEventListener("input", renderWorkspaces);
  if (locFilter) locFilter.addEventListener("change", renderWorkspaces);

  // Booking history filter & sorting
  const histSearch = document.getElementById("history-search");
  const histStatus = document.getElementById("history-filter-status");
  const histSort = document.getElementById("history-sort");
  if (histSearch) histSearch.addEventListener("input", renderBookingHistory);
  if (histStatus) histStatus.addEventListener("change", renderBookingHistory);
  if (histSort) histSort.addEventListener("change", renderBookingHistory);

  // Quick Book button action on workspace card
  document.getElementById("workspace-grid").addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-quick-book");
    if (!btn) return;

    const wsId = btn.dataset.wsId;
    const wsSelect = document.getElementById("booking-workspace");
    if (wsSelect) {
      wsSelect.value = wsId;
      // Scroll to booking section
      document.getElementById("bookings").scrollIntoView({ behavior: "smooth" });
      
      // Flash the form outline
      const formContainer = document.querySelector(".booking-container");
      formContainer.style.outline = "3px solid var(--primary)";
      setTimeout(() => formContainer.style.outline = "none", 1500);
    }
  });

  // Membership select trigger
  document.querySelectorAll(".btn-select-plan").forEach(btn => {
    btn.addEventListener("click", () => {
      const planName = btn.dataset.plan;
      showToast(`${planName} Membership Selected!`, "success");
      // Scroll to bookings section
      document.getElementById("bookings").scrollIntoView({ behavior: "smooth" });
    });
  });

  // FAQ Accordion listener
  document.querySelectorAll(".faq-question").forEach(q => {
    q.addEventListener("click", () => {
      const faqItem = q.parentElement;
      const isOpen = faqItem.classList.contains("open");
      
      // Close all other questions
      document.querySelectorAll(".faq-item").forEach(item => {
        item.classList.remove("open");
      });

      if (!isOpen) {
        faqItem.classList.add("open");
      }
    });
  });

  // Contact Form Submission
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill all contact fields", "danger");
        return;
      }

      showToast("Thank you for your message! We will get back shortly.", "success");
      contactForm.reset();
    });
  }

  // Booking Form Submission
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("booking-name").value.trim();
      const email = document.getElementById("booking-email").value.trim();
      const wsId = document.getElementById("booking-workspace").value;
      const deskType = document.getElementById("booking-desk-type").value;
      const meetingRoom = document.getElementById("booking-meeting-room").value;
      const date = document.getElementById("booking-date").value;
      const time = document.getElementById("booking-time").value;
      const duration = parseInt(document.getElementById("booking-duration").value);

      // Validation
      if (!name || !email || !wsId || !date || !time || isNaN(duration) || duration < 1) {
        showToast("Please fill out all booking fields correctly.", "danger");
        return;
      }

      const ws = workspaces.find(w => w.id === wsId);
      if (!ws) return;

      // Check seat capacity limits
      const occupiedMap = getOccupiedSeatsMap();
      const currentlyOccupied = occupiedMap[wsId] || 0;
      if (currentlyOccupied >= ws.seats) {
        showToast(`Sorry, ${ws.name} is fully booked on this date.`, "danger");
        return;
      }

      const bookingId = generateBookingId();
      // Price calculation
      let roomCharge = meetingRoom === "Yes" ? 500 * duration : 0;
      const totalAmt = (ws.price * duration) + roomCharge;

      const newBooking = {
        id: bookingId,
        name,
        email,
        workspaceId: wsId,
        workspaceName: ws.name,
        deskType,
        meetingRoom,
        date,
        time,
        duration,
        status: "Active",
        totalAmount: totalAmt
      };

      // Save Booking
      bookings.push(newBooking);
      saveBookings();
      
      // Update UI state
      renderAll();

      showToast(`Desk booked! ID: ${bookingId}`, "success");

      // Show Confirmation Card UI
      const successCard = document.getElementById("booking-success-card");
      const detailsContent = document.getElementById("conf-details-content");

      detailsContent.innerHTML = `
        <div class="conf-row"><span class="conf-label">Booking ID:</span><span class="conf-val">${bookingId}</span></div>
        <div class="conf-row"><span class="conf-label">Workspace:</span><span class="conf-val">${ws.name}</span></div>
        <div class="conf-row"><span class="conf-label">Location:</span><span class="conf-val">${ws.location}</span></div>
        <div class="conf-row"><span class="conf-label">Date & Time:</span><span class="conf-val">${date} at ${time}</span></div>
        <div class="conf-row"><span class="conf-label">Duration:</span><span class="conf-val">${duration} Day(s)</span></div>
        <div class="conf-row"><span class="conf-label">Paid Amount:</span><span class="conf-val" style="color: var(--primary);">₹${totalAmt}</span></div>
      `;

      bookingForm.classList.add("d-none");
      successCard.classList.remove("d-none");
    });
  }

  // Another booking reset
  const btnAnother = document.getElementById("btn-another-booking");
  if (btnAnother) {
    btnAnother.addEventListener("click", () => {
      const successCard = document.getElementById("booking-success-card");
      const bookingForm = document.getElementById("booking-form");
      if (successCard && bookingForm) {
        successCard.classList.add("d-none");
        bookingForm.classList.remove("d-none");
        bookingForm.reset();
      }
    });
  }

  // Edit Booking Modal submission
  const editBookingForm = document.getElementById("edit-booking-form");
  if (editBookingForm) {
    editBookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const bkId = document.getElementById("edit-booking-id").value;
      const name = document.getElementById("edit-booking-name").value.trim();
      const email = document.getElementById("edit-booking-email").value.trim();
      const wsId = document.getElementById("edit-booking-workspace").value;
      const deskType = document.getElementById("edit-booking-desk-type").value;
      const meetingRoom = document.getElementById("edit-booking-meeting-room").value;
      const date = document.getElementById("edit-booking-date").value;
      const time = document.getElementById("edit-booking-time").value;
      const duration = parseInt(document.getElementById("edit-booking-duration").value);

      if (!name || !email || !wsId || !date || !time || isNaN(duration) || duration < 1) {
        showToast("Please fill all edit fields", "danger");
        return;
      }

      const ws = workspaces.find(w => w.id === wsId);
      if (!ws) return;

      const idx = bookings.findIndex(b => b.id === bkId);
      if (idx !== -1) {
        // Calculate new cost
        let roomCharge = meetingRoom === "Yes" ? 500 * duration : 0;
        const totalAmt = (ws.price * duration) + roomCharge;

        bookings[idx] = {
          ...bookings[idx],
          name,
          email,
          workspaceId: wsId,
          workspaceName: ws.name,
          deskType,
          meetingRoom,
          date,
          time,
          duration,
          totalAmount: totalAmt
        };

        saveBookings();
        renderAll();
        closeModal("edit-booking-modal");
        showToast("Booking reservation updated", "success");
      }
    });
  }

  // Edit/Cancel/Delete actions inside tables/lists
  // My Bookings Action Listeners
  document.getElementById("my-bookings-container").addEventListener("click", handleBookingAction);
  // Admin Table Booking Action Listeners
  document.getElementById("history-table-body").addEventListener("click", handleBookingAction);

  function handleBookingAction(e) {
    const editBtn = e.target.closest(".btn-edit-booking");
    const cancelBtn = e.target.closest(".btn-cancel-booking");
    const deleteBtn = e.target.closest(".btn-delete-booking");

    if (editBtn) {
      const bkId = editBtn.dataset.bkId;
      openEditBookingModal(bkId);
    }

    if (cancelBtn) {
      const bkId = cancelBtn.dataset.bkId;
      if (confirm(`Are you sure you want to cancel booking reservation ${bkId}?`)) {
        const idx = bookings.findIndex(b => b.id === bkId);
        if (idx !== -1) {
          bookings[idx].status = "Cancelled";
          saveBookings();
          renderAll();
          showToast("Booking Cancelled", "warning");
        }
      }
    }

    if (deleteBtn) {
      const bkId = deleteBtn.dataset.bkId;
      if (confirm(`Are you sure you want to permanently delete booking record ${bkId}?`)) {
        bookings = bookings.filter(b => b.id !== bkId);
        saveBookings();
        renderAll();
        showToast("Booking record deleted", "danger");
      }
    }
  }

  // Workspace CRUD Modal Listeners
  const addWSModalBtn = document.getElementById("btn-add-workspace-modal");
  const wsModalCloseBtn = document.getElementById("workspace-modal-close");
  const editBookingCloseBtn = document.getElementById("edit-booking-modal-close");

  if (addWSModalBtn) {
    addWSModalBtn.addEventListener("click", () => {
      document.getElementById("workspace-modal-form").reset();
      document.getElementById("crud-workspace-id").value = "";
      document.getElementById("workspace-modal-title").textContent = "Add Workspace";
      openModal("workspace-modal");
    });
  }

  if (wsModalCloseBtn) wsModalCloseBtn.addEventListener("click", () => closeModal("workspace-modal"));
  if (editBookingCloseBtn) editBookingCloseBtn.addEventListener("click", () => closeModal("edit-booking-modal"));

  // Workspace Modal form save action
  const wsForm = document.getElementById("workspace-modal-form");
  if (wsForm) {
    wsForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const wsId = document.getElementById("crud-workspace-id").value;
      const name = document.getElementById("crud-name").value.trim();
      const location = document.getElementById("crud-location").value.trim();
      const seats = parseInt(document.getElementById("crud-seats").value);
      const price = parseInt(document.getElementById("crud-price").value);

      // Checkbox facilities
      const facilities = [];
      if (document.getElementById("fac-wifi").checked) facilities.push("WiFi");
      if (document.getElementById("fac-parking").checked) facilities.push("Parking");
      if (document.getElementById("fac-coffee").checked) facilities.push("Coffee");
      if (document.getElementById("fac-ac").checked) facilities.push("AC");

      if (!name || !location || isNaN(seats) || isNaN(price) || seats < 1 || price < 0) {
        showToast("Please fill out all workspace fields correctly", "danger");
        return;
      }

      if (wsId) {
        // Edit mode
        const idx = workspaces.findIndex(w => w.id === wsId);
        if (idx !== -1) {
          workspaces[idx] = {
            ...workspaces[idx],
            name,
            location,
            seats,
            price,
            facilities
          };
          showToast(`Workspace "${name}" updated`, "success");
        }
      } else {
        // Add mode
        const newId = "ws_" + Date.now();
        // Custom randomly assigned coworking room image from a preset list
        const images = [
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80"
        ];
        const randomImg = images[Math.floor(Math.random() * images.length)];

        const newWS = {
          id: newId,
          name,
          location,
          seats,
          price,
          facilities,
          image: randomImg
        };
        workspaces.push(newWS);
        showToast(`Workspace "${name}" added`, "success");
      }

      saveWorkspaces();
      renderAll();
      closeModal("workspace-modal");
    });
  }

  // Workspace CRUD list operations edit/delete
  const crudTable = document.getElementById("workspace-crud-table-body");
  if (crudTable) {
    crudTable.addEventListener("click", (e) => {
      const editBtn = e.target.closest(".btn-edit-ws");
      const deleteBtn = e.target.closest(".btn-delete-ws");

      if (editBtn) {
        const wsId = editBtn.dataset.wsId;
        const ws = workspaces.find(w => w.id === wsId);
        if (ws) {
          document.getElementById("crud-workspace-id").value = ws.id;
          document.getElementById("crud-name").value = ws.name;
          document.getElementById("crud-location").value = ws.location;
          document.getElementById("crud-seats").value = ws.seats;
          document.getElementById("crud-price").value = ws.price;

          // Check boxes
          document.getElementById("fac-wifi").checked = ws.facilities.includes("WiFi");
          document.getElementById("fac-parking").checked = ws.facilities.includes("Parking");
          document.getElementById("fac-coffee").checked = ws.facilities.includes("Coffee");
          document.getElementById("fac-ac").checked = ws.facilities.includes("AC");

          document.getElementById("workspace-modal-title").textContent = "Edit Workspace";
          openModal("workspace-modal");
        }
      }

      if (deleteBtn) {
        const wsId = deleteBtn.dataset.wsId;
        const ws = workspaces.find(w => w.id === wsId);
        if (ws) {
          if (confirm(`Are you sure you want to delete workspace "${ws.name}"? This will cancel bookings linked to it.`)) {
            // Delete workspace
            workspaces = workspaces.filter(w => w.id !== wsId);
            saveWorkspaces();
            
            // Cancel associated bookings
            bookings.forEach(b => {
              if (b.workspaceId === wsId) {
                b.status = "Cancelled";
              }
            });
            saveBookings();

            renderAll();
            showToast(`Workspace "${ws.name}" deleted`, "danger");
          }
        }
      }
    });
  }

  // Close modals clicking on overlay
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });
}

// Modal open helper
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden"; // Prevent body scrolling
  }
}

// Modal close helper
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = ""; // Re-enable body scrolling
  }
}

// Open Edit Booking Modal and prefill details
function openEditBookingModal(bkId) {
  const bk = bookings.find(b => b.id === bkId);
  if (!bk) return;

  document.getElementById("edit-booking-id").value = bk.id;
  document.getElementById("edit-booking-name").value = bk.name;
  document.getElementById("edit-booking-email").value = bk.email;
  document.getElementById("edit-booking-workspace").value = bk.workspaceId;
  document.getElementById("edit-booking-desk-type").value = bk.deskType;
  document.getElementById("edit-booking-meeting-room").value = bk.meetingRoom;
  document.getElementById("edit-booking-date").value = bk.date;
  document.getElementById("edit-booking-time").value = bk.time;
  document.getElementById("edit-booking-duration").value = bk.duration;

  openModal("edit-booking-modal");
}
