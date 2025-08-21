import { Link } from "react-router-dom";
import background from "../../../assets/images/pantine.jpg";

function AlbumListsPage() {
  const credits = [
    { role: "Composer", name: "Susanna Min", link: "/artists/susannamin" },
    { role: "Harmony", name: "Purity", link: "/artists/purity" },
    { role: "Bass", name: "Titus Thway", link: "/musician/titus-thway" },
    {
      role: "Drum & Keyboard",
      name: "Saw David Paul",
      link: "/artists/saw-david-paul",
    },
    { role: "Guitar", name: "Joshua Jiang", link: "/artists/joshua-jiang" },
    {
      role: "Music Arrangement",
      name: "Htun Naung Sint",
      link: "artists/htun-naung-sint",
    },
    { role: "Mixing and Mastering", name: "Hsan Moe Htet", link: "musician/hsan-moe-htet" },
  ];

  const related = [
    {
      image: "/images/song-cover.jpg",
      name: "Song Name",
      artists: "Susanna Min and Mary Thway",
    },
    {
      image: "/images/song-cover.jpg",
      name: "Song Name",
      artists: "Susanna Min and Mary Thway",
    },
    {
      image: "/images/song-cover.jpg",
      name: "Song Name",
      artists: "Susanna Min and Mary Thway",
    },
    {
      image: "/images/song-cover.jpg",
      name: "Song Name",
      artists: "Susanna Min and Mary Thway",
    },
  ];

  return (
    <>
      <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
        {/* Blurred background image container */}
        <div
          className="absolute inset-0 bg-center bg-cover brightness-[0.2]"
          style={{ backgroundImage: `url(${background})` }}
        ></div>

        {/* Overlay Content with sharp borders */}
        <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-10">
          {/* Left: Text */}
          <div className="text-light-text dark:text-dark-text font-mono max-w-md md:max-w-lg">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Pan Tine</h1>
            <p className="text-xl md:text-2xl leading-relaxed">
              New Album Release From <br /> The City Music
            </p>
          </div>

          {/* Right: Album Image */}
          <div className="mt-10 md:mt-0">
            <img
              src={background}
              alt="Album Cover"
              className="w-56 md:w-72 rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Album Details */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Album Info */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-6">
              Album Details
            </h2>
            <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm rounded-xl p-6 border border-light-accent/10 dark:border-dark-accent/10">
              <p className="text-light-text/80 dark:text-dark-text/80 mb-4">
                Release Date: January 1, 2024
              </p>
              <p className="text-light-text/80 dark:text-dark-text/80 mb-4">
                Genre: Christian Worship
              </p>
              <p className="text-light-text/80 dark:text-dark-text/80">
                Description: A collection of worship songs that inspire and uplift.
              </p>
            </div>
          </div>

          {/* Credits */}
          <div>
            <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-6">
              Credits
            </h2>
            <div className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm rounded-xl p-6 border border-light-accent/10 dark:border-dark-accent/10">
              <ul className="space-y-3">
                {credits.map((credit, index) => (
                  <li key={index} className="text-light-text/80 dark:text-dark-text/80">
                    <span className="font-semibold">{credit.role}:</span>{" "}
                    <Link
                      to={credit.link}
                      className="text-light-accent dark:text-dark-accent hover:underline"
                    >
                      {credit.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Albums */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-6">
          Related Albums
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((album, index) => (
            <div
              key={index}
              className="bg-light-bg/50 dark:bg-dark-bg/50 backdrop-blur-sm rounded-xl overflow-hidden border border-light-accent/10 dark:border-dark-accent/10 hover:border-light-accent/20 dark:hover:border-dark-accent/20 transition-all duration-300"
            >
              <img
                src={album.image}
                alt={album.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-light-text dark:text-dark-text mb-1">
                  {album.name}
                </h3>
                <p className="text-light-text/80 dark:text-dark-text/80 text-sm">
                  {album.artists}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default AlbumListsPage;