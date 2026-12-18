import { ImageResponse } from "next/og";

import { birdOutline } from "@/components/identity-logo";
import { name } from "@/lib/utils";

export const dynamic = "force-static";
export const alt = "Obed D. A. Forkuo and the Owbird mark";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          padding: "0 84px",
          color: "#f0f4fa",
          fontFamily: "sans-serif",
          background: "radial-gradient(ellipse at 76% 46%, #123627 0%, #101b23 40%, #080b11 73%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 570, gap: 24 }}>
          <div style={{ display: "flex", color: "#54d88d", fontSize: 23, letterSpacing: 5 }}>
            OWBIRD.DEV
          </div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3 }}>
            {name}
          </div>
          <div style={{ display: "flex", color: "#b1c2bf", fontSize: 23 }}>
            Software Engineer · Independent Researcher
          </div>
        </div>
        <div
          style={{
            display: "flex",
            position: "absolute",
            right: 64,
            top: 93,
            width: 450,
            height: 444,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ position: "absolute", width: 438, height: 184, border: "1px solid #508f73", borderRadius: "50%", transform: "rotate(-29deg)" }} />
          <div style={{ position: "absolute", width: 401, height: 211, border: "1px solid #36576b", borderRadius: "50%", transform: "rotate(26deg)" }} />
          <svg width="307" height="155" viewBox="0 0 312.5 158" fill="#e4f4eb">
            <path d={birdOutline} />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
