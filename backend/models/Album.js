const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AlbumSchema =  new Schema({
    title:{
        type: String,
        required: true
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Artist',
        required: true
    },
    coverImage: {
        type: String,
        required: true,
    },
    songs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Song',
        required: true
    }],
    releaseDate: {
        type: Date,
        required: true
    }
})

module.exports = mongoose.model('Album', AlbumSchema);