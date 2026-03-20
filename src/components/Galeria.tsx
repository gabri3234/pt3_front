"use client";

import { useState } from "react";

const Galeria = ({ images, title }: { images: string[], title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevImage = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (!images || images.length === 0) return <p>No hay imágenes my friend.</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
      <img 
        src={images[currentIndex]} 
        alt={title} 
        style={{ width: "100%", maxWidth: "400px", height: "300px", objectFit: "contain", border: "1px solid #ccc", borderRadius: "8px" }}
      />
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <button 
          onClick={prevImage} 
          disabled={currentIndex === 0}
          style={{ background: 'transparent', border: '1px solid #ccc', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer' }}
        >
          ←
        </button>
        
        <span>
          {currentIndex + 1} de {images.length}
        </span>
        
        <button 
          onClick={nextImage} 
          disabled={currentIndex === images.length - 1}
          style={{ background: 'transparent', border: '1px solid #ccc', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer' }}
        >
          →
        </button>
      </div>
    </div>
  );
};

export default Galeria;