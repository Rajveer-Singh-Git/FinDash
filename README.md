# FinDash - Modern Finance Dashboard 

A professional, fully responsive, and beautifully designed Finance Dashboard application. Built using **React 18, Vite, Redux Toolkit, and Tailwind CSS**, this project features a modern **Glassmorphism** UI, role-based access control, dark mode, and interactive financial data visualizations.

---

##  Features

- **Glassmorphism UI:** Elegant, frosted-glass aesthetics with a subtle, ambient gradient background that seamlessly transitions between Light and Dark modes.

- **Role-Based Access Control (RBAC):** 
  - `Admin`: Full access to Add, Edit, and Delete transactions.
  - `Viewer`: Read-only access with hidden action buttons and a "View Only" badge.
- **Interactive Visualizations:** Integrated **Recharts** for rendering animated Area, Bar, and Semi-circle Donut charts to visualize spending and income trends.
- **Smart Data Table:** Fully functional transactions table featuring pagination, global search, category/type filtering, and date sorting.
- **Indian Locale Formatting:** Financial data is formatted using the Indian Rupee (₹) and the `en-IN` numbering system (e.g., ₹3,75,928.00).
- **Persistent State:** User preferences (Theme) and mock transactions are persisted using the browser's `localStorage`.
- **CSV Export:** Users can export their filtered transaction data into a `.csv` file with a single click.

---

##  Tech Stack

- **Framework:** React 18 (Bootstrapped with Vite)
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Routing:** React Router v6 (`react-router-dom`)
- **Styling:** Tailwind CSS (with custom Glassmorphism utilities)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Date Formatting:** `date-fns`

---

##  Setup Instructions

Follow these steps to run the project locally on your machine.

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v16 or higher) installed on your system.

### 2. Clone and Install
If you haven't already initialized the project, you can set it up using the following commands:

```bash
# Initialize a new Vite project (if starting from scratch)
npm create vite@latest finance-dashboard -- --template react
cd finance-dashboard

# Install all required dependencies
npm install @reduxjs/toolkit react-redux react-router-dom recharts lucide-react date-fns

# Install Tailwind CSS and its peer dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind configuration
npx tailwindcss init -p
```
### 3. Run the Development Server
```bash
npm run dev
```

## Code Structure
#### The application follows a modular, feature-based directory structure for high maintainability.
``` txt
finance-dashboard/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   └── Layout.jsx      # Top navigation, background mesh, and routing outlet
│   │
│   ├── pages/              # Primary application views
│   │   ├── Dashboard.jsx   # Hero banner, summary cards, and main charts
│   │   ├── Transactions.jsx# Data table, filters, pagination, and forms
│   │   └── Insights.jsx    # Analytics, dynamic math calculations, top expenses
│   │
│   ├── slices/             # Slices for theme, role, filters, and transactions
│   │    ├── filtersSlice.js 
│   │    ├── index.js       
│   │    ├── roleSlice.js
│   │    ├── themeSlice.js
│   │    └── transactionsSlice.js
│   │
│   ├── store/              # Redux Toolkit configuration
│   │   └── index.js        # Redux store
│   │
│   ├── utils/              # Helper functions
│   │   └── mockData.js     # Generates deterministic starting data
│   │
│   ├── index.css           # Tailwind imports and Glassmorphism custom classes
│   └── main.jsx            # React root, Redux Provider, and Router configuration
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js      # Tailwind theme extensions and dark mode config
└── vite.config.js          # Vite bundler configuration
```

## Overview of Approach

### 1. Architectural Pattern
#### The application uses a Single Page Application (SPA) architecture routed via react-router-dom. The Layout component acts as the persistent shell (containing the Navigation and Ambient Background), while the <Outlet /> dynamically renders the active page (Dashboard, Transactions, or Insights).

### 2. State Management Strategy
#### Redux Toolkit (RTK) was chosen for its predictability and boilerplate reduction. The state is divided into four slices:
- `themeSlice`: Toggles between light and dark mode, syncing the class on the HTML root and persisting to localStorage.
- `roleSlice`: Manages the mocked authentication state (admin vs viewer).
- `transactionsSlice`: Handles CRUD operations (Create, Read, Update, Delete). It initializes by checking localStorage first, falling back to a mock data generator if empty.
- `filtersSlice`: Centralizes the search query, sorting order, and dropdown filters so they can be easily scaled.

### 3. UI/UX Design (Glassmorphism)
#### To achieve the premium aeshetic:
- Tailwind CSS was extended with custom .glass-panel and .glass-card utility classes leveraging backdrop-blur and translucent rgba background colors (bg-white/60 and dark:bg-[#151518]/70).

- A purely CSS-driven, highly-blurred (blur-[120px]) background gradient sits at z-[-1]. This acts as an "ambient light" that softly penetrates the frosted glass cards without hindering text readability.

### 4. Data Processing
- Data visualization relies heavily on React's useMemo hook. Raw transaction data is processed locally within the components (e.g., in Insights.jsx) to calculate category aggregations, 6-month historical comparisons, and averages, ensuring the UI remains highly performant even as data grows.