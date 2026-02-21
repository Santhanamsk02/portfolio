/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cyber: {
                    black: "#0a0a0f",
                    blue: "#00f0ff",
                    purple: "#9d4edd",
                    pink: "#ff003c",
                    gray: "#1a1a24"
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['Fira Code', 'Courier New', 'monospace'],
            },
            animation: {
                'scanline': 'scanline 8s linear infinite',
                'glitch': 'glitch 2s linear infinite',
                'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
            },
            keyframes: {
                scanline: {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(100vh)' }
                },
                pulseGlow: {
                    '0%, 100%': { opacity: 0.8, filter: 'drop-shadow(0 0 10px rgba(0, 240, 255, 0.5))' },
                    '50%': { opacity: 1, filter: 'drop-shadow(0 0 20px rgba(0, 240, 255, 0.9))' }
                }
            }
        },
    },
    plugins: [],
}
