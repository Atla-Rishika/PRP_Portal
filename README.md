# Admin Dashboard

React + Vite recreation of the admin dashboard design, using `react-chartjs-2` for the Placement Performance bar chart.

## Setup

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Structure

- `src/App.jsx` — page layout, assembles all sections
- `src/components/Sidebar.jsx` — left purple nav
- `src/components/Topbar.jsx` — search bar, icons, admin profile
- `src/components/StatsCards.jsx` — the 4 top metric cards
- `src/components/PlacementPerformance.jsx` — Chart.js bar chart
- `src/components/AdminActivityLog.jsx` — right-side activity feed
- `src/components/UserManagementTable.jsx` — bottom user table
- `src/assets/admin-avatar.jpg` — the admin profile photo you provided

Each component has its own scoped CSS file with unique `admindash-` prefixed class names, matching the fonts, colors, spacing, and shading from the design.
