module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#e00099" ,
        primary: {
          DEFAULT: "#e00099",   // 💖 main brand color
          50: "#fdf0f9",
          100: "#fbd7f0",
          200: "#f7a8df",
          300: "#f379ce",
          400: "#ef4bbd",
          500: "#e00099",
          600: "#b2007a",
          700: "#85005b",
          800: "#57003d",
          900: "#2a001f"
        },
        accent: {
          50: '#fff1f2',
          500: '#f43f5e',
          600: '#e11d48'
        },
        neutral: {
          700: '#374151'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        xl: '1rem'
      }
    }
  },
  plugins: [],
}
