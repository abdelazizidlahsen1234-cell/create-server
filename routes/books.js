const express = require('express');
const {validateBook, Book} = require('../models/Book');
const router = express.Router();
const asyncHandler = require("express-async-handler");
const { types } = require('joi');




// ---- GET: جلب كل الكتب ----
/**
 * @description جلب كل الكتب
 * @route  /api/books
 * @methods GET
 * @access Public
 */
router.get("/", asyncHandler(
    async(req, res ) => {
        const books = await Book.find().populate("author", ["_id", "name"]);
    res.status(200).json(books);
}));
// ---- GET: جلب كتاب بالـ ID ----
/**
 * @description  b id جلب كل الكتب
 * @route  /api/books/:id
 * @methods GET
 * @access Public
 */
router.get("/:id", asyncHandler(
    async(req, res) => {
    const book = await Book.findById(req.params.id).populate("author");
    if (!book) return res.status(404).json({ message: "الكتاب غير موجود" });
    res.status(200).json(book);
}
));

// ---- POST: إضافة كتاب جديد ----
/**
 * @description create book إضافة كتاب جديد
 * @route  /api/books
 * @methods POST
 * @access Public
 */
router.post("/", asyncHandler(
    async(req, res) => {
    const { error } = validateBook(req.body);
    if (error)
        return res.status(400).json({ message: error.details[0].message 
    });

    const book = new Book (
        {
        name: req.body.name,
        price: req.body.price,
        author :req.body.author
    }
    );
    const result = await book.save();
    res.status(201).json(result);
}
));

// ---- PUT: تعديل كتاب موجود ----
/**
 * @description update book تعديل كتاب موجود    
 * @route  /api/books/:id
 * @methods PUT
 * @access Public
 */
router.put("/:id", asyncHandler(
    async(req, res) => {
    if (Book){
        res.status(200).json({ message: "book updated successfully"});
    }
    const updatedBook = await Book.findByIdAndUpdate(req.params.id,
        {
            $set :{
                name: req.body.name,
                price: req.body.price,
                author :req.body.author
            }
        }, {new: true});
        res.status(200).json(updatedBook);
    }));

// ---- DELETE: حذف كتاب ----
/**
 * @description delete book حذف كتاب
 * @route  /api/books/:id
 * @methods DELETE
 * @access Public
 */
router.delete("/:id", asyncHandler(
    async(req, res) => {
    if (Book){
        await Book.findByIdAndDelete(req.params.id);
        res.status(200).json({message : "book has been deleted"});
    }else{
        res.status(404).json({mssage: "book no found"});
    }
}));



module.exports = router;