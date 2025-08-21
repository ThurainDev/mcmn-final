const Artist = require('../models/Artist');
const mongoose = require('mongoose');

const ArtistController = { 
    // get all artists
    index : async (req, res)=>{
        let artists = await Artist.find().populate('role');
        return res.json(artists);
    },
    // upload artist
    store : async (req, res)=>{
        const {name, role, bio} = req.body;
        const artist = await Artist.create({
            name,
            role,
            bio
        })
        return res.json(artist);
    },
    // get artist by id
    show : async (req, res)=>{
        let id = req.params.id;
        try {
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).json({msg:"artist not found in database"});
            }
            let artist = await Artist.findById(id);
            if (!artist) {
                return res.status(404).json({msg:"artist not found"});
            }
            return res.json(artist);
        } catch (error) {
            return res.status(500).json({msg:"internal server error"});
        }
    },
    // upload artist 
    upload : async (req, res)=>{
        res.json({msg:"artists upload hit"});
    },
    // delete artist
    delete : async (req, res)=>{
        let id = req.params.id;
        try {
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).json({msg:"artist not found in database"});
            }
            let artist = await Artist.findByIdAndDelete(id);
            if (!artist) {
                return res.status(404).json({msg:"artist not found"});
            }
            return res.json(artist);
        } catch (error) {
            return res.status(500).json({msg:"internal server error"});
        }
    },
    // update artist
    update : async (req, res)=>{
        let id = req.params.id;
        try {
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).json({msg:"artist not found in database"});
            }
            let artist = await Artist.findByIdAndUpdate(id, {...req.body});
            if (!artist) {
                return res.status(404).json({msg:"artist not found"});
            }
            return res.json(artist);
        } catch (error) {
            return res.status(500).json({msg:"internal server error"});
        }
    },
}

module.exports = ArtistController;