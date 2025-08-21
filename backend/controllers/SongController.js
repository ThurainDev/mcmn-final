const Song = require('../models/Song');
const mongoose = require('mongoose');

const SongController = {
    index : async (req, res)=>{
        let songs = await Song.find().populate('composer').populate('category');
        return res.json(songs)
    },
    // insert one song
    // store : async (req, res)=>{
    //     let data = req.body;
    //     let {title, category, composer} = data;
    //     let song = await Song.create({
    //         title,
    //         category,
    //         composer
    //     })
    //     return res.json(song);
    // },
    // },
    store: async (req, res) => {
        try {
          const data = req.body;
          let result;
          if (Array.isArray(data)) {
            // Handling multiple song inserts
            result = await Song.insertMany(data);
          } else {
            // Handling single song insert
            const { title, category, composer } = data;
            result = await Song.create({
              title,
              category,
              composer
            });
          }
          return res.status(201).json(result);
        } catch (error) {
          console.error(error);
          return res.status(400).json({ message: 'Error saving song(s)', error });
        }
    },
    show : async (req, res)=>{
        let id = req.params.id;
        try {
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).json({msg:"song not found in database"});
            }
            let song = await Song.findById(id);
            if(!song){
                return res.status(404).json({msg:"song not found"});
            }
            return res.json(song);
        } catch (error) {
            return res.status(500).json({msg:"internal server error"});
        }
    },
    update : async (req, res)=>{
        let id = req.params.id;
        try {
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).json({msg:"song not found in database"});
            }
            let song = await Song.findByIdAndUpdate(id, {...req.body});
            if(!song){
                return res.status(404).json({msg:"song not found"});
            }
            return res.json(song.title);
        } catch (error) {
            return res.status(500).json({msg:"internal server error"});
        }
    },
    delete : async (req, res)=>{
        let id = req.params.id;
        try {
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).json({msg:"song not found in database"});
            }
            let song = await Song.findByIdAndDelete(id);
            if(!song){
                return res.status(404).json({msg:"song not found"});
            }
            return res.json(song);
        } catch (error) {
            return res.status(500).json({msg:"internal server error"});
        }
    },
    upload : async (req, res)=>{
        console.log('upload a song');
    }
}

module.exports = SongController;