const { default: mongoose } = require('mongoose');
const mongose = require('mongoose');
const Joi = require('joi');

// ---- تعريف مخطط الكتاب ----
const bookSchema = new mongose.Schema({
    name: { 
        type: String,
        required: true,
        trim : true,
        minlength: 3,
        maxlength: 100
    },
    author :{
        type :mongoose.Schema.Types.ObjectId,
        required : true,
        trim : true,
        ref : "Author"
    },

    price : {
        type : Number ,
        required : true,
        min : 0,
    }
}, {timestamps : true}
);

//bock modules
const Book = mongoose.model("Book",bookSchema);

//validation 
function validateBook(obj) {
    // ---- Schema للتحقق ----
    const bookSchema = Joi.object({
        name: Joi.string().min(3).max(100).required(),
        price: Joi.number().positive().required(),
        author: Joi.string().min(3).max(100).required()
    });
    return bookSchema.validate(obj);
}

// export 
module.exports = {
    Book,
    validateBook
}
