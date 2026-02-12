import { useState } from 'react';
import Icon from './Icon';

const ExportBar = ({ images, settings, onExport }) => {
  const [exportFormat, setExportFormat] = useState('png');
  const [exportScale, setExportScale] = useState(2);
  const [isExporting, setIsExporting] = useState(false);

  const formats = [
    { id: 'png', label: 'PNG', quality: 'Lossless' },
    { id: 'jpeg', label: 'JPEG', quality: 'Compressed' },
    { id: 'webp', label: 'WebP', quality: 'Modern' },
  ];

  const scales = [
    { value: 1, label: '1x', desc: 'Standard' },
    { value: 2, label: '2x', desc: 'HD' },
    { value: 3, label: '3x', desc: 'Ultra' },
    { value: 4, label: '4x', desc: 'Max' },
  ];

  const getEstimatedSize = () => {
    const baseSize = images.length * 0.5; // ~0.5MB per image base
    const scaleMultiplier = Math.pow(exportScale, 2);
    const formatMultiplier = exportFormat === 'png' ? 1.5 : exportFormat === 'jpeg' ? 0.6 : 0.5;
    const estimated = baseSize * scaleMultiplier * formatMultiplier;
    return estimated < 1 ? `${Math.round(estimated * 1024)} KB` : `${estimated.toFixed(1)} MB`;
  };

  const handleExport = async () => {
    if (images.length === 0) return;
    setIsExporting(true);
    
    // TODO: connect API endpoint /api/collages/export [POST]
    // Simulating export delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    onExport({ format: exportFormat, scale: exportScale });
    setIsExporting(false);
  };

  return (
    <div className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Download" className="w-5 h-5 text-emerald-500" />
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Export Options</h3>
      </div>

      <div className="space-y-4">
        {/* Format Selection */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Format</label>
          <div className="grid grid-cols-3 gap-2">
            {formats.map((format) => (
              <button
                key={format.id}
                onClick={() => setExportFormat(format.id)}
                className={`px-3 py-2 rounded-xl text-center transition-all duration-300 ${
                  exportFormat === format.id
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                    : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span className="text-sm font-medium block">{format.label}</span>
                <span className="text-xs opacity-70">{format.quality}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scale Selection */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Resolution Scale</label>
          <div className="grid grid-cols-4 gap-2">
            {scales.map((scale) => (
              <button
                key={scale.value}
                onClick={() => setExportScale(scale.value)}
                className={`px-2 py-2 rounded-xl text-center transition-all duration-300 ${
                  exportScale === scale.value
                    ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/30'
                    : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span className="text-sm font-bold block">{scale.label}</span>
                <span className="text-xs opacity-70">{scale.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Estimated Size */}
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700/50">
          <span className="text-xs text-slate-600 dark:text-slate-400">Estimated Size</span>
          <span className="text-sm font-semibold text-slate-800 dark:text-white">
            {images.length > 0 ? getEstimatedSize() : '--'}
          </span>
        </div>

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={images.length === 0 || isExporting}
          className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            images.length === 0
              ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
              : isExporting
              ? 'bg-emerald-500/50 text-white cursor-wait'
              : 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isExporting ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Exporting...</span>
            </>
          ) : (
            <>
              <Icon name="Download" className="w-5 h-5" />
              <span>Export Collage</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ExportBar;