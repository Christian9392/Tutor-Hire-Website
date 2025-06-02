import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
        extend: {
            colors: {
                primary: '#1e3a8a',
                secondary: '#247afb',
                'text-default': '#2d3748',
                'light-bg': '#f7fafc'

            }
        },
        height: {
            'header': '80px',
            'footer': '60px'
        },
        width: {
        'nav': '250px'
        },
    },      
  plugins: [],
} satisfies Config;