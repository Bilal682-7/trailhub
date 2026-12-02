# TrailHub – Ontario Hiking Trail Directory

INFR3120 – Assignment 3  
Student: Bilal Sikandar

TrailHub is an online directory of hiking trails in Ontario. Users can browse all trails, add new ones, edit trail details, and delete trails.

**Live site:** https://trailhub-wh7t.onrender.com
**GitHub:** https://github.com/Bilal682-7/trailhub

## Features
- Splash/home page introducing the app
- Shared header and footer (EJS partials) on every page
- Public Trail Directory page listing all documents from the `trails` collection
- Full CRUD: Create, Read, Update and Delete trails
- Delete confirmation page before a trail is removed
- Responsive design with Bootstrap 5 and custom CSS

## Tech Used
- Node.js + Express
- MongoDB Atlas + Mongoose
- EJS templating
- Bootstrap 5
- method-override, dotenv, morgan

## Project Structure
server.js -> starts the app
config/ -> config.js, express.js, mongoose.js
app/models/ -> trail.server.model.js
app/controllers/ -> index + trails controllers (CRUD logic)
app/routes/ -> index + trails routes
app/views/ -> EJS pages and partials (header/footer)
public/css/style.css -> custom styles

## Security
Database credentials are stored in `.env`, which is listed in `.gitignore` so it is never pushed to GitHub. On Render, `MONGO_URI` is set as an environment variable.

## External Sources / References
- **Bootstrap 5.3** (CSS + JS, via jsDelivr CDN) – https://getbootstrap.com
- **Bootstrap Icons** – https://icons.getbootstrap.com
- **Google Fonts (Poppins)** – https://fonts.google.com
- **Images** – Unsplash (https://unsplash.com), free to use
- **Project structure** (server.js, config/express.js, config/mongoose.js, `*.server.*.js` files) is based on the INFR3120 class slides (MEAN Stack Development / MongoDB lectures).
- **CSS hover zoom** on trail cards uses `transform: scale()` from the Week 4 CSS Transforms notes.
- **Custom CSS:** `public/css/style.css` 