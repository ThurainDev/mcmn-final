const SongCategory = require('../models/SongCategory');

const SongCategoryController = {
    index: async (req, res)=>{
        let categories = await SongCategory.find();
        return res.json(categories);
    },
    store : async(req, res)=>{
        let {name} = req.body;
        let category = await SongCategory.create({name});
        return res.json(category);
    }
}

module.exports = SongCategoryController;