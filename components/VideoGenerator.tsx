'use client';

import { useState } from 'react';
import { Play, Loader2, Download } from 'lucide-react';

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState('5');
  const [style, setStyle] = useState('realistic');
  const [generating, setGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setGenerating(true);

    // Simulate AI video generation
    setTimeout(() => {
      setVideoUrl('data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAAAM9tZGF0');
      setGenerating(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Video Generator</h2>
        <p className="text-gray-400">Generate stunning videos from text descriptions</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Video Description
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the video you want to create... (e.g., 'A sunset over ocean waves with seagulls flying')"
            className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 min-h-[120px]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Duration (seconds)
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="3">3 seconds</option>
              <option value="5">5 seconds</option>
              <option value="10">10 seconds</option>
              <option value="15">15 seconds</option>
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
              <option value="animated">Animated</option>
              <option value="cinematic">Cinematic</option>
              <option value="anime">Anime</option>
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
              Generating Video...
            </>
          ) : (
            <>
              <Play size={20} />
              Generate Video
            </>
          )}
        </button>
      </div>

      {videoUrl && (
        <div className="mt-8 p-6 bg-gray-900/50 rounded-lg border border-purple-500/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Generated Video</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
              <Download size={16} />
              Download
            </button>
          </div>
          <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Play size={48} className="mx-auto text-purple-400 mb-2" />
              <p className="text-gray-400">Video Preview</p>
              <p className="text-sm text-gray-500 mt-1">{prompt}</p>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-sm text-gray-400">
            <p><span className="font-medium">Duration:</span> {duration} seconds</p>
            <p><span className="font-medium">Style:</span> {style}</p>
          </div>
        </div>
      )}
    </div>
  );
}
