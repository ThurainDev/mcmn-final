import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

function SongLyricsPage() {
  const [activeTab, setActiveTab] = useState('lyrics');
  const [versionTab, setVersionTab] = useState('original');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    platforms: [],
  });

  const handleCheckbox = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      platforms: checked
        ? [...prev.platforms, value]
        : prev.platforms.filter((p) => p !== value),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Your request has been submitted!');
  };

  const lyricsContent = (
    <div className="mt-16 scroll-animate opacity-0 translate-y-10">
      <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
        <h3 className="text-xl font-semibold text-[#E6D28C]">VERSE 1</h3>
        <p className="mt-2 text-[#E6D28C]">ငိုကြွေးတဲ့အသံတွေကို</p>
        <p className="mt-2 text-[#E6D28C]">သခင်ကြားပြီးနားထောင်တယ်..</p>
        <p className="mt-2 text-[#E6D28C]">ကျွန်ုပ်ရဲ့ခံစားချက်များ.. ပူဆွေးမှုများ</p>
        <p className="mt-2 text-[#E6D28C]">သခင်အကောင်းဆုံး နားလည်ပေးတယ်..</p>
        <p className="mt-2 text-[#E6D28C]">ကျခဲ့မျက်ရည်တွေဟာ အချည်းနှီးမဟုတ်ခဲ့ဘူး..</p>
        <p className="mt-2 text-[#E6D28C]">သိပ်သည်းလို့နေ...</p>
        <p className="mt-2 text-[#E6D28C]">နှုတ်ဖြင့်မမြွက်နိုင် ညည်းတွားခြင်းတောင်</p>

        <h3 className="text-xl font-semibold mt-6 text-[#E6D28C]">PRE-CHORUS</h3>
        <p className="mt-2 text-[#E6D28C]">ကျွန်ုပ်ရဲ့ မျက်ရည်ဟာ အထက်ကိုတက်သွားတယ်...</p>
        <p className="mt-2 text-[#E6D28C]">သခင့်ရဲ့ မျက်ရည်ဘူးတော်ထဲ သိမ်းဆည်းကာ ပြည့်လျှံလျက်</p>

        <h3 className="text-xl font-semibold mt-6 text-[#E6D28C]">CHORUS</h3>
        <p className="mt-2 text-[#E6D28C]">အဖြေပြန်လည်ပေး...</p>
        <p className="mt-2 text-[#E6D28C]">ကျွန်ုပ် ဆုတောင်းခြင်းတွေ ဘယ်တော့မှ နောက်မကျဘူး..</p>
        <p className="mt-2 text-[#E6D28C]">သူ အမြဲနားညောင်းနေခဲ့</p>
        <p className="mt-2 text-[#E6D28C]">အဖြေပြန်လည်ပေး...</p>
        <p className="mt-2 text-[#E6D28C]">ကျွန်ုပ်ဆုတောင်းသံတွေ ဘယ်တော့မှ နောက်မကျဘူး..</p>
        <p className="mt-2 text-[#E6D28C]">ကိုယ်တော် အမြဲနားညောင်းမူတယ်...</p>

        <h3 className="text-xl font-semibold mt-6 text-[#E6D28C]">BRIDGE</h3>
        <p className="mt-2 text-[#E6D28C]">အထက်ကိုတက်သော မျက်ရည်တွေ..</p>
        <p className="mt-2 text-[#E6D28C]">အထက်ကိုတက်သော နှလုံးသားတွေ..</p>
        <p className="mt-2 text-[#E6D28C]">အထက်ကိုတက်သော ကျွန်ုပ်ရဲ့စကားသံတွေ..</p>
        <p className="mt-2 text-[#E6D28C]">အထက်ကိုတက်သော မျက်ရည်တွေ..</p>
        <p className="mt-2 text-[#E6D28C]">အထက်ကိုတက်သော နှလုံးသားတွေ..</p>
        <p className="mt-2 text-[#E6D28C]">အထက်ကိုတက်သော ကျွန်ုပ် ဆုတောင်းသံတွေ..</p>
      </div>
    </div>
  );

  const chordsContent = (
    <div className="mt-16 scroll-animate opacity-0 translate-y-10">
      <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
        <h3 className="text-xl font-semibold text-[#E6D28C]">VERSE 1</h3>
        <p className="mt-2 text-[#E6D28C]">C G Am F</p>
        <p className="mt-2 text-[#E6D28C]">C G Am F</p>

        <h3 className="text-xl font-semibold mt-6 text-[#E6D28C]">PRE-CHORUS</h3>
        <p className="mt-2 text-[#E6D28C]">Am F G C</p>

        <h3 className="text-xl font-semibold mt-6 text-[#E6D28C]">CHORUS</h3>
        <p className="mt-2 text-[#E6D28C]">C G Am F</p>
        <p className="mt-2 text-[#E6D28C]">C G Am F</p>

        <h3 className="text-xl font-semibold mt-6 text-[#E6D28C]">BRIDGE</h3>
        <p className="mt-2 text-[#E6D28C]">F G Am C</p>
      </div>
    </div>
  );

  const versionsData = {
    original: [
      "https://www.youtube.com/embed/g86PTC2H_9M?si=AOx4H0NWmRM0n4Cu",
      "https://www.youtube.com/embed/iPU8Amm0IB4?si=RPFdUgNJSzNGCynB",
    ],
    cover: [
      "https://www.youtube.com/embed/H6vQWXwLV-o?si=QQH7xipOYMeXavik",
      "https://www.youtube.com/embed/eBvj67rYrts?si=yw2zeiYKSuQKgkIz",
    ],
    other: [
      "https://www.youtube.com/embed/3B6WLUMrzQk?si=872I68NgNzvbF03_",
    ],
  };

  const renderVersionCarousel = (videos) => (
    <div className="mt-16 scroll-animate opacity-0 translate-y-10">
      <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
        <Swiper
          spaceBetween={20}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 3500 }}
          loop={true}
          modules={[Autoplay]}
          className="mt-6"
        >
          {videos.map((url, index) => (
            <SwiperSlide key={index}>
              <div className="aspect-video w-full bg-black/50 rounded-xl overflow-hidden border border-[#E6D28C]/10">
                <iframe
                  className="w-full h-full"
                  src={url}
                  title={`video-${index}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );

  const coverFormContent = (
    <div className="mt-16 scroll-animate opacity-0 translate-y-10">
      <div className="bg-[#111] p-6 sm:p-8 rounded-3xl border border-[#E6D28C]/10 shadow-[0_0_15px_rgba(230,210,140,0.1)]">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block mb-1 text-[#E6D28C]">Name</label>
              <input
                type="text"
                name="name"
                className="w-full border-b border-[#E6D28C]/30 bg-transparent focus:outline-none text-[#E6D28C]"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block mb-1 text-[#E6D28C]">Email</label>
              <input
                type="email"
                name="email"
                className="w-full border-b border-[#E6D28C]/30 bg-transparent focus:outline-none text-[#E6D28C]"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block mb-1 text-[#E6D28C]">Message</label>
            <textarea
              name="message"
              rows={4}
              className="w-full border border-[#E6D28C]/30 bg-transparent focus:outline-none text-[#E6D28C] rounded-lg p-2"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <div className="mb-6">
            <label className="block mb-1 text-[#E6D28C]">Upload Platform</label>
            <div className="flex flex-wrap gap-6 mt-2">
              {['Facebook', 'Youtube', 'Others'].map((platform) => (
                <label key={platform} className="flex items-center space-x-2 text-[#E6D28C]">
                  <input
                    type="checkbox"
                    value={platform}
                    checked={formData.platforms.includes(platform)}
                    onChange={handleCheckbox}
                    className="accent-[#E6D28C]"
                  />
                  <span>{platform}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-[#E6D28C] text-black rounded-lg hover:bg-[#D4AF37] transition-colors"
            >
              Submit
            </button>
          </div>

          <p className="mt-10 text-center text-xs text-[#E6D28C]/60">
            Direct Contact + 959 111 222 333 &nbsp; mcnm@gmail.com
          </p>
        </form>
      </div>
    </div>
  );

  return (
    <div className="bg-light-bg dark:bg-dark-bg min-h-screen w-full">
      <section className="px-6 py-10 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 mt-20 md:mt-28">
          <p className="text-lg font-mono text-light-text dark:text-dark-text">
            Composer - <span className="font-semibold">Susanna Min</span>
          </p>
          <a
            href="/downloads/lyrics.pdf"
            className="mt-4 sm:mt-0 px-4 py-2 bg-gradient-to-r from-light-accent to-dark-accent text-black rounded-lg hover:shadow-[0_0_15px_rgba(0,0,0,0.2)] transition-all duration-300"
          >
            Lyrics download
          </a>
        </div>

        {/* Main Tabs */}
        <div className="flex flex-wrap gap-4 mb-6 border-b border-light-accent/10 dark:border-dark-accent/10">
          {['lyrics', 'chords', 'versions', 'cover'].map((tab) => (
            <button
              key={tab}
              className={`text-xl font-semibold pb-2 px-4 capitalize ${
                activeTab === tab
                  ? 'border-b-4 border-light-accent dark:border-dark-accent text-light-accent dark:text-dark-accent'
                  : 'text-light-text/50 dark:text-dark-text/50 hover:text-light-accent dark:hover:text-dark-accent'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'lyrics' && lyricsContent}
          {activeTab === 'chords' && chordsContent}
          {activeTab === 'versions' && (
            <>
              {/* Version Tabs */}
              <div className="flex gap-3">
                {['original', 'cover', 'other'].map((type) => (
                  <button
                    key={type}
                    className={`px-4 py-1 rounded-full border text-sm font-mono ${
                      versionTab === type
                        ? 'bg-gradient-to-r from-light-accent to-dark-accent text-black'
                        : 'border-light-accent/30 dark:border-dark-accent/30 text-light-accent dark:text-dark-accent hover:border-light-accent/50 dark:hover:border-dark-accent/50'
                    }`}
                    onClick={() => setVersionTab(type)}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)} Version
                  </button>
                ))}
              </div>
              {renderVersionCarousel(versionsData[versionTab])}
            </>
          )}
          {activeTab === 'cover' && coverFormContent}
        </div>
      </section>
    </div>
  );
}

export default SongLyricsPage;