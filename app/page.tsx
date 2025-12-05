'use client';

import { useState } from 'react';
import { Video, Image as ImageIcon, Music, Sparkles } from 'lucide-react';
import VideoGenerator from '@/components/VideoGenerator';
import ImageGenerator from '@/components/ImageGenerator';
import MusicGenerator from '@/components/MusicGenerator';
import PromptGenerator from '@/components/PromptGenerator';

type Tab = 'video' | 'image' | 'music' | 'prompt';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('video');

  const tabs = [
    { id: 'video' as Tab, name: 'Video Generator', icon: Video },
    { id: 'image' as Tab, name: 'Image Generator', icon: ImageIcon },
    { id: 'music' as Tab, name: 'Music Generator', icon: Music },
    { id: 'prompt' as Tab, name: 'Prompt Generator', icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-purple-500/30 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            NEXTGEN STUDIO
          </h1>
          <p className="text-gray-400 mt-2">AI-Powered Creative Generation Platform</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-4 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Icon size={20} />
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
          {activeTab === 'video' && <VideoGenerator />}
          {activeTab === 'image' && <ImageGenerator />}
          {activeTab === 'music' && <MusicGenerator />}
          {activeTab === 'prompt' && <PromptGenerator />}
        </div>
      </main>
    </div>
  );
}
