import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Astrale – Web, mobile, IT & AI studio in Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const png = await readFile(join(process.cwd(), "public/brand/astrale-logo-dark.png"));
  const logo = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#F3F6FB",
          background:
            "radial-gradient(60% 80% at 80% 40%, rgba(55,142,247,.35), transparent 70%), radial-gradient(40% 60% at 95% 80%, rgba(69,219,255,.25), transparent 70%), #060A14",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={352} height={120} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, maxWidth: 900 }}>
            We turn bold ideas into digital products that move business forward.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#AEB8CC" }}>
            Websites · Mobile apps · E-commerce · IT infrastructure · AI automation
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#6CC8FF", letterSpacing: 3 }}>PORUR, CHENNAI · ASTRALE.IN</div>
      </div>
    ),
    size,
  );
}
