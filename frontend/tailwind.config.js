/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2563EB", // Blue 600
                secondary: "#475569", // Slate 600
                accent: "#F59E0B", // Amber 500
                match: "#10B981", // Emerald 500
            }
        },
    },
    plugins: [],
}
