'use client';
import { useState } from 'react';

const SYSTEM_PROMPT = `You are an expert pet adoption specialist and animal storytelling consultant. Generate compelling pet adoption profiles and origin story narratives. Include: adoption profile with personality traits, backstory (found/stray/shelter history), ideal home description, behavioral notes, compatibility with kids/other pets, health status, care needs, and a touching origin story narrative. Make profiles emotionally engaging for potential adopters. Output as well-formatted markdown.`;

export default function PetProfilePage() {
  const [petType, setPetType] = useState('');
  const [personality, setPersonality] = useState('');
  const [history, setHistory] = useState('');
  const [tone, setTone] = useState('heartwarming');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!petType) { setError('Please enter the type of pet.'); return; }
    setLoading(true); setError(''); setOutput('');
    const prompt = `Create a compelling pet adoption profile and origin story:\n\nPet Type/Breed: ${petType}\nPersonality Traits: ${personality || 'Friendly, curious, playful'}\nKnown History: ${history || 'Shelter/rescue — history unknown'}\nTone: ${tone}\n\nInclude: adoption profile headline, personality description, backstory, ideal home match, behavioral notes, care needs, compatibility, and an emotional origin story narrative.`;
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt, systemPrompt: SYSTEM_PROMPT }) });
      const data = await res.json();
      setOutput(data.output || data.error || 'No response received.');
    } catch { setError('Failed to generate. Please try again.'); } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 via-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">🐾 AI Pet Profile</h1>
          <p className="text-gray-400 text-lg">Create heartwarming adoption profiles and origin stories for rescue pets.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Pet Type / Breed</label>
              <input value={petType} onChange={e => setPetType(e.target.value)} placeholder="3-year-old mixed breed dog, kitten, senior cat, rabbit..." className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Personality Traits</label>
              <input value={personality} onChange={e => setPersonality(e.target.value)} placeholder="Shy but affectionate, energetic, lazy couch potato..." className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Known History</label>
              <input value={history} onChange={e => setHistory(e.target.value)} placeholder="Stray found near highway, surrendered due to housing, hoarding rescue..." className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Story Tone</label>
              <select value={tone} onChange={e => setTone(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="heartwarming">Heartwarming</option>
                <option value="playful">Playful & Light</option>
                <option value="hopeful">Hopeful</option>
                <option value="poignant">Poignant</option>
              </select>
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-700 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity">
            {loading ? 'Creating Profile...' : '🐾 Generate Pet Adoption Profile'}
          </button>
        </form>
        {output && (
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-orange-300 mb-4">Pet Adoption Profile & Origin Story</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
