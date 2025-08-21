import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/Layout";
// pages
import Home from "../pages/Home";
import About from "../pages/About";
import WhatWeProvide from "../pages/What-We-Provide";
import Artist from "../pages/Artist";
import Song from "../pages/Song";
import Organization from "../pages/Organization";
import Contact from "../pages/Contact";
// components
import MusicDistribution from "../components/music-distribution/Music-Distribution";
import CoverSongLicence from "../components/cover-song-licence/Cover-Song-Licence";
import CoverSongCopyrightLicenceTermsOfAgreement from "../components/cover-song-licence/section/Cover-Song-Copyright-Licence-Terms-Of-Agreement";
import ChurchLicence from "../components/church-licence/Church-Licence";
import ChurchCopyrightLicenceTermsOfAgreement from "../components/church-licence/section/Church-Copyright-Licence-Terms-Of-Agreement";
import Artist_Profile from "../components/artist/Artist-Profile";
//
import MusicSchool from "../pages/Music-School";
//
import PrivateLessons from "../pages/music-school/Private-Lessons";
import GroupClasses from "../pages/music-school/Group-Classes";
import OnlineClasses from "../pages/music-school/Online-Classes";
import SummerCamps from "../pages/music-school/Summer-Camps";
// checkout
import PrivateLessonsCheckout from "../pages/music-school/checkout/Private-Lessons-Checkout";
import GroupClassesCheckout from "../pages/music-school/checkout/Group-Classes-Checkout";
import OnlineClassesCheckout from "../pages/music-school/checkout/Online-Classes-Checkout";
import SummerCampsCheckout from "../pages/music-school/checkout/Summer-Camps-Checkout";
// create song
import CreateSong from "../pages/Create-Song";
import Recipient_StepOne from "../pages/create-song/Recipient_StepOne";
import Artist_StepTwo from "../pages/create-song/Artist_StepTwo";
import SongOptions_StepTwo from "../pages/create-song/SongOptions_StepTwo";
import Details_StepThree from "../pages/create-song/Details_StepThree";
import Review from "../pages/create-song/Review";
//
import ErrorPage from "../pages/Error-Page";

//lyrics
import SongLyricsPage from "../components/song/section/Song-Lyrics-Section"
import AlbumListsPage from "../components/song/section/Album-Section"

const router = createBrowserRouter([
  {
    path: "/", // localhost:5173
    element: <Layout />, // Navbar
    children: [
      // pages
      {
        path: "/", // localhost:5173
        element: <Home />, // Home
      },
      {
        path: "/about", // localhost:5173/about
        element: <About />, // About
      },
      {
        path: "/what-we-provide", // localhost:5173/what-we-provide
        element: <WhatWeProvide />, // What We Provide
      },
      {
        path: "/artist", // localhost:5173/artist
        element: <Artist />, // Artist
      },
      {
        path: "/song", // localhost:5173/song
        element: <Song />, // Song
      },
      {
        path: "/organization", // localhost:5173/organizations
        element: <Organization />, // Organizations
      },
      {
        path: "/contact", // localhost:5173/contact
        element: <Contact />, // Contact
      },
      // components
      {
        path: "/music-distribution", // localhost:5173/music-distribution
        element: <MusicDistribution />, // Music Distribution
      },
      {
        path: "/cover-song-copyright-licence", // localhost:5173/cover-song-copyright-licence
        element: <CoverSongLicence />, // Cover Song Copyright Licence
      },
      {
        path: "/cover-song-copyright-licence-terms-of-agreement", // localhost:5173/cover-song-copyright-licence-terms-of-agreement
        element: <CoverSongCopyrightLicenceTermsOfAgreement />, // Cover Song Copyright Licence Terms Of Agreement
      },
      {
        path: "/church-copyright-licence", // localhost:5173/church-copyright-licence
        element: <ChurchLicence />,
      },
      {
        path: "/church-copyright-licence-terms-of-agreement", // localhost:5173/church-copyright-licence-terms-of-agreement
        element: <ChurchCopyrightLicenceTermsOfAgreement />, // Church Copyright Licence Terms Of Agreement
      },
      {
        path: "/artist-profile/susannamin", // localhost:5173/artist-profile
        element: <Artist_Profile />, // Artist Profile
      },
      // Music School
      {
        path: "/music-school", // localhost:5173/music-school
        element: <MusicSchool />, // Music School
      },
      {
        path: "/music-school/private-lessons", // localhost:5173/music-school/private-lessons
        element: <PrivateLessons />, // Private Lessons
      },
      {
        path: "/music-school/group-classes", // localhost:5173/music-school/group-classes
        element: <GroupClasses />, // Group Classes
      },
      {
        path: "/music-school/online-classes", // localhost:5173/music-school/online-classes
        element: <OnlineClasses />, // Online Classes
      },
      {
        path: "/music-school/summer-camps", // localhost:5173/music-school/summer-camps
        element: <SummerCamps />, // Summer Camps
      },
      // Checkout
      {
        path: "/music-school/private-lessons/checkout", // localhost:5173/music-school/private-lessons/checkout
        element: <PrivateLessonsCheckout />, // Private Lessons Checkout
      },
      {
        path: "/music-school/group-classes/checkout", // localhost:5173/music-school/group-classes/checkout
        element: <GroupClassesCheckout />, // Group Classes Checkout
      },
      {
        path: "/music-school/online-classes/checkout", // localhost:5173/music-school/online-classes/checkout
        element: <OnlineClassesCheckout />, // Online Classes Checkout
      },
      {
        path: "/music-school/summer-camps/checkout", // localhost:5173/music-school/summer-camps/checkout
        element: <SummerCampsCheckout />, // Summer Camps Checkout
      },
      // Create Song
      {
        path: "/create-song", // localhost:5173/create-song
        element: <CreateSong />, // Create Song
      },
      {
        path: "/create-song/recipient", // localhost:5173/create-song/recipient
        element: <Recipient_StepOne />, // Recipient
      },
      {
        path: "/create-song/artist", // localhost:5173/create-song/artist
        element: <Artist_StepTwo />, // Artist
      },
      {
        path: "/create-song/song-options", // localhost:5173/create-song/song-options
        element: <SongOptions_StepTwo />, // Song Options
      },
      {
        path: "/create-song/details", // localhost:5173/create-song/details
        element: <Details_StepThree />, // Details
      },
      {
        path: "/create-song/review", // localhost:5173/create-song/review
        element: <Review />, // Review
      },
      {
        path: "*", // localhost:5173/404
        element: <ErrorPage />, // Error Page
      },
      // Song Lyrics
      {
        path: "/song/song-lyrics", // localhost:5173/song-lyrics
        element: <SongLyricsPage />, // Song Lyrics
      },
      {
        path: "/artists/susannamin", // localhost:5173/artist-profile
        element: <Artist_Profile />, // Artist Profile
      },
      {
        path: "/atrists/album",  // localhost:5173/artist-profile/susannamin/album-lists
        element: <AlbumListsPage />, // Album Lists
      },
    ],
  },
]);

export default router;
