import { useState } from 'react';
import Icon from './Icon';

const ControlPanel = ({ settings, onSettingsChange }) => {
  const [activeSection, setActiveSection] = useState('layout');

  const layoutModes = [
    { id: 'auto', label: 'Auto', icon: 'Wand2' },
    { id: 'grid', label: 'Grid', icon: 'LayoutGrid' },
    { id: 'masonry', label: 'Masonry', icon: 'Columns3' },
  ];

  const ratioPresets = [
    { id: '1:1', label: '1:1', width: 1, height: 1 },
    { id: '4:3', label: '4:3', width: 4, height: 3 },
    { id: '16:9', label: '16:9', width: 16, height: 9 },
    { id: '9:16', label: '9:16', width: 9, height: 16 },
    { id: 'custom', label: 'Custom', width: null, height: null },
  ];

  const sections = [
    { id: 'layout', label: 'Layout', icon: 'Layout' },
    { id: 'spacing', label: 'Spacing', icon: 'Space' },
    { id: 'background', label: 'Background', icon: 'Palette' },
  ];

  const handleChange = (key, value) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl overflow-hidden">
      {/* Section Tabs */}
      <div className="flex border-b border-slate-200/50 dark:border-slate-700/50">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-300 ${
              activeSection === section.id
                ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-700/30'
            }`}
          >
            <Icon name={section.icon} className="w-4 h-4" />
            <span className="hidden sm:inline">{section.label}</span>
          </button>
        ))}
      </div>

      {/* Section Content */}
      <div className="p-4 space-y-5">
        {activeSection === 'layout' && (
          <>
            {/* Layout Mode */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Layout Mode
              </label>
              <div className="grid grid-cols-3 gap-2">
                {layoutModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => handleChange('layoutMode', mode.id)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all duration-300 ${
                      settings.layoutMode === mode.id
                        ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                        : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon name={mode.icon} className="w-5 h-5" />
                    <span className="text-xs font-medium">{mode.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Grid Columns (only for grid mode) */}
            {settings.layoutMode === 'grid' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Columns
                  </label>
                  <span className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold">
                    {settings.gridColumns}
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={settings.gridColumns}
                  onChange={(e) => handleChange('gridColumns', parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            )}

            {/* Aspect Ratio */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Canvas Ratio
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {ratioPresets.map((ratio) => (
                  <button
                    key={ratio.id}
                    onClick={() => handleChange('ratio', ratio.id)}
                    className={`px-2 py-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                      settings.ratio === ratio.id
                        ? 'bg-indigo-500 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {ratio.label}
                  </button>
                ))}
              </div>
              {settings.ratio === 'custom' && (
                <div className="flex gap-2 mt-2">
                  <input
                    type="number"
                    placeholder="W"
                    value={settings.customWidth || ''}
                    onChange={(e) => handleChange('customWidth', parseInt(e.target.value, 10) || 0)}
                    className="flex-1 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <span className="flex items-center text-slate-400">:</span>
                  <input
                    type="number"
                    placeholder="H"
                    value={settings.customHeight || ''}
                    onChange={(e) => handleChange('customHeight', parseInt(e.target.value, 10) || 0)}
                    className="flex-1 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}
            </div>
          </>
        )}

        {activeSection === 'spacing' && (
          <>
            {/* Spacing Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Gap Spacing
                </label>
                <span className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold">
                  {settings.spacing}px
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="32"
                value={settings.spacing}
                onChange={(e) => handleChange('spacing', parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Corner Radius */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Corner Radius
                </label>
                <span className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold">
                  {settings.cornerRadius}px
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="32"
                value={settings.cornerRadius}
                onChange={(e) => handleChange('cornerRadius', parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          </>
        )}

        {activeSection === 'background' && (
          <>
            {/* Background Color */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Background Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.backgroundColor}
                  onChange={(e) => handleChange('backgroundColor', e.target.value)}
                  className="w-12 h-12 rounded-xl cursor-pointer border-2 border-slate-200 dark:border-slate-600"
                />
                <input
                  type="text"
                  value={settings.backgroundColor}
                  onChange={(e) => handleChange('backgroundColor', e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex gap-2 mt-2">
                {['#FFFFFF', '#000000', '#F3F4F6', '#1F2937', '#6366F1', '#0EA5E9'].map((color) => (
                  <button
                    key={color}
                    onClick={() => handleChange('backgroundColor', color)}
                    className={`w-8 h-8 rounded-lg border-2 transition-all duration-200 ${
                      settings.backgroundColor === color
                        ? 'border-indigo-500 scale-110'
                        : 'border-slate-200 dark:border-slate-600 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;