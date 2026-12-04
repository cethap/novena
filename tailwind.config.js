/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                // each edition sets its own pair of typefaces (see "Typefaces" in src/index.css)
                serif: ['var(--font-display)', 'Merriweather', 'Georgia', 'serif'],
                sans: ['var(--font-body)', 'Lato', 'system-ui', 'sans-serif'],
            },
            colors: {
                'christmas-red': '#b91c1c',
                'christmas-green': '#14532d',
                'christmas-gold': '#eab308',
            }
        },
    },
    darkMode: 'class', // Enable class-based dark mode
    plugins: [],
}
