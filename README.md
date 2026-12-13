# Management Dashboard

A small admin dashboard I built for the Devlent Technologies frontend assessment. It handles users, products and orders entirely in the browser using dummy data. Changes are saved to localStorage, so they are still there after a refresh. There is no backend.

Live demo: https://management-dashboard-kappa.vercel.app
Repository: https://github.com/shitalkalekar/management-dashboard

## What it does

The dashboard shows total users, total orders, total revenue and pending tasks, along with a revenue-by-month bar chart, an orders-by-status pie chart, the five latest orders and a log of recent activity. There is also a reset button that restores the sample data, which is handy when testing.

The users page lists everyone in a table with search and role and status filters. Users can be added, edited and deleted, and deleting asks for confirmation. The form validates the name, email, phone and role, and rejects an email that already exists.

The products page shows name, category, price and stock, with search and category and stock filters. Products can be added, edited and deleted. Stock is shown as In stock, Low stock (under 10) or Out of stock.

The orders page lists ID, customer, date, amount and status. The status can be changed from a dropdown on each row, and the tabs above the table filter by status and show a count for each. Orders can also be searched and sorted by date or amount.

Every page has loading, empty and no-results states, there is a 404 page, and an error boundary catches rendering errors.

## Built with

React, Vite, Tailwind CSS, React Router, Recharts and Lucide icons.

## Running it locally

bash

git clone https://github.com/shitalkalekar/management-dashboard.git
cd management-dashboard
npm install
npm run dev

Then open http://localhost:5173.

## Folder structure

src/
components/
layout/ Sidebar, Topbar, Layout
ui/ Modal, Button, Input, Badge, ConfirmDialog,
EmptyState, Loader, StatCard
UserForm.jsx
ProductForm.jsx
ErrorBoundary.jsx
context/ DataContext.jsx
data/ mockData.js
hooks/ useLocalStorage.js, usePageLoader.js
pages/ Dashboard, Users, Products, Orders, NotFound
utils/ validators.js, formatters.js

## Notes on how it works

All the data lives in one context (`DataContext`), and every page reads from it. That is why the dashboard numbers change as soon as something is edited on another page, and why I did not need Redux for an app with no backend.

`useLocalStorage` works like `useState` but also saves the value. On load it reads the saved data and only falls back to the dummy data if nothing is saved.

Filtered lists, the order counts on the tabs and the dashboard stats are calculated from the main data on every render instead of being stored in state, so they cannot get out of sync.

Revenue only counts orders with the Completed status, because pending and processing orders have not been paid yet and cancelled ones never will be.

The add and edit forms share one component and one modal. If an item is passed in, the form is pre-filled and saves as an edit; otherwise it saves as a new item.

Form values are converted to numbers before they are saved, since inputs always return strings.

## What I would add next

Pagination, sortable table columns, a debounced search, a few unit tests for the validators, and a dark mode.
