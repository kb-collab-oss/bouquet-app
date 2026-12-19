module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  corePlugins: { preflight: false }, // avoid reset clash with Bootstrap
  theme: { extend: {} },
  plugins: []
};