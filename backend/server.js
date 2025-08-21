const express = require("express");
require('dotenv').config()
const mongoose = require('mongoose');
const app = express();
const ArtistRoutes = require('./routes/artist');
const SongRoutes = require('./routes/Song');
const LyricsRoutes = require('./routes/Lyrics');
const AlbumRoutes = require('./routes/Album');
const SongCategoryRoutes = require('./routes/SongCategory');
const ArtistCategoryRoutes = require('./routes/ArtistCategory');
const mongoURL = "mongodb+srv://thuraindev:712127@thuraindev.ulnnx.mongodb.net/?retryWrites=true&w=majority&appName=ThurainDev"

mongoose.connect(mongoURL).then(() => {
    console.log('Connected!')
    app.listen(process.env.PORT, ()=>{
        console.log('express is running on ' + process.env.PORT);
    })
}
);

app.use(express.json());

app.get('/', (req, res)=>{
    res.json({msg:"hello world"});
})

app.use('/api/artists', ArtistRoutes);
app.use('/api/songs', SongRoutes);
app.use('/api/lyrics', LyricsRoutes)
app.use('/api/albums', AlbumRoutes)
app.use('/api/song-categories', SongCategoryRoutes)
app.use('/api/artist-categories', ArtistCategoryRoutes)

console.log(process.env.PORT);