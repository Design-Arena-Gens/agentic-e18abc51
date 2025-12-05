'use client';

import { useState } from 'react';
import { Music, Loader2, Download, Play, Pause } from 'lucide-react';

export default function MusicGenerator() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState('30');
  const [genre, setGenre] = useState('electronic');
  const [mood, setMood] = useState('upbeat');
  const [generating, setGenerating] = useState(false);
  const [tracks, setTracks] = useState<Array<{ title: string; duration: string }>>([]);
  const [playing, setPlaying] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setGenerating(true);

    // Simulate AI music generation
    setTimeout(() => {
      setTracks([
        { title: prompt.slice(0, 30) || 'Untitled Track', duration: duration },
      ]);
      setGenerating(false);
    }, 3000);
  };

  const togglePlay = (idx: number) => {
    setPlaying(playing === idx ? null : idx);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Music Generator</h2>
        <p className="text-gray-400">Generate original music tracks from text descriptions</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Music Description
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the music you want to create... (e.g., 'Uplifting electronic music with piano melody')"
            className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 min-h-[120px]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Duration (seconds)
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="15">15 seconds</option>
              <option value="30">30 seconds</option>
              <option value="60">60 seconds</option>
              <option value="120">2 minutes</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Genre
            </label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="electronic">Electronic</option>
              <option value="ambient">Ambient</option>
              <option value="classical">Classical</option>
              <option value="rock">Rock</option>
              <option value="jazz">Jazz</option>
              <option value="hip-hop">Hip Hop</option>
              <option value="lo-fi">Lo-Fi</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Mood
            </label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="upbeat">Upbeat</option>
              <option value="calm">Calm</option>
              <option value="energetic">Energetic</option>
              <option value="melancholic">Melancholic</option>
              <option value="epic">Epic</option>
              <option value="relaxing">Relaxing</option>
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
              Generating Music...
            </>
          ) : (
            <>
              <Music size={20} />
              Generate Music
            </>
          )}
        </button>
      </div>

      {tracks.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Generated Tracks</h3>
          <div className="space-y-3">
            {tracks.map((track, idx) => (
              <div key={idx} className="bg-gray-900/50 rounded-lg border border-purple-500/30 p-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => togglePlay(idx)}
                    className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 flex items-center justify-center transition-colors"
                  >
                    {playing === idx ? <Pause size={20} /> : <Play size={20} />}
                  </button>

                  <div className="flex-1">
                    <h4 className="text-white font-medium">{track.title}</h4>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                      <span>{genre}</span>
                      <span>•</span>
                      <span>{mood}</span>
                      <span>•</span>
                      <span>{track.duration}s</span>
                    </div>
                  </div>

                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                    <Download size={16} />
                    Download
                  </button>
                </div>

                {playing === idx && (
                  <div className="mt-4">
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full animate-pulse" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
