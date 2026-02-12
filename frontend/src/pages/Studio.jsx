import { useState, useCallback } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';
import FileDropzone from '../components/FileDropzone';
import ControlPanel from '../components/ControlPanel';
import PreviewCanvas from '../components/PreviewCanvas';
import ExportBar from '../components/ExportBar';
import HelpTips from '../components/HelpTips';

const Studio = () => {
  const [uploadedImages, setUploadedImages] = useState([]);
  const [settings, setSettings] = useState({
    layoutMode: 'auto',
    spacing: 8,
    cornerRadius: 12,
    ratio: '1:1',
    customWidth: 1080,
    customHeight: 1080,
    backgroundColor: '#FFFFFF',
    gridColumns: 3,
  });
  const [exportSuccess, setExportSuccess] = useState(false);

  const handleFilesSelected = useCallback((files) => {
    // TODO: connect API endpoint /api/uploads [POST]
    const newImages = files.map((file, index) => {
      const img = new Image();
      const preview = URL.createObjectURL(file);
      img.src = preview;
      
      return {
        id: `img-${Date.now()}-${index}`,
        name: file.name,
        preview,
        file,
        aspectRatio: 1, // Default, will be updated
      };
    });

    // Update aspect ratios after images load
    newImages.forEach((imgData) => {
      const img = new Image();
      img.onload = () => {
        setUploadedImages((prev) =>
          prev.map((i) =>
            i.id === imgData.id ? { ...i, aspectRatio: img.width / img.height } : i
          )
        );
      };
      img.src = imgData.preview;
    });

    setUploadedImages((prev) => [...prev, ...newImages]);
  }, []);

  const handleRemoveImage = useCallback((id) => {
    // TODO: connect API endpoint /api/uploads/:id [DELETE]
    setUploadedImages((prev) => {
      const imageToRemove = prev.find((img) => img.id === id);
      if (imageToRemove?.preview) {
        URL.revokeObjectURL(imageToRemove.preview);
      }
      return prev.filter((img) => img.id !== id);
    });
  }, []);

  const handleReorderImages = useCallback((sourceIndex, targetIndex) => {
    setUploadedImages((prev) => {
      const newImages = [...prev];
      const [removed] = newImages.splice(sourceIndex, 1);
      newImages.splice(targetIndex, 0, removed);
      return newImages;
    });
  }, []);

  const handleSettingsChange = useCallback((newSettings) => {
    // TODO: connect API endpoint /api/collages/layout [POST]
    setSettings(newSettings);
  }, []);

  const handleExport = useCallback((exportOptions) => {
    // TODO: connect API endpoint /api/collages/export [POST]
    console.log('Exporting with options:', exportOptions, settings);
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  }, [settings]);

  const handleClearAll = () => {
    uploadedImages.forEach((img) => {
      if (img.preview) {
        URL.revokeObjectURL(img.preview);
      }
    });
    setUploadedImages([]);
  };

  const handleLoadSample = () => {
    // Load sample images for demo
    const sampleImages = [
      { id: 'sample-1', name: 'Nature 1', preview: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&auto=format', aspectRatio: 1.5 },
      { id: 'sample-2', name: 'Nature 2', preview: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop&auto=format', aspectRatio: 1.5 },
      { id: 'sample-3', name: 'Travel 1', preview: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop&auto=format', aspectRatio: 1.5 },
      { id: 'sample-4', name: 'Travel 2', preview: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&h=400&fit=crop&auto=format', aspectRatio: 1.5 },
      { id: 'sample-5', name: 'Art 1', preview: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=600&fit=crop&auto=format', aspectRatio: 1 },
      { id: 'sample-6', name: 'Photography', preview: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=600&fit=crop&auto=format', aspectRatio: 0.67 },
    ];
    setUploadedImages(sampleImages);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />

      {/* Main Content */}
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <Icon name="Sparkles" className="w-6 h-6 text-white" />
                  </div>
                  Collage Studio
                </h1>
                <p className="text-slate-600 dark:text-slate-400 mt-2">
                  Upload, arrange, and export beautiful photo collages
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleLoadSample}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-white/80 dark:hover:bg-slate-800/60 transition-all duration-300"
                >
                  <Icon name="Images" className="w-4 h-4" />
                  Load Samples
                </button>
                {uploadedImages.length > 0 && (
                  <button
                    onClick={handleClearAll}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-200/30 dark:border-red-700/30 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-500/20 transition-all duration-300"
                  >
                    <Icon name="Trash2" className="w-4 h-4" />
                    Clear All
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Export Success Toast */}
          {exportSuccess && (
            <div className="fixed top-24 right-4 z-50 flex items-center gap-3 px-5 py-3 rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 animate-pulse">
              <Icon name="CheckCircle" className="w-5 h-5" />
              <span className="font-medium">Collage exported successfully!</span>
            </div>
          )}

          {/* Main Grid Layout */}
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left Sidebar - Upload & Controls */}
            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              {/* Uploader */}
              <div className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Icon name="Upload" className="w-5 h-5 text-indigo-500" />
                  <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Upload Images</h2>
                </div>
                <FileDropzone
                  onFilesSelected={handleFilesSelected}
                  uploadedImages={uploadedImages}
                  onRemoveImage={handleRemoveImage}
                  onReorderImages={handleReorderImages}
                />
              </div>

              {/* Control Panel */}
              <ControlPanel settings={settings} onSettingsChange={handleSettingsChange} />

              {/* Help Tips */}
              <HelpTips />
            </div>

            {/* Center - Preview Canvas */}
            <div className="lg:col-span-5 xl:col-span-6">
              <div className="sticky top-28">
                <PreviewCanvas images={uploadedImages} settings={settings} />

                {/* Quick Stats */}
                {uploadedImages.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 p-3 text-center">
                      <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                        {uploadedImages.length}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Images</div>
                    </div>
                    <div className="rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 p-3 text-center">
                      <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                        {settings.ratio === 'custom'
                          ? `${settings.customWidth}×${settings.customHeight}`
                          : settings.ratio}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Ratio</div>
                    </div>
                    <div className="rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 p-3 text-center">
                      <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 capitalize">
                        {settings.layoutMode}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Layout</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar - Export */}
            <div className="lg:col-span-3 xl:col-span-3 space-y-6">
              <ExportBar images={uploadedImages} settings={settings} onExport={handleExport} />

              {/* Quick Actions */}
              <div className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl p-4">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
                  <Icon name="Zap" className="w-4 h-4 text-amber-500" />
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleSettingsChange({ ...settings, layoutMode: 'auto' })}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/50 hover:bg-indigo-500/10 dark:hover:bg-indigo-500/10 text-slate-700 dark:text-slate-300 text-sm transition-all duration-300"
                  >
                    <Icon name="Wand2" className="w-4 h-4 text-indigo-500" />
                    Auto Arrange
                  </button>
                  <button
                    onClick={() => handleSettingsChange({ ...settings, spacing: 0 })}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/50 hover:bg-indigo-500/10 dark:hover:bg-indigo-500/10 text-slate-700 dark:text-slate-300 text-sm transition-all duration-300"
                  >
                    <Icon name="Grid3x3" className="w-4 h-4 text-cyan-500" />
                    Remove Gaps
                  </button>
                  <button
                    onClick={() => handleSettingsChange({ ...settings, cornerRadius: 0 })}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/50 hover:bg-indigo-500/10 dark:hover:bg-indigo-500/10 text-slate-700 dark:text-slate-300 text-sm transition-all duration-300"
                  >
                    <Icon name="Square" className="w-4 h-4 text-emerald-500" />
                    Sharp Corners
                  </button>
                </div>
              </div>

              {/* Preset Templates */}
              <div className="rounded-2xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 dark:from-indigo-500/5 dark:to-cyan-500/5 backdrop-blur-xl border border-indigo-200/30 dark:border-indigo-700/20 shadow-xl p-4">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
                  <Icon name="LayoutTemplate" className="w-4 h-4 text-indigo-500" />
                  Quick Presets
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'Instagram', ratio: '1:1', icon: 'Instagram' },
                    { name: 'YouTube', ratio: '16:9', icon: 'Youtube' },
                    { name: 'Story', ratio: '9:16', icon: 'Smartphone' },
                    { name: 'Print', ratio: '4:3', icon: 'Printer' },
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => handleSettingsChange({ ...settings, ratio: preset.ratio })}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 ${
                        settings.ratio === preset.ratio
                          ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                          : 'bg-white/50 dark:bg-slate-800/30 text-slate-600 dark:text-slate-400 hover:bg-white/80 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <Icon name={preset.icon} className="w-5 h-5" />
                      <span className="text-xs font-medium">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Studio;