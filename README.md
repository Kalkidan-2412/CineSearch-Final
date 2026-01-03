# 🎬 CineSearch - Movie Database Application

A modern, responsive movie database web application built with React, Vite, and Tailwind CSS. Search for movies, view detailed information, manage favorites, and discover new releases - all with a beautiful dark/light theme interface.

**Repository**: [https://github.com/Kalkidan-2412/Movie-Database](https://github.com/Kalkidan-2412/Movie-Database)

![CineSearch](https://img.shields.io/badge/React-18.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.0-purple) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8)

## ✨ Features

### 🎯 Core Functionality
- **Movie Search**: Real-time search with auto-complete and infinite scroll
- **Movie Details**: Comprehensive movie information including:
  - Plot summary
  - Cast and crew
  - Ratings from multiple sources (IMDB, Rotten Tomatoes, Metacritic)
  - Genre tags
  - Release dates and runtime
- **Favorites System**: Save and manage your favorite movies with persistent storage
- **Recent Movies**: Automatically tracks recently viewed movies
- **New Releases**: Discover recent movies from 2024 and earlier years

### 🎨 User Experience
- **Dark/Light Theme**: Toggle between dark and light themes with persistent preference
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Infinite Scroll**: Seamlessly load more movies as you scroll
- **Auto-Search**: Movies appear automatically as you type (debounced)
- **Placeholder Images**: Beautiful generated images for movies without posters
- **Error Handling**: Comprehensive network error messages and fallbacks

### 📱 Responsive Features
- Mobile-first design approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions
- Optimized image loading and display
- Responsive typography and spacing

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Movie-Database.git
   cd Movie-Database
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🚀 Deployment to Vercel

This project is ready to deploy to Vercel! Follow these steps:

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** to link your project and deploy

### Option 2: Deploy via GitHub

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Vite and configure the build settings
   - Click "Deploy"

### Vercel Configuration

The project includes a `vercel.json` file with the following configuration:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Framework**: Vite
- **SPA Routing**: Configured for React Router (all routes redirect to index.html)

### Environment Variables (Optional)

If you want to use environment variables for the API key:

1. Create a `.env` file (for local development):
   ```
   VITE_OMDB_API_KEY=your_api_key_here
   ```

2. Update `src/services/movieService.js` to use:
   ```javascript
   const API_KEY = import.meta.env.VITE_OMDB_API_KEY || "ef4282b3";
   ```

3. In Vercel Dashboard:
   - Go to Project Settings → Environment Variables
   - Add `VITE_OMDB_API_KEY` with your API key value

### Post-Deployment

After deployment, your app will be live at `https://your-project.vercel.app`

**Note**: The current API key in the code is a demo key. For production, consider using your own OMDB API key.

## 📁 Project Structure

```
cinesearch-complete-project/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Footer.jsx
│   │   ├── GeneratedPoster.jsx
│   │   ├── Header.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── MovieList.jsx
│   │   ├── MovieListItem.jsx
│   │   ├── MovieListVertical.jsx
│   │   ├── Navbar.jsx
│   │   └── SearchBar.jsx
│   ├── contexts/            # React contexts
│   │   └── ThemeContext.jsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useFavorites.js
│   │   ├── useRecentMovies.js
│   │   └── useTheme.js
│   ├── pages/               # Page components
│   │   ├── Favorites.jsx
│   │   ├── Home.jsx
│   │   └── MovieDetailsPage.jsx
│   ├── services/            # API services
│   │   └── movieService.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Technologies Used

- **React 18.2.0** - UI library
- **Vite 5.0.0** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **OMDB API** - Movie database API
- **LocalStorage** - Client-side data persistence

## 📡 API Integration

This application uses the [OMDB API](http://www.omdbapi.com/) to fetch movie data.

**API Key**: The project includes a demo API key. For production use, you should:
1. Get your own API key from [OMDB API](http://www.omdbapi.com/apikey.aspx)
2. Replace the API key in `src/services/movieService.js`

## 🎯 Key Features Explained

### Infinite Scroll
Movies load automatically as you scroll down, providing a seamless browsing experience without pagination buttons.

### Auto-Search
As you type in the search bar, movies matching your query appear automatically after a 500ms delay, eliminating the need to click a search button.

### Favorites Management
- Click the heart icon (♡) on any movie to add it to favorites
- Favorites are saved to localStorage and persist across sessions
- View all favorites on the dedicated Favorites page
- Remove favorites by clicking the filled heart (❤️)

### Theme Switching
- Toggle between dark and light themes using the sun/moon icon in the header
- Theme preference is saved and persists across page reloads

### Responsive Design
- **Mobile (< 640px)**: Single column layout, optimized touch targets
- **Tablet (640px - 1024px)**: 2-3 column grid layouts
- **Desktop (> 1024px)**: 3-4 column grid layouts with enhanced spacing

## 🎨 Customization

### Changing Colors
Edit the Tailwind classes in components or modify `src/index.css` for global theme colors.

### API Configuration
Modify `src/services/movieService.js` to change API endpoints or add additional movie data sources.

## 🐛 Troubleshooting

### Network Errors
- Check your internet connection
- Verify the OMDB API is accessible
- Check browser console for detailed error messages

### Movies Not Loading
- Ensure API key is valid
- Check browser console for API errors
- Verify CORS settings if hosting locally

### Favorites Not Saving
- Check browser localStorage is enabled
- Clear browser cache and try again
- Check browser console for errors

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/Movie-Database/issues).

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [OMDB API](http://www.omdbapi.com/) for providing movie data
- [React](https://reactjs.org/) team for the amazing framework
- [Vite](https://vitejs.dev/) for the fast build tool
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## 📸 Screenshots

_Add screenshots of your application here_

---

Made with ❤️ using React and Vite

