const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const moviesFilePath = path.join(__dirname, '..', 'data', 'movies.json');

// Helper function to read movies from the JSON file
function readMovies() {
    const data = fs.readFileSync(moviesFilePath);
    return JSON.parse(data);
}
// Helper function to write movies to the JSON file
function writeMovies(movies) {
    fs.writeFileSync(moviesFilePath, JSON.stringify(movies, null, 2));
}
//posst new moviews which ijnclude movietitle,director,reviewtext,rating in number
router.post('/', (req, res) => {
    const { title, director, reviewText, rating } = req.body;
    if (!title || !director || !reviewText || typeof rating !== 'number') {
        return res.status(400).json({ error: 'Invalid movie data' });
    }
    const movies = readMovies();
    const newMovie = { id: Date.now(), title, director, reviewText, rating };
    movies.push(newMovie);
    writeMovies(movies);
    res.status(201).json(newMovie);
}); //get movie by id
router.get('/:id', (req, res) => {
    const movieId = parseInt(req.params.id, 10);
    const movies = readMovies();
    const movie = movies.find(m => m.id === movieId);
    if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
});
//update reviwtext and rating by id 
router.put('/:id', (req, res) => {
    const movieId = parseInt(req.params.id, 10);
    const { reviewText, rating } = req.body;
    const movies = readMovies();
    const movieIndex = movies.findIndex(m => m.id === movieId);
    if (movieIndex === -1) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    movies[movieIndex].reviewText = reviewText;
    movies[movieIndex].rating = rating;
    writeMovies(movies);
    res.json(movies[movieIndex]);
});
//delete movie by id
router.delete('/:id', (req, res) => {
    const movieId = parseInt(req.params.id, 10);
    const movies = readMovies();
    const movieIndex = movies.findIndex(m => m.id === movieId);
    if (movieIndex === -1) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    movies.splice(movieIndex, 1);
    writeMovies(movies);
    res.status(204).end();
});
module.exports = router;