const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());
const port = 3000;
let movies;

async function connectToDB() {
    const client = new MongoClient("mongodb://localhost:27017");
    await client.connect();
    movies = client.db("practice").collection("movies");
    console.log("Connected to MongoDB");
}

// List movies, optional ?watched=true|false
app.get("/movies", async (req, res) => {
    try {
        const filter = {};
        if (req.query.watched !== undefined) {
            if(req.query.watched === "true"){
                filter.watched = true;
            }
            else if(req.query.watched === "false"){
                filter.watched = false;
            }
        }
        const result = await movies.find(filter).toArray();
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not get movies" });
    }
});

// Stats: how many movies, how many watched
app.get("/movies/stats", async (req, res) => {
    try {
        const total = await movies.countDocuments();
        const watched = await movies.countDocuments({ watched: true });
        res.json({ total, watched });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not get stats" });
    }
});

// One movie by id
app.get("/movies/:id", async (req, res) => {
    try {
        const movie = await movies.findOne({ _id: new ObjectId(req.params.id) });
        if (movie === null) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.json(movie);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not get the movie" });
    }
});

// Add a movie
app.post("/movies", async (req, res) => {
    try {
        await movies.insertOne({
            title: req.body.title,
            year: req.body.year,
            watched: req.body.watched
        });
        res.status(201).json({ message: "Movie added" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not add the movie" });
    }
});

// Update a movie
app.patch("/movies/:id", async (req, res) => {
    try {
        console.log(req.params.id, typeof req.params.id);
        const id = new ObjectId(req.params.id);
        const result = await movies.updateOne(
            { _id: id },
            { $set: req.body }
        );
        if (result.matchedCount === 0) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.status(200).json({ message: "Movie updated" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not update the movie" });
    }
});

// Delete a movie
app.delete("/movies/:id", async (req, res) => {
    try {
        const result = await movies.deleteOne({ _id: new ObjectId(req.params.id) });
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.status(200).json({ message: "Movie deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not delete the movie" });
    }
});

connectToDB().then(() => {
    app.listen(port, () => console.log("Movies API running on port 3000"));
});