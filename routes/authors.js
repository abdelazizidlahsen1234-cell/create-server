const express = require('express');
const router = express.Router();
const {Author, validateAuthor} = require('../models/Authors');
const asyncHandler = require("express-async-handler");


// ---- GET: جلب كل المؤلفين ----
/**
 * @description جلب كل المؤلفين
 * @route  /api/authors
 * @methods GET
 * @access Public
 * */
router.get("/",asyncHandler(
    async (req, res) => {
        const authors = await Author.find();
        res.status(200).json(authors);
    } 
));

// ---- GET: جلب مؤلف بالـ ID ----
/**
 * @description  b id جلب مؤلف بالـ ID
 * @route  /api/authors/:id
 * @methods GET
 * @access Public
 * */
router.get("/:id", asyncHandler(
    async (req, res) => {
        const author = await Author.findById(req.params.id);
    if (author) {
        res.status(200).json(author);
    } else {
        res.status(404).json({ message: "المؤلف غير موجود" });
    }

}));

// ---- POST: إضافة مؤلف جديد ----
/**
 * @description create author إضافة مؤلف جديد
 * @route  /api/authors/:id
 * @methods POST
 * @access Public
 * */
router.post("/:id", asyncHandler(
    async (req, res) => {
    const { error } = validateAuthor(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
        const author = new Author({
        name: req.body.name,    
        nationality: req.body.nationality   
    });
    const result = await author.save();
    res.status(201).json(result);
    
}));

// ---- PUT: تعديل مؤلف موجود ----
/**
 * @description update author تعديل مؤلف موجود
 * @route  /api/authors/:id 
 * @methods PUT
 * @access Public
 * */
router.put("/:id", asyncHandler(
    async (req, res) => {
    const { error } = validateAuthor(req.body);
    if (error)
        return res.status(400).json({ message: error.details[0].message }
    );
        const author = await Author.findByIdAndUpdate(req.params.id, {
        $set: {
            name: req.body.name,
            nationality: req.body.nationality
        } 
    }, { new: true   
});
    res.status(200).json(author);
}));

// ---- DELETE: حذف مؤلف ----
/**
 * @description delete author حذف مؤلف
 * @route  /api/authors/:id
 * @methods DELETE
 * @access Public
 * */
router.delete("/:id", asyncHandler(
    async (req, res) => {
        const author = await Author.findById (req.params.id);
    if (author) {
        await Author.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "تم حذف المؤلف بنجاح" });
    } else {
        res.status(404).json({ message: "المؤلف غير موجود" });
    }
}));


module.exports = router;