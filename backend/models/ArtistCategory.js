const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ArtistCategorySchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true
    }
})

module.exports = mongoose.model('ArtistCategory', ArtistCategorySchema);