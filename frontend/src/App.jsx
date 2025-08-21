import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SongCollectionSection from './components/song/section/Song-Collection-Section';
import SongLyricsSection from './components/song/section/Song-Lyrics-Section';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/songs" element={<SongCollectionSection />} />
        <Route path="/song-lyrics/:id" element={<SongLyricsSection />} />
      </Routes>
    </Router>
  );
}

export default App; 