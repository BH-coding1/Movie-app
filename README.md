# Movie Explorer App

A responsive React web application to browse and favourite movies using the TMDB API.

## Features

- Browse the latest movies with posters and release dates.
- Search for movies by title.
- Add or remove movies from your favourites list.
- Responsive design with Tailwind CSS.
- Navigation between Home and Favourites pages with React Router.

## Demo

[Optional: Add link if deployed]

## Screenshots

### Screenshot 1 – Home Page
![Screenshot 1](./screenshots/screenshot1.png)

### Screenshot 2 – Favourites Page
![Screenshot 2](./screenshots/screenshot2.png)

> Note: Replace the paths above with the actual image paths in your project.

## Technologies Used

- React.js (Hooks)
- Tailwind CSS
- React Router
- Fetch API
- TMDB API

## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/movie-explorer.git
Navigate to the project folder:

bash
Copy
Edit
cd movie-explorer
Install dependencies:

bash
Copy
Edit
npm install
Create a .env file in the root directory and add your TMDB API key:

env
Copy
Edit
VITE_API_URL=https://api.themoviedb.org/3/discover/movie
VITE_API_KEY=YOUR_TMDB_API_KEY
Start the development server:

bash
Copy
Edit
npm run dev
Open your browser at http://localhost:5173.

Usage
Browse movies on the Home page.

Use the search bar to filter movies by name.

Click the ❤️ icon on a movie to add it to your favourites.

Navigate to the Favourites page to see all your saved movies.

Folder Structure
markdown
Copy
Edit
/src
  /components
    - MovieCard.jsx
    - Navbar.jsx
    - Search.jsx
  /Pages
    - Home.jsx
    - Favourites.jsx
    - PageNotFound.jsx
  - App.jsx
  - main.jsx
/screenshots
  - screenshot1.png
  - screenshot2.png
License
This project is open-source and free to use.