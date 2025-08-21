const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SongSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'SongCategory',
            required: true
        },
        composer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Artist',
            required: true
        }
    }
)

module.exports = mongoose.model('Song', SongSchema);