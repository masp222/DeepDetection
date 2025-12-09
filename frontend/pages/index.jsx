import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-radial-fade">
      <header className="bg-white/80 backdrop-blur border-b dark:bg-gray-900/70 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-blue-600 text-white flex items-center justify-center font-bold">DF</div>
            <span className="text-lg font-semibold">Deepfake Detector</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-950" />
          <div className="relative max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Detect Deepfakes with Frame-by-Frame Precision
              </h1>
              <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-prose">
                Upload a video to analyze each frame with our AI model and
                get a transparent, per-frame breakdown plus an overall verdict.
              </p>
              <div className="mt-8">
                <Link href="/analyze" className="px-5 py-3 rounded bg-blue-600 text-white font-medium shadow hover:bg-blue-700">
                  Analyze a Video
                </Link>
              </div>
              <div className="mt-6 flex items-center gap-6 text-xs text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2"><span>🧠</span><span>ResNet18 (2‑class head)</span></div>
                <div className="flex items-center gap-2"><span>🖼️</span><span>224×224 • ImageNet norm</span></div>
                <div className="flex items-center gap-2"><span>📊</span><span>Softmax per‑frame • majority vote</span></div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl border border-gray-200 bg-white shadow p-4 dark:bg-gray-800 dark:border-gray-700">
                <div className="aspect-video rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 dark:bg-gray-700 dark:text-gray-300">
                  Upload a video to start
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="h-16 bg-gray-100 rounded dark:bg-gray-700" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <div className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">Architecture</div>
              <div className="mt-1 font-medium">ResNet18 • 2-class head</div>
              <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">Weights: bestresnetclassweights.pth</div>
            </div>
            <div className="p-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <div className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">Preprocessing</div>
              <div className="mt-1 font-medium">Resize 224×224 • RGB</div>
              <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">Normalize mean [0.485,0.456,0.406], std [0.229,0.224,0.225]</div>
            </div>
            <div className="p-5 rounded-xl border border-gray-200 bg-white shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <div className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">Inference</div>
              <div className="mt-1 font-medium">Softmax per-frame</div>
              <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">Final: majority vote • avg confidence</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="text-center text-xs text-gray-500 dark:text-gray-400 py-8 border-t bg-white dark:bg-gray-900 dark:border-gray-800">
        © {new Date().getFullYear()} Deepfake Detector • <Link className="text-blue-600" href="/analyze">Start Analysis</Link>
      </footer>
    </div>
  );
}
