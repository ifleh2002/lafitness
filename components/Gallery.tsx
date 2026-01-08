import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

const PHOTOS = [
  {
    url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
    title: "Personal Training",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1534258936925-c48947387e3b?auto=format&fit=crop&w=800&q=80",
    title: "Spin Classes",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-2"
  },
  {
    url: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=800&q=80",
    title: "Functional Training",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
    title: "Strength Zone",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800&q=80",
    title: "Cardio Deck",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1"
  }
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Life at LA Fitness Newark</h2>
          <p className="text-gray-400">See what awaits you inside our state-of-the-art facility.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {PHOTOS.map((photo, idx) => (
            <GalleryItem key={idx} photo={photo} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryItem = ({ photo }: { photo: typeof PHOTOS[0] }) => {
  const [error, setError] = useState(false);

  return (
    <div 
      className={`relative group overflow-hidden rounded-xl bg-gray-800 ${photo.colSpan} ${photo.rowSpan} transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-orange/10`}
    >
      {!error ? (
        <img 
          src={photo.url} 
          alt={photo.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={() => setError(true)}
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-500 flex-col gap-2">
            <ImageIcon size={32} className="opacity-50" />
            <span className="text-sm">Image Unavailable</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
      <div className="absolute bottom-4 left-4 z-10">
        <span className="text-white font-bold text-lg tracking-wider uppercase border-l-4 border-brand-orange pl-3">
          {photo.title}
        </span>
      </div>
    </div>
  );
};