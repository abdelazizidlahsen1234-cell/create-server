const express = require('express');
const booksRouter = require('./routes/books');
const authorsRouter = require('./routes/authors');
const mongoose = require('mongoose');
const logger = require("./middlewares/logger");
const {notFound,errorHandler} = require("./middlewares/errors")
const dotenv = require("dotenv");
dotenv.config();

// ---- الاتصال بقاعدة البيانات ----
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log ("connected to mongoDB..."))
    .catch(err => console.error("Could not connect to MongoDB...", err));

// ---- إنشاء تطبيق Express ----
const app = express();
app.use(express.json());
app.use(logger)

// ---- تسجيل الراوتر ----
app.use("/api/books", booksRouter);
app.use("/api/authors", authorsRouter);

//error handling middlewares
app.use(notFound);

app.use(errorHandler);


// ---- تشغيل السيرفر ----
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅connected to server in ${process.env.NODE_ENV} mode  on port ${PORT}`);
});