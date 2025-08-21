const Album = require('../models/Album');
const mongoose = require('mongoose');

const AlbumController = {
    index: async (req, res) => {
        let albums = await Album.find().populate('artist').populate('songs');
        return res.json(albums);
    },
    store: async (req, res) => {
        try {
            let { title, artist, coverImage, songs, releaseDate } = req.body;
            let album = await Album.create({ title, artist, coverImage, songs, releaseDate });
            return res.status(201).json(album);
        } catch (error) {
            return res.status(400).json({ message: 'Error saving album', error });
        }
    },
    show: async (req, res) => {
        let id = req.params.id;
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ msg: "album not found in database" });
            }
            let album = await Album.findById(id).populate('artist').populate('songs');
            if (!album) {
                return res.status(404).json({ msg: "album not found" });
            }
            return res.json(album);
        } catch (error) {
            return res.status(500).json({ msg: "internal server error" });
        }
    },
    update: async (req, res) => {
        let id = req.params.id;
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ msg: "album not found in database" });
            }
            let album = await Album.findByIdAndUpdate(id, { ...req.body }, { new: true });
            if (!album) {
                return res.status(404).json({ msg: "album not found" });
            }
            return res.json(album);
        } catch (error) {
            return res.status(500).json({ msg: "internal server error" });
        }
    },
    delete: async (req, res) => {
        let id = req.params.id;
        try {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ msg: "album not found in database" });
            }
            let album = await Album.findByIdAndDelete(id);
            if (!album) {
                return res.status(404).json({ msg: "album not found" });
            }
            return res.json(album);
        } catch (error) {
            return res.status(500).json({ msg: "internal server error" });
        }
    },
    upload: async (req, res) => {
        console.log('upload album');
        res.json({ msg: 'upload endpoint for album' });
    }
}

module.exports = AlbumController;