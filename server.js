/** server.js
 * 
 * author:  justin rybacki
 *
 * description: main entry point for free food finder app
 *              connects to mongodb and sets up express server
 * 12/9/2025
 */

// import frameworks and resources
const express = require('express');
const app = express();
const path = require('path');
const connectDB = require('./config/db');
const locationRouter = require('./routes/locations');

// connect to database
connectDB();

// port
const PORT = 3000;

// middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// setup views engine and path
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// mount location router
app.use('/locations', locationRouter);

// home page route
app.get('/', (req, res) => {
    res.render('index', {
        pageTitle: 'Free Food Finder – Home'
    });
});

// map view route
app.get('/map', (req, res) => {
    res.render('map', {
        pageTitle: 'Free Food Finder – Map View'
    }); 
});

// 404 handler
app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <a href="/">Go Home</a>
    `);
});

// global error handler
app.use((err, req, res, next) => {
    console.error('Error occurred:', err.stack);
    res.status(500).send(`
        <h1>500 - Server Error</h1>
        <p>Something went wrong on our end.</p>
        <a href="/">Go Home</a>
    `);
});


// start server
app.listen(PORT, () => {
    console.log(`Free Food Finder has started at http://localhost:${PORT}`);
});