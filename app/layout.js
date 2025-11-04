'use client'
import './globals.css'
import Beams from "@/Components/mini/Beams";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <div style={{
          position:"fixed",
          inset:0,
          zIndex:-1,
          pointerEvents:"none"
        }}>
          <Beams
            beamWidth={2}
            beamHeight={15}
            beamNumber={12}
            lightColor="#ffffff"
            speed={2}
            noiseIntensity={1.75}
            scale={0.2}
            rotation={0}
          />
        </div>

        {children}

      </body>
    </html>
  )
}
