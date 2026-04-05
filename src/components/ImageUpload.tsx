import React, { useState, useRef } from 'react';
import { Plus, CheckCircle2, Zap } from 'lucide-react';

interface ImageUploadProps {
  onImagesChange: (images: string[]) => void;
  maxImages?: number;
  label?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImagesChange, maxImages = 3, label = "Upload Images" }) => {
  const [previews, setPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFilesArr = Array.from(files).slice(0, maxImages - previews.length);
    
    newFilesArr.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviews(prev => {
          const next = [...prev, result];
          // Use setTimeout to ensure the parent update doesn't conflict with local state update
          setTimeout(() => onImagesChange(next), 0);
          return next;
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setPreviews(prev => {
      const next = prev.filter((_, i) => i !== index);
      setTimeout(() => onImagesChange(next), 0);
      return next;
    });
  };

  const triggerInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="image-upload-container" style={{ marginBottom: '1.5rem' }}>
      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>{label}</label>
      
      <div 
        onClick={triggerInput}
        style={{ 
          border: '2px dashed rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          padding: '2rem',
          textAlign: 'center',
          cursor: 'pointer',
          background: 'rgba(255, 255, 255, 0.02)',
          transition: 'all 0.2s ease',
          marginBottom: previews.length > 0 ? '1rem' : 0
        }}
        onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'}
        onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
      >
        <input 
          type="file" 
          multiple 
          accept="image/*" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          style={{ display: 'none' }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={24} color="var(--primary)" />
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {previews.length >= maxImages ? "Max images reached" : `Click to upload (max ${maxImages} images)`}
          </p>
        </div>
      </div>

      {previews.length > 0 && (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {previews.map((preview, index) => (
            <div key={index} style={{ position: 'relative', width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button 
                onClick={(e) => { e.stopPropagation(); removeImage(index); }}
                style={{ 
                  position: 'absolute', top: '2px', right: '2px', 
                  background: 'rgba(239, 68, 68, 0.8)', border: 'none', 
                  borderRadius: '50%', color: 'white', cursor: 'pointer',
                  padding: '2px'
                }}
              >
                <CheckCircle2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
