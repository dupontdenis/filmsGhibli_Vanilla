# 🎬 Studio Ghibli Films Gallery

A beautiful, responsive web application showcasing all Studio Ghibli films using pure vanilla JavaScript and the Ghibli API.

![Studio Ghibli](https://img.shields.io/badge/Studio%20Ghibli-API-108a93)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

## ✨ Features

- 🎨 **Clean & Responsive Design** - Beautiful card-based layout that works on all devices
- 🚀 **Vanilla JavaScript** - No frameworks, just pure ES6+ modules
- 📦 **Modular Architecture** - Well-organized code with separated concerns
- 🔍 **API Integration** - Fetches real-time data from the Ghibli API
- 🎯 **Minimal Utilities** - Search and text manipulation functions
- 💅 **Bootstrap-like Cards** - Elegant card components with hover effects
- 🛡️ **XSS Protection** - Safe HTML rendering with built-in escaping
- 🎬 **Individual Film Details** - Dedicated detail page for each film with complete information
- 🔗 **Dynamic Routing** - Query parameter-based navigation to film details

## 📸 Preview

### Main Gallery Page (`index.html`)

The app displays all Studio Ghibli films with:

- Film poster images
- Film title
- Film description
- **"View Details" link** to individual film page

### Film Detail Page (`film.html`)

Each film has a dedicated detail page showing:

- Large poster image
- Original Japanese title and romanized version
- Director and producer information
- Release date and runtime
- Rating score
- Full synopsis
- Movie banner (when available)
- **"Back to All Films" navigation link**

## 🚀 Quick Start

### Option 1: Open Directly in Browser

Simply open `index.html` in your web browser. That's it!

### Option 2: Use a Local Server

For better development experience:

```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Using VS Code Live Server extension
# Right-click index.html -> "Open with Live Server"
```

Then navigate to `http://localhost:8000` (or the appropriate port).

## 📁 Project Structure

```
filmsGhibli_Vanilla/
├── index.html              # Main gallery page
├── index.mjs               # Main app entry point
├── film.html               # Film detail page
├── film.mjs                # Film detail logic
├── styles.css              # Main stylesheet
├── README.md               # This file
├── utils/
│   ├── api.js              # API utilities (fetchFilms, fetchFilmById)
│   ├── dom.js              # DOM manipulation & rendering
│   └── helpers.js          # Helper functions (search, text utilities)
└── views/
    └── (legacy templates)  # Old EJS/Pug templates (not used)
```

## 🛠️ Architecture

### **index.mjs** - Main Gallery Entry Point

Orchestrates the main gallery page:

- Fetches all films from the API
- Renders film cards to the DOM
- Handles loading and error states

### **film.mjs** - Film Detail Entry Point

Handles individual film detail pages:

- Extracts film ID from URL query parameter (`?id=...`)
- Fetches specific film data from the API
- Renders complete film information
- Updates page title dynamically

### **utils/api.js** - API Layer

```javascript
// Fetch all films
const films = await fetchFilms();

// Fetch a single film by ID
const film = await fetchFilmById("2baf70d1-42bb-4437-b551-e5fed5a87abe");
```

### **utils/dom.js** - DOM Manipulation

```javascript
// Render films to container
renderFilms(container, films);

// Create individual cards
const card = createFilmCard(film);

// Show loading/error states
showLoading(container);
showError(container, message);
```

### **utils/helpers.js** - Utility Functions

```javascript
// Search films by title or description
const results = searchFilms(films, "princess");

// Truncate text
const short = truncateText(longText, 150);
```

## 🎨 Customization

### Modify Styles

Edit `styles.css` to customize:

- Card appearance
- Grid layout
- Colors and fonts
- Responsive breakpoints

### Change API Endpoint

Update the `API_BASE_URL` in `utils/api.js`:

‼️Don't use : https://ghibliapi.herokuapp.com

```javascript
const API_BASE_URL = "https://ghibliapi.dev";
```

### Add Features

The modular structure makes it easy to extend:

- Implement search functionality using `searchFilms()`
- Add sorting controls
- Add filtering options
- Add favorite/bookmark functionality
- Implement browser history navigation

## 🎯 Navigation Flow

```
index.html (Main Gallery)
    ↓
    [Click "View Details →" on any film card]
    ↓
film.html?id={film-id} (Film Detail Page)
    ↓
    [Click "← Back to All Films"]
    ↓
index.html (Back to Main Gallery)
```

### How It Works

**URL Query Parameters for Film Details:**

Each film card contains a link that passes the film's unique ID as a URL query parameter:

```html
<a href="film.html?id=2baf70d1-42bb-4437-b551-e5fed5a87abe">View Details →</a>
```

When you click "View Details →":

1. The browser navigates to `film.html?id={film-id}`
2. `film.mjs` extracts the `id` parameter from the URL using `URLSearchParams`
3. The app fetches that specific film's data from the API: `/films/{id}`
4. Complete film details are rendered on the page

**Example URL:**  
`film.html?id=2baf70d1-42bb-4437-b551-e5fed5a87abe`

This simple routing approach works without any framework or complex router - just vanilla JavaScript reading URL parameters!

## 📚 API Reference

This project uses the [Studio Ghibli API](https://ghibliapi.dev/):

- **Films Endpoint**: `https://ghibliapi.dev/films`
- **Documentation**: [GitHub Repository](https://github.com/janaipakos/ghibliapi)

### Film Object Structure

```json
{
  "id": "2baf70d1-42bb-4437-b551-e5fed5a87abe",
  "title": "Castle in the Sky",
  "original_title": "天空の城ラピュタ",
  "original_title_romanised": "Tenkū no shiro Rapyuta",
  "description": "The orphan Sheeta...",
  "director": "Hayao Miyazaki",
  "producer": "Isao Takahata",
  "release_date": "1986",
  "running_time": "124",
  "rt_score": "95",
  "image": "https://image.tmdb.org/t/p/w600_and_h900_bestv2/...",
  "movie_banner": "https://image.tmdb.org/t/p/w533_and_h300_bestv2/..."
}
```

### API Endpoints Used

- **GET** `/films` - Fetch all films (used in `index.html`)
- **GET** `/films/{id}` - Fetch a single film by ID (used in `film.html`)

## 🔧 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

**Requirements**: ES6+ module support (all modern browsers)

## 📝 Code Style

- ES6+ modules with `import/export`
- Async/await for asynchronous operations
- JSDoc comments for documentation
- Semantic HTML5
- CSS Grid for layout
- Mobile-first responsive design

## 🤝 Contributing

Feel free to fork and improve this project! Some ideas:

- Add pagination for large datasets
- Implement search UI with the existing `searchFilms()` function
- Add sorting and filtering features
- Add animations and transitions
- Add favorite/bookmark functionality
- Implement localStorage for preferences

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [Studio Ghibli API](https://ghibliapi.dev/) for providing the data
- Studio Ghibli for creating amazing films
- Google Fonts for the Lobster and Cabin fonts

## 📞 Support

If you encounter any issues or have questions, please open an issue on the repository.

---

**Made with ❤️ for Studio Ghibli fans**
