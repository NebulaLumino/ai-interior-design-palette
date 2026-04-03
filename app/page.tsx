"use client";
import { useState } from "react";

const ACCENT = "border-blue-500";
const ACCENT_TEXT = "text-blue-400";
const ACCENT_BG = "bg-blue-500";
const ACCENT_BG_HOVER = "hover:bg-blue-600";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function Select({ id, children, value, onChange }: { id: string; children: React.ReactNode; value: string; onChange: (v: string) => void }) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500">
      {children}
    </select>
  );
}

function Input({ id, value, onChange, placeholder }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500" />
  );
}

function Textarea({ id, value, onChange, placeholder, rows = 3 }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return (
    <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows}
      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 resize-none" />
  );
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const [roomType, setRoomType] = useState("living room");
  const [existingFurniture, setExistingFurniture] = useState("");
  const [styleInspiration, setStyleInspiration] = useState("");
  const [naturalLight, setNaturalLight] = useState("medium");
  const [roomFunction, setRoomFunction] = useState("general living");
  const [moodPreference, setMoodPreference] = useState("cozy");
  const [furnishingsBudget, setFurnishingsBudget] = useState("mid-range");
  const [climateRegion, setClimateRegion] = useState("temperate");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomType, existingFurniture, styleInspiration, naturalLight, roomFunction, moodPreference, furnishingsBudget, climateRegion }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">🎨 AI Interior Design Style & Color Palette Generator</h1>
          <p className="text-gray-400 text-sm">Generate design style recommendations and coordinated color palettes</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
            <h2 className={`text-lg font-semibold ${ACCENT_TEXT} border-b border-gray-800 pb-2`}>Room & Design Inputs</h2>

            <Field label="Room Type">
              <Select id="roomType" value={roomType} onChange={setRoomType}>
                <option value="living room">Living Room</option>
                <option value="bedroom">Bedroom</option>
                <option value="kitchen">Kitchen</option>
                <option value="bathroom">Bathroom</option>
                <option value="home office">Home Office</option>
                <option value="dining room">Dining Room</option>
                <option value="entryway">Entryway</option>
                <option value="basement">Basement</option>
                <option value="attic">Attic</option>
              </Select>
            </Field>

            <Field label="Existing Furniture (comma-separated)">
              <Input id="existingFurniture" value={existingFurniture} onChange={setExistingFurniture} placeholder="e.g. oak dining table, grey sofa" />
            </Field>

            <Field label="Style Inspiration">
              <Input id="styleInspiration" value={styleInspiration} onChange={setStyleInspiration} placeholder="e.g. Japanese minimalism, Scandinavian hygge" />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Natural Light Level">
                <Select id="naturalLight" value={naturalLight} onChange={setNaturalLight}>
                  <option value="minimal">Minimal</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Select>
              </Field>
              <Field label="Room Function">
                <Select id="roomFunction" value={roomFunction} onChange={setRoomFunction}>
                  <option value="general living">General Living</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="work/productivity">Work/Productivity</option>
                  <option value="rest/relaxation">Rest/Relaxation</option>
                  <option value="dining">Dining</option>
                  <option value="play">Play</option>
                </Select>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Mood Preference">
                <Select id="moodPreference" value={moodPreference} onChange={setMoodPreference}>
                  <option value="cozy">Cozy</option>
                  <option value="energizing">Energizing</option>
                  <option value="calm">Calm</option>
                  <option value="sophisticated">Sophisticated</option>
                  <option value="playful">Playful</option>
                  <option value="dramatic">Dramatic</option>
                  <option value="fresh">Fresh</option>
                </Select>
              </Field>
              <Field label="Furnishings Budget">
                <Select id="furnishingsBudget" value={furnishingsBudget} onChange={setFurnishingsBudget}>
                  <option value="budget">Budget</option>
                  <option value="mid-range">Mid-Range</option>
                  <option value="premium">Premium</option>
                  <option value="luxury">Luxury</option>
                </Select>
              </Field>
            </div>

            <Field label="Climate/Region">
              <Select id="climateRegion" value={climateRegion} onChange={setClimateRegion}>
                <option value="temperate">Temperate</option>
                <option value="hot/humid">Hot & Humid</option>
                <option value="cold/winter">Cold & Winter</option>
                <option value="desert/dry">Desert/Dry</option>
                <option value="coastal">Coastal</option>
                <option value="mountain">Mountain</option>
              </Select>
            </Field>

            <button type="submit" disabled={loading}
              className={`w-full ${ACCENT_BG} ${ACCENT_BG_HOVER} text-white font-semibold py-2.5 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}>
              {loading ? "Generating Palette..." : "Generate Design Palette"}
            </button>
          </form>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className={`text-lg font-semibold ${ACCENT_TEXT} border-b border-gray-800 pb-2 mb-4`}>Generated Output</h2>
            {error && <div className="text-red-400 text-sm bg-red-950/30 border border-red-900/50 rounded-lg p-3">{error}</div>}
            {loading && (
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <span className="animate-spin inline-block w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"></span>
                Generating your design palette...
              </div>
            )}
            {!loading && !output && !error && <p className="text-gray-500 text-sm italic">Your generated design palette will appear here.</p>}
            {output && (
              <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gray-950/50 rounded-lg p-4 max-h-[600px] overflow-y-auto">
                {output}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
