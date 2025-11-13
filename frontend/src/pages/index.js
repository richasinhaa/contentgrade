import { useState } from "react";
import axios from "axios";
import Card from "../components/Card";
import ScoreBadge from "../components/ScoreBadge";
import Papa from "papaparse";

export default function Home() {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const [mode, setMode] = useState("manual");
  const [handle, setHandle] = useState("");
  const [captions, setCaptions] = useState([""]);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [plan, setPlan] = useState(null);

  const addCaption = () => setCaptions([...captions, ""]);
  const updateCaption = (i, v) => { const c = [...captions]; c[i] = v; setCaptions(c); };

  async function analyze() {
    setLoading(true); setAnalysis(null); setPlan(null);
    try {
      const body = mode === "handle" ? { handle } : { captions: captions.filter(Boolean) };
      const res = await axios.post(`${API}/api/analyze`, body);
      setAnalysis(res.data);
    } catch (e) { alert(e?.response?.data?.error || e.message); }
    finally { setLoading(false); }
  }

  async function generatePlan() {
    setLoading(true);
    try {
      const body = { niche: "", context: analysis?.summary ?? (handle || captions.slice(0,3).join("\n")) };
      const res = await axios.post(`${API}/api/plan`, body);
      setPlan(res.data);
    } catch (e) { alert(e?.response?.data?.error || e.message); }
    finally { setLoading(false); }
  }

  function downloadCSV() {
    if(!plan) return;
    const csv = Papa.unparse(plan.plan.map((p,i)=>({
      day: i+1, type: p.media_type, hook: p.hook, caption: p.caption, cta: p.cta, hashtags: p.hashtags.join(" "), virality: p.virality
    })));
    const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'contentgrade_plan.csv'; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen flex items-start justify-center py-12 px-4">
      <div className="max-w-3xl w-full space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">ContentGrade — AI Virality Engine</h1>
          <div className="text-sm text-gray-600">Instant analysis • 30-day plan</div>
        </div>

        <Card>
          <div className="flex gap-3 mb-4">
            <button className={`px-3 py-1 rounded ${mode==="manual"?"bg-black text-white":"bg-gray-100"}`} onClick={()=>setMode("manual")}>Paste captions</button>
            <button className={`px-3 py-1 rounded ${mode==="handle"?"bg-black text-white":"bg-gray-100"}`} onClick={()=>setMode("handle")}>Use Instagram handle</button>
          </div>

          {mode==="handle" ? (
            <div className="space-y-3">
              <input value={handle} onChange={e=>setHandle(e.target.value)} placeholder="@yourhandle or handle" className="w-full border p-3 rounded" />
              <div className="text-sm text-gray-500">We won’t connect to Instagram in v1 — handle is used only to seed tone (future: connect to IG for real insights).</div>
              <div className="mt-3 flex gap-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={analyze} disabled={loading}>{loading? "Analyzing...":"Analyze"}</button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {captions.map((c,i)=>(
                <textarea key={i} value={c} onChange={e=>updateCaption(i,e.target.value)} rows={3} className="w-full border p-3 rounded" placeholder="Paste caption or post idea"></textarea>
              ))}
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-gray-100 rounded" onClick={addCaption}>Add more</button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={analyze} disabled={loading}>{loading? "Analyzing...":"Analyze"}</button>
              </div>
            </div>
          )}
        </Card>

        {analysis && (
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Content Grade</div>
                <div className="text-3xl font-bold">{analysis.grade}</div>
                <div className="text-sm text-gray-600 mt-2">{analysis.summary}</div>
              </div>
              <div className="text-right">
                <ScoreBadge score={analysis.averageVirality} />
                <div className="text-sm text-gray-500 mt-2">Avg predicted virality</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm font-semibold mb-2">Per-post feedback</div>
              <div className="space-y-3">
                {analysis.posts.map((p,idx)=>(
                  <div key={idx} className="p-3 border rounded">
                    <div className="flex justify-between items-start">
                      <div className="text-sm text-gray-700 whitespace-pre-wrap">{p.text}</div>
                      <div className="text-right">
                        <ScoreBadge score={p.virality} />
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-gray-600"><strong>Feedback:</strong> {p.feedback}</div>
                    <div className="mt-2 text-sm"><strong>Suggested Hook:</strong> {p.suggested_hook}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={generatePlan}>Generate 30-day plan</button>
              <button className="px-4 py-2 bg-gray-100 rounded" onClick={()=>{navigator.clipboard.writeText(JSON.stringify(analysis, null, 2))}}>Copy JSON</button>
            </div>
          </Card>
        )}

        {plan && (
          <Card>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-lg font-bold">30-Day Viral Plan</div>
                <div className="text-sm text-gray-500">Each item includes predicted virality score</div>
              </div>
              <div className="flex gap-3">
                <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={downloadCSV}>Download CSV</button>
                <button className="px-3 py-1 bg-gray-100 rounded" onClick={()=>navigator.clipboard.writeText(JSON.stringify(plan.plan,null,2))}>Copy Plan</button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {plan.plan.map((p,idx)=>(
                <div key={idx} className="p-3 border rounded">
                  <div className="flex justify-between items-start">
                    <div className="text-sm font-semibold">Day {idx+1} • {p.media_type}</div>
                    <ScoreBadge score={p.virality}/>
                  </div>
                  <div className="mt-2 text-sm text-gray-700"><strong>Hook:</strong> {p.hook}</div>
                  <div className="mt-1 text-sm text-gray-700"><strong>Caption:</strong> {p.caption}</div>
                  <div className="mt-1 text-sm text-gray-500"><strong>Hashtags:</strong> {p.hashtags.join(" ")}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div className="text-xs text-gray-500">Built with ❤️ — requires an OpenAI API key configured on the server.</div>
      </div>
    </div>
  )
}
