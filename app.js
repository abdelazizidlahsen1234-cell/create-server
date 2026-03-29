const express = require('express');
const Joi = require('joi');

const app = express();
app.use(express.json());

// ---- بيانات مؤقتة ----
let nextId = 4;
const books = [
    { id: 1, name: "book1", price: 10 },
    { id: 2, name: "book2", price: 20 },
    { id: 3, name: "book3", price: 30 },
];

// ---- Schema للتحقق ----
const bookSchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    price: Joi.number().positive().required()
});

// ---- GET: جلب كل الكتب ----
app.get("/api/books", (req, res) => {
    res.status(200).json(books);
});

// ---- GET: جلب كتاب بالـ ID ----
app.get("/api/books/:id", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ message: "الكتاب غير موجود" });
    res.status(200).json(book);
});

// ---- POST: إضافة كتاب جديد ----
app.post("/api/books", (req, res) => {
    const { error } = bookSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const book = {
        id: nextId++,   // ID آمن لا يتكرر
        name: req.body.name,
        price: req.body.price
    };
    books.push(book);
    res.status(201).json(book);
});

// ---- PUT: تعديل كتاب موجود ----
app.put("/api/books/:id", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ message: "الكتاب غير موجود" });

    const { error } = bookSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    book.name = req.body.name;
    book.price = req.body.price;
    res.status(200).json(book);
});

// ---- DELETE: حذف كتاب ----
app.delete("/api/books/:id", (req, res) => {
    const index = books.findIndex(b => b.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: "الكتاب غير موجود" });

    const deleted = books.splice(index, 1);
    res.status(200).json({ message: "تم الحذف بنجاح", book: deleted[0] });
});

// ---- معالج الأخطاء المركزي ----
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
});

// ---- تشغيل السيرفر ----
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ السيرفر يعمل على المنفذ ${PORT}`);
});
