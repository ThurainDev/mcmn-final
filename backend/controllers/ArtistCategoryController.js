const ArtistCategory = require('../models/ArtistCategory');

const ArtistCategoryController = {
    index: async (req, res)=>{
        let categories = await ArtistCategory.find();
        return res.json(categories);
    },
    store : async(req, res)=>{
        let {name} = req.body;
        let category = await ArtistCategory.create({name});
        return res.json(category);
    }
}

module.exports = ArtistCategoryController;