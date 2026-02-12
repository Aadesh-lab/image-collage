import { useMemo } from 'react';
import Icon from './Icon';

const PreviewCanvas = ({ images, settings }) => {
  const getCanvasDimensions = () => {
    const baseSize = 400;
    switch (settings.ratio) {
      case '1:1':
        return { width: baseSize, height: baseSize };
      case '4:3':
        return { width: baseSize, height: baseSize * 0.75 };
      case '16:9':
        return { width: baseSize, height: baseSize * 0.5625 };
      case '9:16':
        return { width: baseSize * 0.5625, height: baseSize };
      case 'custom':
        if (settings.customWidth && settings.customHeight) {
          const ratio = settings.customWidth / settings.customHeight;
          if (ratio > 1) {
            return { width: baseSize, height: baseSize / ratio };
          } else {
            return { width: baseSize * ratio, height: baseSize };
          }
        }
        return { width: baseSize, height: baseSize };
      default:
        return { width: baseSize, height: baseSize };
    }
  };

  const layoutFrames = useMemo(() => {
    if (images.length === 0) return [];

    const { width, height } = getCanvasDimensions();
    const spacing = settings.spacing;
    const cols = settings.layoutMode === 'grid' ? settings.gridColumns : Math.ceil(Math.sqrt(images.length));
    const rows = Math.ceil(images.length / cols);

    const cellWidth = (width - (cols + 1) * spacing) / cols;
    const cellHeight = (height - (rows + 1) * spacing) / rows;

    if (settings.layoutMode === 'masonry') {
      const columnHeights = new Array(cols).fill(spacing);
      return images.map((image, index) => {
        const minColIndex = columnHeights.indexOf(Math.min(...columnHeights));
        const aspectRatio = image.aspectRatio || 1;
        const frameHeight = cellWidth / aspectRatio;
        const frame = {
          x: spacing + minColIndex * (cellWidth + spacing),
          y: columnHeights[minColIndex],
          width: cellWidth,
          height: frameHeight,
          image,
        };
        columnHeights[minColIndex] += frameHeight + spacing;
        return frame;
      });
    } else {
      return images.map((image, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;
        return {
          x: spacing + col * (cellWidth + spacing),
          y: spacing + row * (cellHeight + spacing),
          width: cellWidth,
          height: cellHeight,
          image,
        };
      });
    }
  }, [images, settings]);

  const canvasDimensions = getCanvasDimensions();

  const getMasonryCanvasHeight = () => {
    if (settings.layoutMode !== 'masonry' || layoutFrames.length === 0) {
      return canvasDimensions.height;
    }
    const maxY = Math.max(...layoutFrames.map((f) => f.y + f.height));
    return maxY + settings.spacing;
  };

  const finalHeight = getMasonryCanvasHeight();

  return (
    <div className="rounded-2xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/30 dark:border-slate-700/30 shadow-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white flex items-center gap-2">
          <Icon name="Eye" className="w-4 h-4 text-indigo-500" />
          Live Preview
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {settings.ratio === 'custom' && settings.customWidth && settings.customHeight
            ? `${settings.customWidth}:${settings.customHeight}`
            : settings.ratio}
        </span>
      </div>

      <div className="flex items-center justify-center overflow-hidden rounded-xl bg-[repeating-conic-gradient(#e5e7eb_0%_25%,#ffffff_0%_50%)] dark:bg-[repeating-conic-gradient(#374151_0%_25%,#1f2937_0%_50%)] bg-[length:20px_20px] p-4">
        <div
          className="relative transition-all duration-500 shadow-2xl"
          style={{
            width: canvasDimensions.width,
            height: finalHeight,
            backgroundColor: settings.backgroundColor,
            borderRadius: settings.cornerRadius,
          }}
        >
          {images.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
              <Icon name="ImagePlus" className="w-12 h-12 mb-2 opacity-50" />
              <p className="text-sm">Upload images to preview</p>
            </div>
          ) : (
            layoutFrames.map((frame, index) => (
              <div
                key={frame.image.id}
                className="absolute overflow-hidden transition-all duration-500 shadow-lg"
                style={{
                  left: frame.x,
                  top: frame.y,
                  width: frame.width,
                  height: frame.height,
                  borderRadius: settings.cornerRadius,
                }}
              >
                <img
                  src={frame.image.preview}
                  alt={frame.image.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/300x300/1a1a2e/eaeaea?text=Image';
                  }}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviewCanvas;