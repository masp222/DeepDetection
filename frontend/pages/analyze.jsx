import { useEffect, useRef, useState } from "react";
import ThemeToggle from "../components/ThemeToggle";
import FrameGrid from "../components/FrameGrid";

export default function Analyze() {
  const [videoFile, setVideoFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [backendUrl, setBackendUrl] = useState("");
  const fileInputRef = useRef(null);

  const onFileChange = (e) => {
    const f = e.target.files?.[0];
    setVideoFile(f || null);
  };

  useEffect(() => {
    if (videoFile) {
      const url = URL.createObjectURL(videoFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl("");
    }
  }, [videoFile]);

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const f = e.dataTransfer.files?.[0];
    if (f && f.type.startsWith("video/")) setVideoFile(f);
  };

  const onDragOver = (e) => {
    e.preventDefault();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    if (!videoFile) {
      setError("Please select a video file.");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("video", videoFile);
      const base = backendUrl || ""; // empty means same origin
      const url = `${base}/api/infer?frame_rate=5&max_frames=50`;
      const res = await fetch(url, { method: "POST", body: formData });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed with ${res.status}`);
      }
      const json = await res.json();
      setResult(json);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="bg-white border-b dark:bg-gray-900 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Analyze a Video</h1>
          <div className="flex items-center gap-3">
            <label className="text-sm">Backend URL</label>
            <input
              className="border rounded px-2 py-1 text-sm bg-white dark:bg-gray-800 dark:border-gray-700"
              value={backendUrl}
              onChange={(e) => setBackendUrl(e.target.value)}
            />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 space-y-4">
            <div
              onDrop={onDrop}
              onDragOver={onDragOver}
              className="bg-white dark:bg-gray-800 border-dashed border-2 border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 dark:hover:border-blue-500"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={onFileChange}
              />
              {!videoFile && (
                <>
                  <div className="text-5xl">🎥</div>
                  <p className="mt-2 font-medium">Drag & drop your video here</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">or click to browse (mp4, mov, avi, mkv)</p>
                </>
              )}
              {videoFile && (
                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-gray-700 dark:text-gray-200 truncate">
                      <span className="font-medium">Selected:</span> {videoFile.name}
                      <span className="ml-2 text-gray-500 dark:text-gray-400">({Math.round(videoFile.size / 1024 / 1024)} MB)</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setVideoFile(null); setResult(null); setError(""); }}
                      className="text-sm text-blue-600 hover:underline"
                    >Change</button>
                  </div>
                  {previewUrl && (
                    <video
                      className="w-full aspect-video bg-black rounded-lg"
                      src={previewUrl}
                      controls
                    />
                  )}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm flex items-center gap-3">
              <button
                type="submit"
                disabled={loading || !videoFile}
                className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50 inline-flex items-center gap-2"
              >
                {loading && (
                  <span className="inline-block h-4 w-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></span>
                )}
                {loading ? "Processing..." : "Analyze Video"}
              </button>
              {error && <span className="text-red-500 dark:text-red-400 text-sm">{error}</span>}
              {!videoFile && <span className="text-sm text-gray-600 dark:text-gray-400">Select a video to start.</span>}
            </form>

            {result && (
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Extracted Frames & Predictions</h2>
                <FrameGrid frames={result.frames} predictions={result.predictions} />
              </div>
            )}
          </section>

          <aside className="space-y-4">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
              <h2 className="text-lg font-semibold mb-2">Final Conclusion</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Aggregated across all extracted frames</p>
              {result ? (
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1.5 rounded text-white text-sm ${result.final_label === 'fake' ? 'bg-red-500' : 'bg-green-600'}`}>
                    {result.final_label.toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">avg score: {result.final_score.toFixed(3)}</span>
                </div>
              ) : (
                <div className="text-sm text-gray-500 dark:text-gray-400">Run analysis to see results here.</div>
              )}
            </div>
          </aside>
        </div>

        
      </main>

      <footer className="text-center text-xs text-gray-500 dark:text-gray-400 py-8">© {new Date().getFullYear()} Deepfake Detector</footer>
    </div>
  );
}
