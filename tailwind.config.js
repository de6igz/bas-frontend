/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Montserrat", "sans-serif"],
    },
    extend: {
      colors: {
        "bas-gray": "#323232",
        "bas-white": "#e9ebee",
        "bas-black": "#16202a",
        "bas-light-gray": "#cacaca",
        "bas-orange": "#d89601",
      },
      height: {
        header: "65px",
        footer: "110px",
        "exclude-header-footer": "calc(100svh - 110px - 65px)",
      },
    },
  },
  plugins: [],
};
