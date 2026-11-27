/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Human Psychology Palette: Deep Forest Pine, Emerald Jade & Warm Amber (Zero Black, Zero Grey, Zero Blue)
        pine: {
          DEFAULT: '#052E24', // Deep Spruce Pine (authoritative, organic, replaces black)
          deep: '#022018',
          surface: '#0A3B2F',
          subtle: '#144B3D',
        },
        emerald: {
          DEFAULT: '#059669', // Emerald Jade (growth, financial precision, health, uptime)
          light: '#10B981',   // Luminous Mint
          hover: '#047857',
          soft: '#ECFDF5',
          border: '#A7F3D0',
        },
        amber: {
          DEFAULT: '#D97706', // Warm Amber Gold ("Tadka", high-intent conversion, prestige)
          light: '#F59E0B',
          hover: '#B45309',
          soft: '#FFFBEB',
          border: '#FDE68A',
        },
        sage: {
          DEFAULT: '#446A5B', // Warm Forest Sage (natural, readable, replaces dead grey)
          muted: '#62897A',
          subtle: '#2E4E42',
          border: '#D8E9E1',
        },
        cream: {
          DEFAULT: '#F6FAF7', // Soft Mint-Cream Canvas (calming, high readability)
          card: '#FFFFFF',
          muted: '#EDF5F1',
          border: '#D8E9E1',
        },

        // Universal Class Aliases mapped directly to the Psychology System
        graphite: {
          DEFAULT: '#052E24', // Deep Spruce Pine
          deep: '#022018',
          surface: '#0A3B2F',
          subtle: '#144B3D',
        },
        acid: {
          DEFAULT: '#059669', // Emerald Jade
          light: '#10B981',   // Luminous Mint
          hover: '#047857',
          muted: '#34D399',
          soft: '#ECFDF5',
        },
        offwhite: {
          DEFAULT: '#F6FAF7', // Soft Mint-Cream Canvas
          canvas: '#F6FAF7',
          card: '#FFFFFF',
          border: '#D8E9E1',  // Warm Mint-Sage Border
          muted: '#EDF5F1',
        },
        grey: {
          DEFAULT: '#446A5B', // Warm Forest Sage
          muted: '#62897A',
          subtle: '#2E4E42',
          border: '#D8E9E1',
        }
      },
      boxShadow: {
        'emerald-glow': '0 0 25px rgba(5, 150, 105, 0.25)',
        'amber-glow': '0 0 25px rgba(217, 119, 6, 0.25)',
        'acid-glow': '0 0 25px rgba(5, 150, 105, 0.25)',
        'acid-subtle': '0 4px 20px rgba(5, 150, 105, 0.14)',
        'graphite-card': '0 10px 30px -10px rgba(5, 46, 36, 0.08), 0 1px 3px rgba(5, 46, 36, 0.04)',
      }
    },
  },
  plugins: [],
}
