const mongoose = require('mongoose');

const CommentShema = mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
   
}, {timestamps: true})

const Comment = mongoose.model('Comment', CommentShema);

module.exports = Comment;