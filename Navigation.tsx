@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap');

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Cormorant Garamond", serif;
  
  --color-primary: #FF717F; /* Vibrant Aura Pink */
  --color-secondary: #FDE8E9; /* Soft Aura Blush */
  --color-dark: #1B3022; /* Deep Aura Forest Green */
  --color-white-soft: #FFFFFF; /* Pure White */
}

body {
  background-color: var(--color-white-soft);
  color: var(--color-dark);
  font-family: var(--font-sans);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@utility custom-scrollbar {
  &::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: #1B302220;
    border-radius: 10px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: #FF717F50;
  }
}

@utility no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

.font-serif {
  font-family: var(--font-serif);
}

.bg-soft {
  background-color: var(--color-white-soft);
}
