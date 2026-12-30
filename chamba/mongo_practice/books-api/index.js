const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());
const port = 3000;
let db;
let books;

async function connectToDB(){
	let client = new MongoClient("mongodb://localhost:27017");
	await client.connect();
	db = client.db("practice");
    books = db.collection("books");
	console.log("Connecting to MongoDB :)");
}

// Get books
async function getBooks(){
    return await books.find().toArray(); 
}

//Get available books
async function getAvailableBooks(isAvailable){
    return await books.find({available: isAvailable}).toArray();
}

app.get("/books", async (req, res) =>{
    if(req.query.available !== undefined){
        let result;
        if(req.query.available === "true"){
            result = await getAvailableBooks(true);
        }
        else if(req.query.available === "false"){
            result = await getAvailableBooks(false);
        }
        else{
            result = await getBooks();
        }
        res.json(result);
    }
    else{
        const result = await getBooks();
        res.json(result);
    }
});

//Create a book
app.post("/books", async (req, res) =>{
    try{
        const data = req.body;
        if(data.title){
            await books.insertOne(data);
            res.status(201).json({message: "Success adding data to books collection"});
        }
        else{
            res.status(400).json({message: "Missing title for the book"});
        }
        
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: "Could not add the book" });
    }
});

//Update a book
app.patch("/books/:id", async (req, res) =>{
    try{
        const id = req.params.id;
        if(ObjectId.isValid(id)){
            const data = req.body;
            if(Object.keys(req.body).length !== 0){
                let result = await books.updateOne({_id: new ObjectId(id)}, { $set: data});
                if(result.matchedCount === 0){
                    res.status(404).json({ message: "Element in collection books not found"});
                }
                else{
                    res.status(200).json({ message: "Success updating element from books"});
                }
            }
            else{
                res.status(400).json({message: "Nothing to update"});
            }
                
        }
        else{
            res.status(400).json({message: "Not a valid id for update"});
        }
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: "Could not update the book" });
    }
});

//Delete a book
app.delete("/books/:id", async (req, res) =>{
    try{
        const id = req.params.id;
        if(ObjectId.isValid(id)){
            let result = await books.deleteOne({_id: new ObjectId(id)});
            if(result.deletedCount === 0){
                res.status(404).json({ message: "Element in collection books not found"});
            }
            else{
                res.status(200).json({ message: "Success deleting element from books"});
            }
        }
        else{
            res.status(400).json({message: "Not a valid id for deletion"});
        }
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: "Could not delete the book" });
    }
});

connectToDB().then(() => {
    app.listen(port, () => {
        console.log("Books-API running in port 3000");
    });
});