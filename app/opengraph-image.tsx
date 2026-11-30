import { ImageResponse } from "next/og"

export const alt = "DarkLup — design system for agents"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const FONT_SIZE = 210

const DARK_LETTERS = [
  { char: "D", color: "#f5f5f5" },
  { char: "A", color: "#c4c4c4" },
  { char: "R", color: "#8a8a8a" },
  { char: "K", color: "#4a4a4a" },
]

const LUP_LETTERS = [
  { char: "L", color: "#1a6dff" },
  { char: "U", color: "#ffffff" },
  { char: "P", color: "#4a9bff" },
]

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#121212",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", position: "relative", alignItems: "flex-start" }}>
          <div style={{ display: "flex", fontSize: FONT_SIZE, lineHeight: 1, letterSpacing: -6 }}>
            {DARK_LETTERS.map(({ char, color }) => (
              <span key={char} style={{ color }}>
                {char}
              </span>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 64,
              marginLeft: -64,
              fontSize: FONT_SIZE,
              lineHeight: 1,
              letterSpacing: -6,
            }}
          >
            {LUP_LETTERS.map(({ char, color }) => (
              <span key={char} style={{ color }}>
                {char}
              </span>
            ))}
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 176,
              height: 8,
              background: "linear-gradient(90deg, #0a5cff, #3b8bff)",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            right: 64,
            bottom: 52,
            display: "flex",
            fontSize: 30,
            fontWeight: 600,
            color: "#ffffff",
          }}
        >
          Design system for agents
        </div>
      </div>
    ),
    size,
  )
}
