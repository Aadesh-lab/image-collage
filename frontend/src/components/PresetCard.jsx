import Icon from './Icon';

const PresetCard = ({ preset, onSelect }) => {
  const getAspectRatioClass = (ratio) => {
    switch (ratio) {
      case '1:1':
        return 'aspect-square';
      case '4:3':
        return 'aspect-[4/3]';
      case '16:9':
        return 'aspect-video';
      case '9:16':
        return 'aspect-[9/16]';
      case '3:2':
        return 'aspect-[3/2]';
      default:
        return 'aspect-square';
    }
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

  return (
    <div
      onClick={() => onSelect(preset)}
      className="group relative cursor-pointer rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-lg hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-500 overflow-hidden hover:-translate-y-1"
    >
      {/* Popular Badge */}
      {preset.popular && (
        <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-xs font-bold text-white shadow-lg">
          Popular
        </div>
      )}

      {/* Thumbnail */}
      <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-800">
        <div className={`relative ${getAspectRatioClass(preset.ratio)} max-h-48`}>
          <img
            src={preset.thumbnail}
            alt={preset.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/400x400/1a1a2e/eaeaea?text=${encodeURIComponent(preset.name)}`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
          
          {/* Overlay Info */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-lg bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm text-xs font-bold text-slate-800 dark:text-white">
              {preset.ratio}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-7 h-7 rounded-lg bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm flex items-center justify-center">
                <Icon name={getLayoutIcon(preset.layoutMode)} className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {preset.name}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
          {preset.description}
        </p>

        {/* Quick Stats */}
        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1">
            <Icon name="Space" className="w-3.5 h-3.5" />
            <span>{preset.spacing}px</span>
          </div>
          <div className="flex items-center gap-1">
            <Icon name="Square" className="w-3.5 h-3.5" />
            <span>{preset.cornerRadius}px</span>
          </div>
          <div className="flex items-center gap-1 capitalize">
            <Icon name={getLayoutIcon(preset.layoutMode)} className="w-3.5 h-3.5" />
            <span>{preset.layoutMode}</span>
          </div>
        </div>

        {/* Hover Action */}
        <div className="mt-4 flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <span className="text-sm">View Details</span>
          <Icon name="ArrowRight" className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export default PresetCard;