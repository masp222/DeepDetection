export default function FrameGrid({ frames = [], predictions = [] }) {
  const items = frames.map((frame, idx) => {
    const pred = predictions[idx] || {};
    const label = (pred.label || "").toLowerCase();
    const score = typeof pred.score === "number" ? pred.score : pred.prob_fake ?? pred.prob ?? 0;
    const hasFace = pred.has_face ?? pred.hasFace ?? true;

    // frame may be raw base64 or full data URL
    const src = frame?.startsWith("data:") ? frame : `data:image/png;base64,${frame || ""}`;

    const badgeClass =
      label === "fake"
        ? "bg-red-500/90 text-white"
        : label === "real"
        ? "bg-green-600/90 text-white"
        : "bg-gray-400 text-white";

    return {
      idx,
      src,
      label,
      score,
      hasFace,
      badgeClass,
    };
  });

  if (!items.length) {
    return <div className="text-sm text-gray-500 dark:text-gray-400">No frames returned from the backend yet.</div>; 
  }

  return (
    <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {items.map((item) => (
        <div
          key={item.idx}
          className="rounded-lg border border-gray-200 bg-white overflow-hidden shadow-sm dark:bg-gray-900 dark:border-gray-800"
        >
          <div className="relative aspect-video bg-black">
            {item.src ? (
              <img
                src={item.src}
                alt={`Frame ${item.idx}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No image</div>
            )}
            <span className={`absolute top-1 left-1 px-2 py-0.5 rounded text-[10px] font-semibold ${item.badgeClass}`}>
              {item.label ? item.label.toUpperCase() : "N/A"}
            </span>
          </div>
          <div className="px-2 py-1.5 flex items-center justify-between text-[11px] text-gray-600 dark:text-gray-300">
            <span>Frame {item.idx}</span>
            {item.hasFace ? (
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>{item.score.toFixed(3)}</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-gray-400">
                <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                <span>No face</span>
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
