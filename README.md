
Website Link -   plsfixurhabits.vercel.app


https://nobraindev-pavan.github.io/plsfixurhabits/

Habit Garden 🌱
Habit Garden is a beautiful, cottagecore-inspired habit tracker that transforms your daily routines into a flourishing digital garden. Instead of just checking boxes, you water your plants to help them grow from tiny seeds into blooming flowers.

✨ Features
Gamified Growth: Watch your habits evolve through 6 distinct visual stages based on your current streak:

Seed (0 days)

Sprout (1-2 days)

Seedling (3-5 days)

Growing (6-9 days)

Thriving (10-19 days)

Blooming! 🌸 (20+ days)

Daily Reset Logic: The garden automatically detects a new day. If you miss a day, your plant's streak resets to zero, encouraging consistency.

Progress Visualization: A dynamic stats bar tracks your "watering" progress for the current day.

Cottagecore Aesthetic: Soft botanical colors, smooth animations, and celebratory effects when completing tasks.

Local Storage: All data is saved locally in your browser—no login or database required.

Mobile Responsive: Optimized for both desktop gardeners and mobile planters.

🛠️ Built With
HTML5 & CSS3: Custom properties (CSS variables) and Grid/Flexbox for the layout.

Vanilla JavaScript: Clean, modular logic for state management and daily resets.

SVG Art: Custom-coded inline SVGs for the evolving plant life.

🚀 Quick Start
Since this is a client-side application, no installation is necessary.

Clone the repository:

Bash
git clone https://github.com/yourusername/habit-garden.git
Open index.html in any modern web browser.

Start Planting!

📂 Project Structure
Plaintext
├── index.html   # Main structure and UI entry point
├── style.css    # Botanical styling and animations
└── script.js    # Habit logic, storage, and SVG rendering
⚙️ How It Works
The Streak System
The plant stage is determined by the streak property in the habits state:

JavaScript
function getPlantStage(habit) {
  const s = habit.streak;
  if (s === 0 && !habit.completedToday) return 0; // Seed
  if (s <= 2)  return 1; // Sprout
  // ... and so on
}
Automatic Daily Reset
Upon loading, the script compares the current date with the hg_last_date stored in localStorage. If the date has changed, it checks which plants weren't "watered" yesterday and resets their streaks.

🌸 Visuals
Watering: Clicking "Water 💧" triggers a confetti celebration of petals and sparkles.

Glow Effect: Completed habit cards emit a soft green glow to signify a healthy plant.

Swaying UI: Decorative header icons gently sway to give the garden a living feel.

📝 License
Distributed under the MIT License. See LICENSE for more information.

“The best time to plant a tree was 20 years ago. The second best time is now.” 🌿

Website Link-   https://nobraindev-pavan.github.io/plsfixurhabits/
