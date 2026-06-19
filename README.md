# Landing Page with MongoDB Contact Form

This project is a landing page with a contact/order form that submits customer requests to a MongoDB database.

## Setup

1. Install Node.js (version 18+ recommended).
2. Open a terminal in the project folder:
   ```bash
   cd "c:\Users\atharva\Downloads\Landing Page"
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Configure MongoDB

The server uses these environment variables:

- `MONGODB_URI` - MongoDB connection string (default: `mongodb://localhost:27017`)
- `MONGODB_DB` - Database name (default: `landingPage`)
- `MONGODB_COLLECTION` - Collection name (default: `contacts`)

Example for local MongoDB:

```bash
set MONGODB_URI=mongodb://localhost:27017
set MONGODB_DB=landingPage
set MONGODB_COLLECTION=contacts
```

If you use MongoDB Atlas, replace `MONGODB_URI` with your connection string.

## Run the server

```bash
npm start
```

Then open the landing page in your browser:

```
http://localhost:3000
```

## How it works

- The form in the Contact section sends a POST request to `/api/contact`.
- The Express server in `server.js` receives the request.
- Form data is stored in MongoDB in the configured database/collection.
- On success, the page shows a confirmation popup.

## Files

- `index.html` — Landing page markup
- `style.css` — Page styles
- `script.js` — Client-side interactions and form submission
- `server.js` — Express backend + MongoDB client
- `package.json` — Project dependencies and scripts

## Notes

- Make sure MongoDB is running before starting the server.
- The form submission uses fetch and returns a success or error alert.
