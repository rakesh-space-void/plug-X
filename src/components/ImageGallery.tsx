import React, { useState } from 'react';

interface ImageGalleryProps {
  images: string[];
  mainImage?: string;
  name?: string;
  className?: string;
  style?: React.CSSProperties;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images = [], mainImage, name, className, style }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Combine mainImage and images array, ensuring uniqueness
  const allImages = Array.from(new Set([mainImage, ...images])).filter(Boolean) as string[];
  
  if (allImages.length === 0) return null;

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <>
      <div 
        className={`image-gallery-trigger ${className || ''}`}
        onClick={() => openModal(0)}
        style={{ 
          position: 'relative', 
          cursor: 'pointer', 
          overflow: 'hidden',
          borderRadius: 'var(--radius-md)',
          ...style 
        }}
      >
        <img 
          src={allImages[0]} 
          alt={name || 'Gallery'} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div style={{ 
          position: 'absolute', top: '0.5rem', right: '0.5rem', 
          background: 'rgba(0,0,0,0.5)', borderRadius: '50%', padding: '0.25rem',
          color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          {/* Maximize Icon SVG */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
        </div>
        {allImages.length > 1 && (
          <div style={{ 
            position: 'absolute', bottom: '0.5rem', right: '0.5rem', 
            background: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: '12px',
            color: 'white', fontSize: '0.75rem', fontWeight: 600
          }}>
            1/{allImages.length}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div 
          onClick={closeModal}
          style={{ 
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
            background: 'rgba(0,0,0,0.95)', zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '2rem', animation: 'fadeIn 0.2s ease'
          }}
        >
          <button 
            onClick={closeModal}
            style={{ 
              position: 'absolute', top: '1rem', right: '1rem', 
              background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', 
              cursor: 'pointer', padding: '0.5rem', borderRadius: '50%',
              zIndex: 10001, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            {/* Close Icon SVG */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          {allImages.length > 1 && (
            <>
              <button 
                onClick={prevImage}
                style={{ 
                  position: 'absolute', left: '1rem', 
                  top: '50%', transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.1)', border: 'none', 
                  color: 'white', cursor: 'pointer', padding: '1rem',
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 10000
                }}
              >
                {/* ChevronLeft Icon SVG */}
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button 
                onClick={nextImage}
                style={{ 
                  position: 'absolute', right: '1rem', 
                  top: '50%', transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.1)', border: 'none', 
                  color: 'white', cursor: 'pointer', padding: '1rem',
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 10000
                }}
              >
                {/* ChevronRight Icon SVG */}
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </>
          )}

          <div 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '90vw', maxHeight: '80vh', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}
          >
            <img 
              src={allImages[currentIndex]} 
              alt={`${name} - ${currentIndex + 1}`}
              style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 'var(--radius-lg)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
            />
            <div style={{ color: 'white', textAlign: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{name}</h3>
              {allImages.length > 1 && (
                <p style={{ margin: '0.5rem 0 0 0', opacity: 0.7 }}>
                  Image {currentIndex + 1} of {allImages.length}
                </p>
              )}
            </div>
            
            {/* Thumbnails in modal */}
            {allImages.length > 1 && (
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', overflowX: 'auto', padding: '0.5rem', maxWidth: '80vw' }}>
                {allImages.map((img, idx) => (
                  <img 
                    key={idx}
                    src={img}
                    onClick={() => setCurrentIndex(idx)}
                    alt={`Thumb ${idx}`}
                    style={{ 
                      width: '60px', height: '60px', objectFit: 'cover', cursor: 'pointer', 
                      borderRadius: '4px', border: currentIndex === idx ? '2px solid var(--primary)' : '2px solid transparent',
                      opacity: currentIndex === idx ? 1 : 0.5, transition: 'all 0.2s'
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </>
  );
};

export default ImageGallery;
