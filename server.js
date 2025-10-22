const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const bodyParser = require('body-parser');

// Middleware to parse URL-encoded POST data
app.use(bodyParser.urlencoded({ extended: true }));

// Root route - sends a greeting message
app.get('/', (req, res) => {
    res.send('Hello World');
});

// Serve the index.html file
app.get('/index', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Simple text response
app.get('/whatever', (req, res) => {
    res.send("Hello from whatever");
});

// GET route that reads query parameters
app.get('/myname', (req, res) => {
    res.send("Hello " + req.query.firstname + " " + req.query.lastname);
});

// POST route that reads form data
app.post('/myname', (req, res) => {
    res.send("Hi " + req.body.firstname);
});

// Return a list of movies as JSON
app.get('/api/movies', (req, res) => {
    const movies = [
        { "Title": "Avengers: Infinity War", "Year": "2018", "imdbID": "tt4154756", "Type": "movie", "Poster": "https://example.com/poster1.jpg" },
        { "Title": "Captain America: Civil War", "Year": "2016", "imdbID": "tt3498820", "Type": "movie", "Poster": "https://example.com/poster2.jpg" },
        { "Title": "World War Z", "Year": "2013", "imdbID": "tt0816711", "Type": "movie", "Poster": "https://example.com/poster3.jpg" }
    ];
    res.json({ movies });
});

// Duplicate root route that overrides the first one
app.get('/', (req, res) => {
    res.send("Hello World' to 'Welcome to Data Respresentation & Querying");
});

// Route with URL parameter
app.get('/name/:myname', (req, res) => {
    res.send("Hello " + req.params.myname + " " + req.params.mysname); 
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
