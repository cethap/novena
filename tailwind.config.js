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
                // each edition sets its own three (see "Colours" in src/index.css)
                'christmas-red': 'rgb(var(--c-red) / <alpha-value>)',
                'christmas-green': 'rgb(var(--c-green) / <alpha-value>)',
                'christmas-gold': 'rgb(var(--c-gold) / <alpha-value>)',
            }
        },
    },
    darkMode: 'class', // Enable class-based dark mode
    plugins: [],
}
