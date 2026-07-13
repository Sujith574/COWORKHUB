# CoWorkHub – Coworking Space Management Platform Prototype

CoWorkHub is a beginner-friendly, responsive, modern single-page application (SPA) prototype designed to simulate a real-world coworking space management system. Built entirely with frontend web technologies, it runs natively in any modern web browser without needing any installation, terminal setup, or database backend.

All states (workspace configurations, active reservations, dark/light theme options) are saved, loaded, and updated in real-time using the browser's **Web Storage API (Local Storage)**.

---

## 🚀 Key Features

1. **Modern Hero & Landing Layout**: Styled with a professional startup theme, vibrant gradient tones, responsive navigation, custom vector SVG desk illustrations, and micro-interactions.
2. **Search & Location Filters**: Live searching of workspaces via text input and dynamic drop-down filters mapped to active location entries.
3. **Desk & Space Reservation System**: Integrated booking form with custom inputs (dates, guest names, cabin styles, check-in schedules, duration, meeting room add-on costs).
4. **My Bookings Panel**: Real-time listing showing active and canceled bookings. Includes complete flexibility to update reservation details or cancel/delete entries.
5. **Owner Dashboard Controls**: 
   - Summary statistics cards showing total rooms, bookings count, live available/occupied seats, and estimated revenue.
   - Dynamic **conic-gradient circular chart** representing percentage occupancy using pure CSS variables.
   - Live workspace occupancy progress bars.
6. **Workspace CRUD Console**: Add new coworking office hubs, edit names/pricing/seats, select checkboxes for facilities (Wi-Fi, AC, Parking, Coffee), and delete rooms.
7. **Searchable Booking History**: Master admin records table showing details, sorting actions (newest first, oldest first, guest name, revenue), and status filters.
8. **Testimonials & FAQ Accordions**: Interactive toggle layouts containing 5 common questions.
9. **Dark Mode Toggle**: Sleek dark slate styling that adjusts variables dynamically.
10. **Toast Notifications**: Interactive alert feedback for updates, errors, and actions.
11. **Header Clock**: Real-time clock indicating the current date and time.

---

## 🛠️ Tech Stack & Architecture

- **Structure**: HTML5 (Semantic Structure)
- **Presentation**: CSS3 (Vanilla Custom Layouts, Conic-Gradients, Custom Keyframes)
- **Behavior**: Vanilla JavaScript (ES6+, DOM Manipulation, Local Storage persistence)
- **Icons**: Custom embedded SVGs
- **Theme**: Blue & Purple gradients with Light/Dark Mode compatibility

---

## 💻 Quick Start & Running Locally

Since this project has **no dependencies**, frameworks, or compilers, you can run it instantly:

1. **Download/Clone** this repository directory to your local drive.
2. Double-click the [index.html](file:///c:/Users/sujit/COWORKHUB/index.html) file or open it inside any modern web browser (Google Chrome, Firefox, Microsoft Edge, Safari).
3. The platform will automatically seed 6 default workspaces and sample booking reservations into your Local Storage upon the first launch.
