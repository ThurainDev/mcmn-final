const Lyrics = require('../models/Lyrics');
const mongoose = require('mongoose');

const LyricsController = {
    index: async (req, res) => {
        let lyrics = await Lyrics.find().populate('song').populate('composer');
        return res.json(lyrics);
    },
    store: async (req, res) => {
        try {
            let data = req.body;
            let {verses, preChoruses, choruses, bridges, originalVersions, coverVersions, otherVersions, coverSongForm, song, composer} = data;
            let lyrics = await Lyrics.create({
                verses,
                preChoruses,
                choruses,
                bridges,
                originalVersions,
                coverVersions,
                otherVersions,
                coverSongForm,
                composer,
                song
            });
            return res.status(201).json(lyrics);
        } catch (error) {
            return res.status(400).json({ message: 'Error saving lyrics', error });
        }
    },
    show: async (req, res) => {
        let id = req.params.id;
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ msg: "lyrics not found in database" });
            }
            let lyrics = await Lyrics.findById(id).populate('song').populate('composer');
            if (!lyrics) {
                return res.status(404).json({ msg: "lyrics not found" });
            }
            return res.json(lyrics);
        } catch (error) {
            return res.status(500).json({ msg: "internal server error" });
        }
    },
    update: async (req, res) => {
        let id = req.params.id;
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ msg: "lyrics not found in database" });
            }
            let lyrics = await Lyrics.findByIdAndUpdate(id, { ...req.body }, { new: true });
            if (!lyrics) {
                return res.status(404).json({ msg: "lyrics not found" });
            }
            return res.json(lyrics);
        } catch (error) {
            return res.status(500).json({ msg: "internal server error" });
        }
    },
    delete: async (req, res) => {
        let id = req.params.id;
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ msg: "lyrics not found in database" });
            }
            let lyrics = await Lyrics.findByIdAndDelete(id);
            if (!lyrics) {
                return res.status(404).json({ msg: "lyrics not found" });
            }
            return res.json(lyrics);
        } catch (error) {
            return res.status(500).json({ msg: "internal server error" });
        }
    },
    upload: async (req, res) => {
        console.log('upload lyrics');
        res.json({ msg: 'upload endpoint for lyrics' });
    }
}

module.exports = LyricsController;