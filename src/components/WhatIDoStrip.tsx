const PILLARS = [
  {
    index: '01',
    title: 'AI & Machine Learning Systems',
    description:
      'Designing and deploying deep learning, custom YOLO computer vision pipelines, reinforcement learning agents, and Dockerized multi-node Ollama LLM inference clusters — backed by Huawei & NTI HCIA-AI V3.5 certification.',
    tags: 'PyTorch · TensorFlow · OpenCV · YOLO · Ollama',
  },
  {
    index: '02',
    title: 'Data Analytics & Big Data Pipelines',
    description:
      'Transforming large unstructured datasets into structured, actionable insights using Apache Spark, Hadoop, HDFS, SQL, Python, and statistical modeling — trained through Huawei & NTI HCIA-Big Data V3.5 residency.',
    tags: 'Apache Spark · Hadoop · HDFS · SQL · Python · Excel',
  },
  {
    index: '03',
    title: 'Autonomous Robotics & Full-Stack Scale',
    description:
      'Bridging intelligent models with production reality: from #6 globally ranked ERC 2026 Mars-analog rover autonomy on Jetson AGX Xavier (ROS2 + Docker) to responsive React platforms reaching 1.7M+ students.',
    tags: 'ROS2 · Jetson AGX · Docker · React · FreeRTOS',
  },
];

export function WhatIDoStrip() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Rail */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <span className="section-label">00 // Focus &amp; Discipline</span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl leading-[1.08] tracking-tight">
              <span className="text-[var(--text-primary)]">
                Turning raw data and neural models into reliable systems.
              </span>{' '}
              <span className="text-[var(--text-muted)] italic">
                Engineered to run under real-world constraints.
              </span>
            </h2>
          </div>

          {/* Right Numbered Editorial List */}
          <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 group"
              >
                <div className="sm:col-span-2 font-mono-tech text-xs font-semibold text-[var(--accent)] pt-1">
                  {pillar.index}
                </div>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.description}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)] pt-1">
                    {pillar.tags}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
