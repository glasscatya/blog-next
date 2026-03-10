/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./layouts/**/*.html", "./content/**/*.md", "./assets/js/**/*.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#7baedc",
          soft: "#e0f2fe",
          mist: "#f5f9fd"
        },
        dark: {
          bg: "#0f1724",
          card: "#152130",
          accent: "#edf5ff",
          text: "#9fb3c8"
        },
        light: {
          bg: "#f5f9fd",
          accent: "#2c3e50",
          text: "#64748b"
        }
      },
      fontFamily: {
        sans: [
          '"Noto Sans SC"',
          'Inter',
          'system-ui',
          'sans-serif'
        ]
      },
      boxShadow: {
        glass: "0 12px 36px rgba(123, 174, 220, 0.14)",
        "glass-dark": "0 18px 44px rgba(2, 8, 23, 0.3)"
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": theme("colors.light.text"),
            "--tw-prose-headings": theme("colors.light.accent"),
            "--tw-prose-links": theme("colors.light.accent"),
            "--tw-prose-code": theme("colors.light.accent"),
            "--tw-prose-pre-bg": "#0f172a",
            maxWidth: "74ch",
            lineHeight: "1.85",
            letterSpacing: "-0.01em",
            p: {
              marginTop: "1.25em",
              marginBottom: "1.25em"
            },
            h1: {
              fontWeight: "800",
              letterSpacing: "-0.04em"
            },
            "h2, h3, h4": {
              fontWeight: "700",
              letterSpacing: "-0.03em"
            },
            code: {
              fontWeight: "500"
            },
            pre: {
              borderRadius: theme("borderRadius.3xl")
            }
          }
        },
        invert: {
          css: {
            "--tw-prose-body": theme("colors.dark.text"),
            "--tw-prose-headings": theme("colors.dark.accent"),
            "--tw-prose-links": theme("colors.dark.accent"),
            "--tw-prose-code": theme("colors.dark.accent"),
            "--tw-prose-pre-bg": "#0b1120"
          }
        }
      })
    }
  },
  plugins: [
    require("@tailwindcss/typography")
  ]
};
