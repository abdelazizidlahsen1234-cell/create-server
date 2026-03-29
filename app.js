
const express = require('express');

//import joi for validation
const Joi = require('joi');

//init app
const app = express();

//apply middleware to parse JSON body
app.use(express.json());

const books = [
    {id: 1, name: "book1", price: 10},
    {id: 2, name: "book2", price: 20},
    {id: 3, name: "book3", price: 30},
];



app.get("/api/books", (req ,res) => {
    res.status(200).json(books);
});

app.get("/api/books/:id", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({message: "Book not found"});
    }
});

app.post("/api/books", (req, res) => {

        // Define a schema for validation
    const schema = Joi.object({
        name: Joi.string().min(3).max(100).required(),
        price: Joi.number().positive().required()
    });

    // Validate the request body
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }

    const book = {
        id: books.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    books.push(book);
    res.status(201).json(book); // 201 Created successfully created a new resource
});










//running the server **
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});