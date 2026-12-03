const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    "@csstools/postcss-cascade-layers": {},
    "postcss-preset-env": {
      stage: 2,
      browsers: ["ios_saf >= 12", "safari >= 12", "chrome >= 70", "android >= 70"],
      features: {
        "cascade-layers": false,
      },
    },
  },
};

export default config;

