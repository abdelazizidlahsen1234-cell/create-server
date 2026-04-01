const mongoose = require('mongoose');
const Joi = require("joi");

const authorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim : true,
        minlength: 3,
        maxlength: 100
    },
    nationality: {
        type: String,
        required: true,
        trim : true,
        minlength: 3,
        maxlength: 100
    }
}, { timestamps: true });

const Author = mongoose.model('Author', authorSchema);

// ---- دوال مساعدة ----
function validateAuthor(author) {
    const schema = Joi.object({
        name: Joi.string().min(3).max(100).required(),
        nationality: Joi.string().min(3).max(100).required()
    });
    return schema.validate(author);
}

module.exports = {
    Author,
    validateAuthor
};