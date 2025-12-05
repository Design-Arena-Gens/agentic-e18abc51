'use client';

import { useState } from 'react';
import { ImageIcon, Loader2, Download } from 'lucide-react';

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState('1024x1024');
  const [style, setStyle] = useState('realistic');
  const [generating, setGenerating] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setGenerating(true);

    // Simulate AI image generation
    setTimeout(() => {
      const mockImages = [
        `https://via.placeholder.com/512/8B5CF6/FFFFFF?text=${encodeURIComponent(prompt.slice(0, 20))}`,
        `https://via.placeholder.com/512/EC4899/FFFFFF?text=${encodeURIComponent('AI+Generated')}`,
        `https://via.placeholder.com/512/6366F1/FFFFFF?text=${encodeURIComponent('Image')}`,
        `https://via.placeholder.com/512/F59E0B/FFFFFF?text=${encodeURIComponent('Art')}`,
      ];
      setImages(mockImages);
      setGenerating(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Image Generator</h2>
        <p className="text-gray-400">Create beautiful images from text descriptions</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Image Description
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the image you want to create... (e.g., 'A futuristic city at night with neon lights')"
            className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 min-h-[120px]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Size
            </label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="512x512">512 × 512</option>
              <option value="1024x1024">1024 × 1024</option>
              <option value="1024x1792">1024 × 1792 (Portrait)</option>
              <option value="1792x1024">1792 × 1024 (Landscape)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Style
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="realistic">Realistic</option>
              <option value="digital-art">Digital Art</option>
              <option value="oil-painting">Oil Painting</option>
              <option value="anime">Anime</option>
              <option value="3d-render">3D Render</option>
              <option value="photographic">Photographic</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || generating}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
        >
          {generating ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Generating Images...
            </>
          ) : (
            <>
              <ImageIcon size={20} />
              Generate Images
            </>
          )}
        </button>
      </div>

      {images.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Generated Images</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {images.map((img, idx) => (
              <div key={idx} className="bg-gray-900/50 rounded-lg border border-purple-500/30 overflow-hidden group">
                <div className="aspect-square bg-gray-800 flex items-center justify-center">
                  <img src={img} alt={`Generated ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 flex justify-between items-center">
                  <span className="text-sm text-gray-400">Image {idx + 1}</span>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm transition-colors">
                    <Download size={14} />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
