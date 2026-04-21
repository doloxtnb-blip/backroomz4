@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');

@theme {
  --font-sans: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}

@layer base {
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scroll-behavior: smooth;
    background-color: #0A0A0A;
  }

  body {
    @apply bg-[#0A0A0A] text-[#FDFDFD] selection:bg-red-500/30;
  }
}

@layer components {
  .prose h1, .prose h2, .prose h3, .prose h4 {
    @apply tracking-tighter font-black text-white;
  }
  
  .prose p {
    @apply leading-relaxed text-gray-400;
  }

  /* CRT Overlay Effect */
  .crt-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: linear-gradient(
      rgba(18, 16, 16, 0) 50%,
      rgba(0, 0, 0, 0.1) 50%
    ), linear-gradient(
      90deg,
      rgba(255, 0, 0, 0.02),
      rgba(0, 255, 0, 0.01),
      rgba(0, 0, 255, 0.02)
    );
    background-size: 100% 4px, 3px 100%;
    z-index: 100;
    pointer-events: none;
    opacity: 0.3;
  }

  .vignette {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, transparent 50%, rgba(0,0,0,0.5) 150%);
    pointer-events: none;
    z-index: 99;
  }

  @keyframes flicker {
    0% { opacity: 0.97; }
    5% { opacity: 0.95; }
    10% { opacity: 0.9; }
    15% { opacity: 0.93; }
    20% { opacity: 0.98; }
    25% { opacity: 0.95; }
    30% { opacity: 0.92; }
    35% { opacity: 0.99; }
    40% { opacity: 0.96; }
    45% { opacity: 0.94; }
    50% { opacity: 0.91; }
    55% { opacity: 0.95; }
    60% { opacity: 0.98; }
    65% { opacity: 0.94; }
    70% { opacity: 0.96; }
    75% { opacity: 0.99; }
    80% { opacity: 0.92; }
    85% { opacity: 0.95; }
    90% { opacity: 0.97; }
    95% { opacity: 0.94; }
    100% { opacity: 0.98; }
  }

  .flicker-text {
    animation: flicker 0.1s infinite;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #333;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}
