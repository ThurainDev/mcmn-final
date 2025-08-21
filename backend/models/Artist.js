const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const ArtistSchema = new Schema ({
    name : {
        type : String,
        required : true,
    },
    role : {
        type : mongoose.Schema.Types.ObjectId,
        ref: 'ArtistCategory',
        required : true,
    },
    bio :{
        type : String,
        required : true,
    }
})

module.exports = mongoose.model('Artist', ArtistSchema);