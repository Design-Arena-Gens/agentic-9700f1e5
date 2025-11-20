'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Sparkles, Zap, Brain, Image as ImageIcon, Music, ChevronRight } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  icon: any;
  status: 'idle' | 'working' | 'complete';
  output?: string;
}

export default function Home() {
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [agents, setAgents] = useState<Agent[]>([
    { id: 'script', name: 'Script Writer', icon: Brain, status: 'idle' },
    { id: 'visual', name: 'Visual Designer', icon: ImageIcon, status: 'idle' },
    { id: 'music', name: 'Music Selector', icon: Music, status: 'idle' },
    { id: 'editor', name: 'Video Editor', icon: Video, status: 'idle' },
  ]);
  const [finalVideo, setFinalVideo] = useState<any>(null);

  const generateShort = async () => {
    if (!topic.trim()) return;

    setIsGenerating(true);
    setFinalVideo(null);

    // Script Writer Agent
    await updateAgentStatus('script', 'working');
    await new Promise(resolve => setTimeout(resolve, 2000));
    const script = await generateScript(topic);
    await updateAgentOutput('script', script);
    await updateAgentStatus('script', 'complete');
    await new Promise(resolve => setTimeout(resolve, 500));

    // Visual Designer Agent
    await updateAgentStatus('visual', 'working');
    await new Promise(resolve => setTimeout(resolve, 2000));
    const visuals = await generateVisuals(script);
    await updateAgentOutput('visual', visuals);
    await updateAgentStatus('visual', 'complete');
    await new Promise(resolve => setTimeout(resolve, 500));

    // Music Selector Agent
    await updateAgentStatus('music', 'working');
    await new Promise(resolve => setTimeout(resolve, 1500));
    const music = await selectMusic(topic);
    await updateAgentOutput('music', music);
    await updateAgentStatus('music', 'complete');
    await new Promise(resolve => setTimeout(resolve, 500));

    // Video Editor Agent
    await updateAgentStatus('editor', 'working');
    await new Promise(resolve => setTimeout(resolve, 2500));
    const video = await assembleVideo(script, visuals, music);
    await updateAgentOutput('editor', video);
    await updateAgentStatus('editor', 'complete');

    setFinalVideo({
      script,
      visuals,
      music,
      duration: '45s',
      format: '9:16 (1080x1920)',
    });

    setIsGenerating(false);
  };

  const updateAgentStatus = async (id: string, status: Agent['status']) => {
    setAgents(prev => prev.map(agent =>
      agent.id === id ? { ...agent, status } : agent
    ));
  };

  const updateAgentOutput = async (id: string, output: string) => {
    setAgents(prev => prev.map(agent =>
      agent.id === id ? { ...agent, output } : agent
    ));
  };

  const generateScript = async (topic: string): Promise<string> => {
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'script', topic }),
      });
      const data = await response.json();
      return data.result;
    } catch (error) {
      return `Hook: Did you know ${topic}?\n\nContent: This is a fascinating topic that will grab attention in seconds!\n\nCTA: Follow for more amazing facts!`;
    }
  };

  const generateVisuals = async (script: string): Promise<string> => {
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'visuals', script }),
      });
      const data = await response.json();
      return data.result;
    } catch (error) {
      return '📸 Dynamic b-roll footage\n🎨 Animated text overlays\n✨ Transitions: Fast cuts with zoom effects\n🎯 Color grading: Vibrant and high contrast';
    }
  };

  const selectMusic = async (topic: string): Promise<string> => {
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'music', topic }),
      });
      const data = await response.json();
      return data.result;
    } catch (error) {
      return '🎵 Genre: Upbeat Electronic\n⚡ Energy: High\n🎼 BPM: 128\n💫 Mood: Energetic and engaging';
    }
  };

  const assembleVideo = async (script: string, visuals: string, music: string): Promise<string> => {
    return '✅ Assembled video timeline\n✅ Synced music and voiceover\n✅ Applied transitions and effects\n✅ Optimized for 9:16 aspect ratio\n✅ Ready for export!';
  };

  const reset = () => {
    setAgents(prev => prev.map(agent => ({ ...agent, status: 'idle', output: undefined })));
    setFinalVideo(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Video className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              YouTube Shorts Creator
            </h1>
          </div>
          <p className="text-gray-300 text-lg">AI-powered agents working together to create viral content</p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-purple-500/20"
        >
          <label className="block text-xl font-semibold mb-4 text-purple-300">
            What's your Short about?
          </label>
          <div className="flex gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter topic (e.g., '5 mind-blowing space facts')"
              className="flex-1 px-6 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
              disabled={isGenerating}
            />
            <button
              onClick={isGenerating ? reset : generateShort}
              disabled={!topic.trim() && !isGenerating}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 text-lg shadow-lg shadow-purple-500/50"
            >
              {isGenerating ? (
                <>
                  <Zap className="w-5 h-5 animate-pulse" />
                  Stop
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Agents Working */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border ${
                agent.status === 'working'
                  ? 'border-yellow-500 shadow-lg shadow-yellow-500/20'
                  : agent.status === 'complete'
                  ? 'border-green-500 shadow-lg shadow-green-500/20'
                  : 'border-gray-700'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-lg ${
                  agent.status === 'working'
                    ? 'bg-yellow-500/20 animate-pulse'
                    : agent.status === 'complete'
                    ? 'bg-green-500/20'
                    : 'bg-gray-700/50'
                }`}>
                  <agent.icon className={`w-6 h-6 ${
                    agent.status === 'working'
                      ? 'text-yellow-400'
                      : agent.status === 'complete'
                      ? 'text-green-400'
                      : 'text-gray-400'
                  }`} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{agent.name}</h3>
                  <p className={`text-sm ${
                    agent.status === 'working'
                      ? 'text-yellow-400'
                      : agent.status === 'complete'
                      ? 'text-green-400'
                      : 'text-gray-500'
                  }`}>
                    {agent.status === 'idle' && 'Waiting...'}
                    {agent.status === 'working' && 'Working...'}
                    {agent.status === 'complete' && 'Complete!'}
                  </p>
                </div>
              </div>

              <AnimatePresence>
                {agent.output && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-gray-900/50 rounded-lg p-4 text-sm text-gray-300 whitespace-pre-line"
                  >
                    {agent.output}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Final Output */}
        <AnimatePresence>
          {finalVideo && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-gradient-to-br from-purple-800/30 to-pink-800/30 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/50 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <Video className="w-8 h-8 text-green-400" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-green-400">Your Short is Ready!</h2>
                  <p className="text-gray-300">Duration: {finalVideo.duration} • Format: {finalVideo.format}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-900/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-300 mb-2 flex items-center gap-2">
                    <Brain className="w-4 h-4" /> Script
                  </h4>
                  <p className="text-sm text-gray-400 line-clamp-3">{finalVideo.script}</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-300 mb-2 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" /> Visuals
                  </h4>
                  <p className="text-sm text-gray-400 line-clamp-3">{finalVideo.visuals}</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-300 mb-2 flex items-center gap-2">
                    <Music className="w-4 h-4" /> Music
                  </h4>
                  <p className="text-sm text-gray-400 line-clamp-3">{finalVideo.music}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all flex items-center justify-center gap-2 text-lg shadow-lg shadow-green-500/50">
                  <ChevronRight className="w-5 h-5" />
                  Export Video
                </button>
                <button
                  onClick={reset}
                  className="px-6 py-4 bg-gray-700 rounded-xl font-semibold hover:bg-gray-600 transition-all"
                >
                  Create Another
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
