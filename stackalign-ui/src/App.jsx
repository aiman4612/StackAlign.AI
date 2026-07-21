import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Terminal, Cpu, RefreshCw, Compass, Code, Search, Radio, Sliders, Activity } from 'lucide-react';

function App() {
  const [role, setRole] = useState('App Developer');
  const [skillsInput, setSkillsInput] = useState('React, basics of Flutter Dart');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setData(null);

    const skillsArray = skillsInput.split(',').map(s => s.trim()).filter(Boolean);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/analyze-market', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role_query: role,
          user_skills: skillsArray
        })
      });

      if (!response.ok) throw new Error('Failed to connect to StackAlign backend server.');
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const gapSummary = data?.market_gap_summary || data?.market_gap_analysis || {};
  const liveListings = gapSummary?.live_listings || [];
  const missingSkills = gapSummary?.missing_skills || [];
  const projectSyllabus = data?.custom_project_syllabus || data?.custom_portfolio_syllabus || '';

  return (
    <div className="min-h-screen text-slate-200 bg-[#060810] font-sans antialiased selection:bg-teal-500 selection:text-slate-900">
      
      {/* Background Glow */}
      <div className="absolute top-0 inset-x-0 h-[650px] bg-[radial-gradient(ellipse_at_top,rgba(13,148,136,0.18),transparent_50%)] pointer-events-none" />
      
      {/* Navigation Header */}
      <nav className="border-b border-slate-900 bg-[#060810]/80 backdrop-blur-xl sticky top-0 z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-xl border border-teal-500/30">
            <Cpu size={22} className="text-teal-400" />
          </div>
          <span className="text-xl font-black tracking-tight text-white uppercase font-mono">
            Stack<span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Align.AI</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 border border-slate-800 px-3 py-1.5 rounded-lg bg-slate-950/40">
            Groq Multi-Agent Engine
          </span>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="relative max-w-5xl mx-auto px-6 pt-12 pb-8 text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest uppercase bg-teal-950/40 text-teal-300 border border-teal-500/20 mb-4">
          <Radio size={12} className="text-teal-400 animate-pulse" /> Live Skill-Gap Telemetry Engine
        </span>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white max-w-4xl mx-auto leading-tight">
          Align Your Technical Stack <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400">
            With Active Market Vacancies.
          </span>
        </h1>
      </header>

      {/* Search Input Controls */}
      <main className="max-w-6xl mx-auto px-6 pb-28">
        <div className="flex flex-col gap-8">
          
          <div className="w-full bg-slate-900/30 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-slate-800/80 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-800/60 pb-4">
              <Sliders size={16} className="text-teal-400" />
              <h2 className="text-xs font-mono font-bold tracking-widest uppercase text-slate-400">Alignment Parameters</h2>
            </div>

            <form onSubmit={handleAnalyze} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2">Target Technical Role</label>
                <div className="relative">
                  <Search size={16} className="absolute left-4 top-3.5 text-slate-500" />
                  <input 
                    type="text" 
                    value={role} 
                    onChange={(e) => setRole(e.target.value)} 
                    required 
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-teal-500 text-sm font-medium transition-all"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2">Current Technical Skillset</label>
                <div className="relative">
                  <Terminal size={16} className="absolute left-4 top-3.5 text-slate-500" />
                  <input 
                    type="text" 
                    value={skillsInput} 
                    onChange={(e) => setSkillsInput(e.target.value)} 
                    required 
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-teal-500 text-sm font-medium transition-all"
                  />
                </div>
              </div>

              <div className="md:col-span-1">
                <button 
                  type="submit" 
                  disabled={loading} 
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-widest text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 transition-all flex justify-center items-center gap-2 shadow-[0_4px_20px_rgba(20,184,166,0.2)] disabled:opacity-50 cursor-pointer h-[46px]"
                >
                  {loading ? <RefreshCw className="animate-spin" size={16} /> : <><Compass size={14} /> Calculate Gaps</>}
                </button>
              </div>
            </form>
            {error && <p className="text-xs text-red-400 font-medium mt-4 bg-red-500/10 p-3 rounded-xl border border-red-500/20">{error}</p>}
          </div>

          {/* Results Display */}
          <div className="w-full">
            {data ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* Left Column: Agent 1 Outputs */}
                <div className="lg:col-span-1 space-y-6">
                  
                  {/* Active Vacancy Descriptions */}
                  <div className="bg-slate-900/20 p-5 rounded-2xl border border-slate-800/80 shadow-xl backdrop-blur-sm">
                    <div className="flex items-center gap-2 mb-4 border-b border-slate-800/60 pb-3">
                      <Radio size={16} className="text-teal-400 animate-pulse" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Active Vacancy Descriptions</h3>
                    </div>
                    <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                      {liveListings.length > 0 ? (
                        liveListings.map((job, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-900">
                            <h4 className="text-xs font-bold text-white">{job.title}</h4>
                            <span className="text-[11px] font-mono font-bold text-teal-400 block mt-0.5">{job.company}</span>
                            <p className="text-[11px] text-slate-300 mt-2 leading-relaxed">{job.snippet}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-slate-500 italic">No specific company targets returned.</p>
                      )}
                    </div>
                  </div>

                  {/* Calculated Deficits */}
                  <div className="bg-slate-900/20 p-5 rounded-2xl border border-slate-800/80 shadow-xl backdrop-blur-sm">
                    <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-2">
                      <div className="flex items-center gap-2">
                        <Activity size={16} className="text-amber-400" />
                        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Market Deficit Matrix</h3>
                      </div>
                      <span className="px-2 py-0.5 bg-teal-500/10 text-teal-400 text-[9px] font-mono rounded border border-teal-500/20">AGENT_01</span>
                    </div>

                    {/* Explanatory Subtitle Note */}
                    <p className="text-[10px] text-slate-400 mb-4 leading-relaxed border-b border-slate-900/80 pb-2">
                      *Percentages reflect the proportion of analyzed market job postings requiring this technology that are missing from your stack.
                    </p>
                    
                    <div className="space-y-2">
                      {missingSkills.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-900">
                          <span className="text-xs font-mono font-bold text-slate-300">
                            {typeof item === 'string' ? item : item.skill}
                          </span>
                          <span className="text-[11px] font-mono font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                            {typeof item === 'string' ? 'Required' : `${item.demand_weight} Deficit`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Agent 2 Structured Markdown Blueprint */}
                <div className="lg:col-span-2 bg-slate-900/20 p-6 rounded-2xl border border-slate-800/80 shadow-xl backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4 border-b border-slate-800/60 pb-3">
                    <div className="flex items-center gap-2">
                      <Code size={16} className="text-emerald-400" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Target Interview Learning Roadmap</h3>
                    </div>
                    <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] font-mono rounded border border-emerald-500/20">AGENT_02</span>
                  </div>
                  
                  {/* Clean Markdown Rendering Container */}
                  <div className="bg-slate-950/80 p-6 rounded-xl border border-slate-900 text-slate-300 text-xs leading-relaxed font-sans shadow-inner max-h-[620px] overflow-y-auto prose prose-invert max-w-none">
                    <ReactMarkdown
                      components={{
                        h3: ({ node, ...props }) => <h3 className="text-sm font-bold text-teal-400 font-mono mt-4 mb-2 flex items-center gap-2 border-b border-slate-900 pb-1" {...props} />,
                        h4: ({ node, ...props }) => <h4 className="text-xs font-bold text-emerald-300 mt-3 mb-1" {...props} />,
                        strong: ({ node, ...props }) => <strong className="font-semibold text-white bg-slate-900 px-1 py-0.5 rounded border border-slate-800" {...props} />,
                        ul: ({ node, ...props }) => <ul className="list-disc pl-5 my-2 space-y-1 text-slate-300" {...props} />,
                        li: ({ node, ...props }) => <li className="text-slate-300 leading-relaxed" {...props} />,
                        p: ({ node, ...props }) => <p className="mb-3 leading-relaxed text-slate-300" {...props} />
                      }}
                    >
                      {projectSyllabus}
                    </ReactMarkdown>
                  </div>
                </div>

              </div>
            ) : (
              <div className="h-44 border border-dashed border-slate-800/80 rounded-3xl flex flex-col items-center justify-center gap-2 text-slate-500 bg-slate-950/5">
                <Radio size={18} className="text-slate-700 animate-pulse" />
                <span className="text-xs font-mono tracking-widest uppercase text-slate-600">Awaiting Target Parameters Input</span>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;