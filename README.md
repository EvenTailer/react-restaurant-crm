```
```
# Restaurant CRM

A web application for restaurant management featuring an interactive table layout, employee lists, and a menu catalog.
You can view the live website here: [Restauran CRM](https://app.gramilya.xyz)

---

## Features

* Control Panel: Real-time monitoring of restaurant hall table statuses. 
 * Authentication: Secure login with automatic token rotation (Access / Refresh Token) via RTK Query.
 * Optimization: Code splitting into chunks and lazy loading for pages (Lazy Loading + Suspense).
  * Employees & Menu: Staff lists with designated roles and a structured dishes catalog.
---

## Dependencies

* React 18 and React Router DOM v6 (createBrowserRouter routing)
 * Redux Toolkit and RTK Query (state management and request caching)
  * Sass / SCSS (component styling) * Webpack (project bundler)

---

## Getting started

### 1. Clone the repository
```bash
git clone https://github.com/EvenTailer/react-restaurant-crm

```

### 2. Install dependencies

Bash

```
npm install

```

### 3. Run the application in development mode

Bash

```
npm start

```

Приложение будет доступно по адресу: http://localhost:3000

### 4. Build for production

Bash

```
npm run build
```