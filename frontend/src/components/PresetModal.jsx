import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from './Icon';

const PresetModal = ({ preset, onClose }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleUsePreset = () => {
    // Navigate to studio with preset params
    const params = new URLSearchParams({
      preset: preset.id,
      ratio: preset.ratio,
      spacing: preset.spacing,
      cornerRadius: preset.cornerRadius,
      layoutMode: preset.layoutMode,
      backgroundColor: preset.backgroundColor,
    });
    navigate(`/studio?${params.toString()}`);
  };

  const getLayoutIcon = (mode) => {
    switch (mode) {
      case 'grid':
        return 'LayoutGrid';
      case 'masonry':
        return 'Columns3';
      case 'auto':
        return 'Wand2';
      default:
        return 'Layout';
    }
  };

  const specs = [
    { label: 'Aspect Ratio', value: preset.ratio, icon: 'Ratio' },
    { label: 'Layout Mode', value: preset.layoutMode, icon: getLayoutIcon(preset.layoutMode) },
    { label: 'Spacing', value: `${preset.spacing}px`, icon: 'Space' },
    { label: 'Corner Radius', value: `${preset.cornerRadius}px`, icon: 'Square' },
    { label: 'Background', value: preset.backgroundColor, icon: 'Palette', isColor: true },
    { label: 'Best For', value: preset.bestFor, icon: 'Target' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition-all duration-300"
        >
          <Icon name="X" className="w-5 h-5" />
        </button>

        {/* Header Image */}
        <div className="relative h-64 overflow-hidden rounded-t-3xl">
          <img
            src={preset.thumbnail}
            alt={preset.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/800x400/1a1a2e/eaeaea?text=${encodeURIComponent(preset.name)}`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
          
          {/* Title Overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            {preset.popular && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-xs font-bold text-white mb-3">
                <Icon name="Star" className="w-3.5 h-3.5" />
                Popular Choice
              </span>
            )}
            <h2 className="text-3xl font-bold text-white mb-2">{preset.name}</h2>
            <p className="text-white/80">{preset.description}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Specifications Grid */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <Icon name="Settings2" className="w-4 h-4 text-indigo-500" />
              Preset Specifications
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/30"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon name={spec.icon} className="w-4 h-4 text-indigo-500" />
                    <span className="text-xs text-slate-500 dark:text-slate-400">{spec.label}</span>
                  </div>
                  {spec.isColor ? (
                    <div className="flex items-center gap-2">
                      <div
                        className="w-5 h-5 rounded border border-slate-300 dark:border-slate-600"
                        style={{ backgroundColor: spec.value }}
                      />
                      <span className="text-sm font-semibold text-slate-800 dark:text-white font-mono">
                        {spec.value}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm font-semibold text-slate-800 dark:text-white capitalize">
                      {spec.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          {preset.useCases && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
                <Icon name="Lightbulb" className="w-4 h-4 text-amber-500" />
                Best Use Cases
              </h3>
              <div className="flex flex-wrap gap-2">
                {preset.useCases.map((useCase, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-medium"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleUsePreset}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <Icon name="Sparkles" className="w-5 h-5" />
              Use in Studio
              <Icon name="ArrowRight" className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresetModal;