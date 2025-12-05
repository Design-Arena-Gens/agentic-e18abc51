'use client';

import { useState } from 'react';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';

export default function PromptGenerator() {
  const [topic, setTopic] = useState('');
  const [type, setType] = useState('image');
  const [style, setStyle] = useState('detailed');
  const [generating, setGenerating] = useState(false);
  const [prompts, setPrompts] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setGenerating(true);

    // Simulate AI prompt generation
    setTimeout(() => {
      const mockPrompts = generateMockPrompts(topic, type, style);
      setPrompts(mockPrompts);
      setGenerating(false);
    }, 2000);
  };

  const generateMockPrompts = (topic: string, type: string, style: string) => {
    const basePrompts: Record<string, string[]> = {
      image: [
        `${topic}, ${style} digital art, highly detailed, 8k resolution, trending on artstation`,
        `Professional photograph of ${topic}, ${style} lighting, high quality, cinematic composition`,
        `${topic} in the style of ${style} art, intricate details, vibrant colors, masterpiece`,
        `Concept art of ${topic}, ${style} aesthetic, dramatic atmosphere, professional illustration`,
      ],
      video: [
        `Dynamic video scene showing ${topic}, ${style} cinematography, smooth motion, 4K quality`,
        `${topic} captured in ${style} video style, professional camera work, engaging composition`,
        `Cinematic footage of ${topic}, ${style} visual effects, high production value`,
        `${topic} video sequence with ${style} transitions and compelling narrative flow`,
      ],
      music: [
        `${style} musical composition inspired by ${topic}, rich harmonies, emotional depth`,
        `${topic} expressed through ${style} music, layered instrumentation, dynamic range`,
        `Original ${style} soundtrack for ${topic}, compelling melody, professional production`,
        `Musical interpretation of ${topic} in ${style} style, atmospheric and immersive`,
      ],
    };

    return basePrompts[type] || basePrompts.image;
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Prompt Generator</h2>
        <p className="text-gray-400">Generate optimized prompts for AI content creation</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Topic or Concept
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter your topic or concept... (e.g., 'futuristic city', 'peaceful forest')"
            className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Content Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="image">Image Generation</option>
              <option value="video">Video Generation</option>
              <option value="music">Music Generation</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Prompt Style
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="detailed">Detailed</option>
              <option value="concise">Concise</option>
              <option value="artistic">Artistic</option>
              <option value="technical">Technical</option>
              <option value="cinematic">Cinematic</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={!topic.trim() || generating}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
        >
          {generating ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Generating Prompts...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Prompts
            </>
          )}
        </button>
      </div>

      {prompts.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Generated Prompts</h3>
          <div className="space-y-3">
            {prompts.map((prompt, idx) => (
              <div key={idx} className="bg-gray-900/50 rounded-lg border border-purple-500/30 p-4 group hover:border-purple-500/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <p className="text-gray-300 leading-relaxed">{prompt}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(prompt, idx)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm transition-colors flex-shrink-0"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check size={14} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
            <h4 className="text-white font-medium mb-2">💡 Tip</h4>
            <p className="text-gray-400 text-sm">
              Use these generated prompts in the Image, Video, or Music generators for best results.
              You can customize them further to match your specific vision.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
