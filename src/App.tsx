import { useRef, useState } from 'react';

const tabs = ['About Me', 'Experiences', 'Recommended'];

const images = [
  '/images/Screenshot 2025-10-26 220825.png',
  '/images/Screenshot 2025-10-26 220825.png',
  '/images/Screenshot 2025-10-26 220825.png',
  '/images/Screenshot 2025-10-26 220825.png',
  '/images/Screenshot 2025-10-26 220825.png',
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Recommended');
  const scrollRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    scrollRef.current?.scrollBy({ left: -220, behavior: 'smooth' });
  };

  const handleNext = () => {
    scrollRef.current?.scrollBy({ left: 220, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start px-8 py-12">
      {/* Left Half (Empty but responsive) */}
      <div className="hidden md:block md:w-1/2" />

      {/* Right Half (Widgets) */}
      <div className="w-full md:w-1/2 space-y-8">
        {/* Widget 1: Tabs + Bio */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex space-x-6 border-b mb-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 text-lg font-medium ${activeTab === tab
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-blue-500'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {(activeTab === 'Recommended' || activeTab === 'About Me') && (
            <div className="text-gray-700 space-y-4 leading-relaxed">
              <p>
                Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.
              </p>
              <p>
                I was born and raised in Albany, NY & have been living in Santa Carla for the past 12 years. My wife Tiffany and my 4 year old twin daughters – Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM.
              </p>
            </div>
          )}
        </div>

        {/* Widget 2: Gallery */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Gallery</h2>
            <div className="flex items-center space-x-2">
              <button className="bg-gray-800 text-white px-4 py-1 rounded hover:bg-gray-700">
                + ADD IMAGE
              </button>
              <button
                onClick={handlePrev}
                className="bg-gray-300 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-400"
              >
                ←
              </button>
              <button
                onClick={handleNext}
                className="bg-gray-300 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-400"
              >
                →
              </button>
            </div>
          </div>

          {/* Carousel */}
          <div
            ref={scrollRef}
            className="flex space-x-4 overflow-x-auto scrollbar-hide"
          >
            {images.map((src, i) => (
              <div
                key={i}
                className="relative group min-w-[200px] h-32 bg-gray-200 rounded overflow-hidden shadow-sm flex items-center justify-center"
              >
                <img src={src} alt={`Image ${i}`} className="object-cover h-full w-full" />

                {/* Hover Popup */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <div className="w-64 h-40 bg-white border border-gray-300 shadow-lg rounded overflow-hidden">
                    <img src={src} alt={`Popup ${i}`} className="object-cover w-full h-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}