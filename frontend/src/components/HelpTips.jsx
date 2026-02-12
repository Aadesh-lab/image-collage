import { useState } from 'react';
import Icon from './Icon';

const HelpTips = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const tips = [
    {
      icon: 'Image',
      title: 'Best Image Quality',
      description: 'Use high-resolution images (at least 1000px) for the sharpest results.',
    },
    {
      icon: 'Ratio',
      title: 'Aspect Ratio Tips',
      description: '1:1 for Instagram, 16:9 for YouTube, 9:16 for Stories and TikTok.',
    },
    {
      icon: 'Layers',
      title: 'Image Order',
      description: 'Drag thumbnails to reorder. First images get priority placement.',
    },
    {
      icon: 'Wand2',
      title: 'Auto Mode',
      description: 'Let our AI choose the best layout based on your image dimensions.',
    },
    {
      icon: 'Download',
      title: 'Export Quality',
      description: 'Use 2x or higher scale for print. 1x is great for web and social.',
    },
  ];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 dark:from-amber-500/5 dark:to-orange-500/5 backdrop-blur-xl border border-amber-200/30 dark:border-amber-700/20 shadow-xl overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/30 dark:hover:bg-slate-800/30 transition-colors duration-300"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <Icon name="Lightbulb" className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <span className="text-sm font-semibold text-slate-800 dark:text-white">Tips for Best Results</span>
        </div>
        <Icon
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
          className="w-5 h-5 text-slate-500 dark:text-slate-400 transition-transform duration-300"
        />
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-3">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="flex gap-3 p-3 rounded-xl bg-white/50 dark:bg-slate-800/30 border border-white/30 dark:border-slate-700/20"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                <Icon name={tip.icon} className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-white">{tip.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{tip.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HelpTips;