import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface ProductImageGalleryProps {
  images: string[];
  name: string;
  videoUrl?: string;
}

export const ProductImageGallery = ({ images, name, videoUrl }: ProductImageGalleryProps) => {
  const [index, setIndex] = useState(0);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const media = [
    ...(videoUrl ? [{ type: 'video', url: videoUrl }] : []),
    ...images.map(img => ({ type: 'image', url: img }))
  ];

  if (media.length === 0) {
    return <img src="https://images.unsplash.com/photo-1548330032-28e6a09cb4be?auto=format&fit=crop&q=80&w=800" alt={name} className="w-full h-full object-cover" loading="lazy" />;
  }

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % media.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || media[index].type !== 'image') return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const renderVideo = (url: string) => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.includes('v=') ? url.split('v=')[1]?.split('&')[0] : url.split('/').pop();
      return (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=0&mute=1&loop=1&playlist=${videoId}`}
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      );
    }
    return (
      <video
        src={url}
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      />
    );
  };

  return (
    <div className="w-full h-full relative group/gallery overflow-hidden cursor-crosshair" ref={containerRef}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="w-full h-full"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsZooming(true)}
          onMouseLeave={() => setIsZooming(false)}
        >
          {media[index].type === 'image' ? (
            <div className="relative w-full h-full overflow-hidden">
              <motion.img 
                src={media[index].url} 
                alt={name} 
                className="w-full h-full object-cover transition-transform duration-200"
                style={{
                  transform: isZooming ? 'scale(2)' : 'scale(1)',
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
                }}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          ) : (
            renderVideo(media[index].url)
          )}
        </motion.div>
      </AnimatePresence>
      
      {media.length > 1 && (
        <>
          <button 
            onClick={prev}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-md text-white rounded-full opacity-0 group-hover/gallery:opacity-100 transition-all hover:bg-white/40 shadow-xl"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={next}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-md text-white rounded-full opacity-0 group-hover/gallery:opacity-100 transition-all hover:bg-white/40 shadow-xl"
          >
            <ChevronRight size={20} />
          </button>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {media.map((item, i) => (
              <div 
                key={i} 
                onClick={(e) => { e.stopPropagation(); setIndex(i); }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center ${index === i ? 'bg-white w-8' : 'bg-white/40 w-2 hover:bg-white/60'}`}
              >
                {item.type === 'video' && <Play size={8} className="text-white fill-white" />}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
