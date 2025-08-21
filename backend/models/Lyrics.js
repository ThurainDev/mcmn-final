const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const LyricsSchema = new Schema({
    verses: [String],
    preChoruses: [String],
    choruses: [String],
    bridges: [String],
    originalVersions: [String],
    coverVersions: [String],
    otherVersions: [String],
    coverSongForm: {
      type: Boolean,
      default: false
    },
    composer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Artist',
      required: true
    },
    song: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Song',
      required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Lyrics', LyricsSchema);