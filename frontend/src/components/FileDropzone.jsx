import { useState, useRef, useCallback } from 'react';
import Icon from './Icon';

const FileDropzone = ({ onFilesSelected, uploadedImages, onRemoveImage, onReorderImages }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const simulateUpload = (files) => {
    const newProgress = {};
    files.forEach((file) => {
      newProgress[file.name] = 0;
    });
    setUploadProgress((prev) => ({ ...prev, ...newProgress }));

    files.forEach((file) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
        }
        setUploadProgress((prev) => ({ ...prev, [file.name]: Math.min(progress, 100) }));
      }, 200);
    });
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith('image/')
    );
    if (files.length > 0) {
      simulateUpload(files);
      onFilesSelected(files);
    }
  }, [onFilesSelected]);

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files).filter((file) =>
      file.type.startsWith('image/')
    );
    if (files.length > 0) {
      simulateUpload(files);
      onFilesSelected(files);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleThumbnailDrop = (e, targetIndex) => {
    e.preventDefault();
    const sourceIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
    if (sourceIndex !== targetIndex) {
      onReorderImages(sourceIndex, targetIndex);
    }
  };

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        onClick={handleClick}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-8 text-center ${
          isDragging
            ? 'border-indigo-500 bg-indigo-500/10'
            : 'border-slate-300 dark:border-slate-600 bg-white/40 dark:bg-slate-800/40 hover:border-indigo-400 hover:bg-indigo-500/5'
        } backdrop-blur-xl`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
        />
        <div className="flex flex-col items-center gap-3">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
            isDragging ? 'bg-indigo-500 scale-110' : 'bg-gradient-to-br from-indigo-500 to-cyan-500'
          }`}>
            <Icon name="Upload" className="w-8 h-8 text-white" />
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-800 dark:text-white">
              {isDragging ? 'Drop images here' : 'Drag & drop images'}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              or click to browse • JPG, PNG, WebP
            </p>
          </div>
        </div>
      </div>

      {/* Thumbnails Grid */}
      {uploadedImages.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {uploadedImages.length} image{uploadedImages.length !== 1 ? 's' : ''} uploaded
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Drag to reorder
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {uploadedImages.map((image, index) => (
              <div
                key={image.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleThumbnailDrop(e, index)}
                className="relative group aspect-square rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-700 cursor-move"
              >
                <img
                  src={image.preview}
                  alt={image.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/200x200/1a1a2e/eaeaea?text=Image';
                  }}
                />
                {uploadProgress[image.name] !== undefined && uploadProgress[image.name] < 100 && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="w-3/4 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 transition-all duration-200"
                        style={{ width: `${uploadProgress[image.name]}%` }}
                      />
                    </div>
                  </div>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveImage(image.id);
                  }}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500/90 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center hover:bg-red-600"
                >
                  <Icon name="X" className="w-3.5 h-3.5" />
                </button>
                <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-xs font-medium">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileDropzone;