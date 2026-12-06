// Serat Choudhury portfolio - scripts

// EDIT: your modules from the transcript. Add a new line for each module you finish.
// Format: [module name, term, mark, grade]
const mods = [
  ['Digital Foundations', '2024/25 T3', 70, 'A'],
  ['Study Strategies and Academic Development', '2024/25 T3', 73, 'A'],
  ['Academic Integrity and Assessment', '2024/25 T3', 68, 'B'],
  ['Fundamentals of Computing', '2025/26 T1', 66, 'B'],
  ['Personal Development and Career Exploration', '2025/26 T1', 60, 'B'],
  ['Job Search Techniques and Professional Behaviour', '2025/26 T1', 58, 'C']
];

document.getElementById('mods').innerHTML = mods.map(m =>
  `<tr><td>${m[0]}</td><td>${m[1]}</td><td>${m[2]}%</td><td><span class="gr g${m[3]}">${m[3]}</span></td></tr>`
).join('');

// Draws the moving neon speed streaks behind the hero, in four colours
const colours = ['0,229,255', '47,107,255', '180,77,255', '255,225,26'];
const streaks = document.getElementById('streaks');
streaks.innerHTML = Array.from({ length: 16 }, (_, i) => {
  const c = colours[i % 4];
  const top = (i * 37) % 100;
  const width = 80 + (i * 53) % 220;
  const delay = (i * 0.37) % 2.4;
  const duration = 1.6 + (i % 4) * 0.5;
  return `<i style="top:${top}%;width:${width}px;animation-delay:-${delay}s;animation-duration:${duration}s;` +
         `background:linear-gradient(90deg,transparent,rgb(${c}));box-shadow:0 0 8px rgba(${c},.8)"></i>`;
}).join('');
