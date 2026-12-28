const MARQUEE_ITEMS = [
  'Python',
  'Apache Spark',
  'PyTorch',
  'SQL',
  'Big Data Analytics',
  'Computer Vision',
  'YOLO',
  'Ollama LLMs',
  'TensorFlow',
  'Hadoop & HDFS',
  'ROS2 Autonomy',
  'Jetson AGX Xavier',
  'Docker',
  'React & Node.js',
];

export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-4 sm:py-5 select-none"
      aria-label="Core AI, Data Analytics, and Engineering Technologies"
    >
      {/* Subtle edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[var(--bg-primary)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[var(--bg-primary)] to-transparent" />

      <div className="animate-editorial-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center shrink-0">
            <span className="font-serif-editorial italic text-xl sm:text-2xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors px-4 sm:px-6">
              {item}
            </span>
            <span className="font-mono-tech text-xs text-[var(--accent)]/60">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}
