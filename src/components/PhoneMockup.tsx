import type { CSSProperties, ReactNode } from "react";

import phoneFrame from "@/assets/phone-frame.png";
import type { Shot } from "@/assets/shots";

type Chip = { label: string; className: string };

type Props = {
  /** One screenshot for both themes. Use `shot` instead to follow the site theme. */
  src?: string;
  /** A light and a dark screenshot; the one matching the site theme is shown. */
  shot?: Shot;
  alt: string;
  /** Turn around the vertical axis, in degrees. 0 = flat/front-facing. */
  rotateY?: number;
  /** Tilt around the horizontal axis, in degrees. 0 = flat/front-facing. */
  rotateX?: number;
  floatDelay?: string;
  floatDuration?: string;
  chips?: Chip[];
  /** "frame": a photo of a real phone body (phone-frame.png) laid over the screenshot. */
  finish?: "dark" | "frame";
  /** Colour under the app in the frame's gesture area; match the screenshot's bottom bar. */
  screenFill?: string;
  className?: string;
  children?: ReactNode;
};

// True for a dark fill colour such as "#0f1827", so the gesture bar stays visible.
function isDark(hex: string): boolean {
  const n = parseInt(hex.replace("#", ""), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) < 128;
}

// The screen opening inside phone-frame.png (383 x 800, Pixel style, side keys thickened), in percent of the image.
const FRAME_SCREEN = { left: "4.44%", top: "2.13%", width: "89.56%", height: "95.75%" };

const SIDE_KEY_STYLE_L = {
  background: "linear-gradient(90deg, #0c0c10, #3a3a44 55%, #1c1c24)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15)",
};
const SIDE_KEY_STYLE_R = {
  background: "linear-gradient(270deg, #0c0c10, #3a3a44 55%, #1c1c24)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15)",
};

/**
 * Realistic modern Android phone frame.
 * - 9:19.5 body; the screenshot fills the glass with object-cover + object-top
 *   so the status bar sits under the punch-hole.
 * - Thin metal rim, dark bezel, side keys, glass specular, contact shadow.
 * - Flat by default (rotateX/rotateY = 0); pass small angles only where wanted.
 */
export function PhoneMockup({
  src,
  shot,
  alt,
  rotateY = 0,
  rotateX = 0,
  floatDelay = "0s",
  floatDuration = "6s",
  chips = [],
  finish = "dark",
  screenFill = "#ffffff",
  className = "",
  children,
}: Props) {
  return (
    <div className={`relative ${className}`} style={{ perspective: "1600px" }}>
      <div
        className="float-shot relative mx-auto w-full"
        style={{
          animationDelay: floatDelay,
          animationDuration: floatDuration,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="relative mx-auto w-full"
          style={{
            transform: `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {finish === "frame" ? (
            <div className="phone-frame relative w-full" style={{ aspectRatio: "383 / 800" }}>
              <div
                className={`absolute overflow-hidden ${shot ? "shot-screen" : ""}`}
                style={{
                  ...FRAME_SCREEN,
                  borderRadius: "13% / 6%",
                  ...(shot
                    ? ({ "--fill-l": shot.fillLight, "--fill-d": shot.fillDark } as CSSProperties)
                    : { background: screenFill }),
                }}
              >
                {/* Screenshots end in an 80px Android nav bar (720 x 1612); show the app
                    part only, full width, and let a gesture area in the app's colour fill the rest. */}
                <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ aspectRatio: "720 / 1532" }}>
                  {shot ? (
                    <>
                      <img src={shot.light} alt={alt} loading="lazy" draggable={false} className="theme-light pointer-events-none block w-full select-none" />
                      <img src={shot.dark} alt={alt} loading="lazy" draggable={false} className="theme-dark pointer-events-none w-full select-none" />
                    </>
                  ) : (
                    <img
                      src={src}
                      alt={alt}
                      loading="lazy"
                      draggable={false}
                      className="pointer-events-none block w-full select-none"
                    />
                  )}
                </div>
                {shot ? (
                  <>
                    <span aria-hidden className={`theme-light absolute bottom-[1.3%] left-1/2 h-[3px] w-[32%] -translate-x-1/2 rounded-full ${isDark(shot.fillLight) ? "bg-white/70" : "bg-black/70"}`} />
                    <span aria-hidden className={`theme-dark absolute bottom-[1.3%] left-1/2 h-[3px] w-[32%] -translate-x-1/2 rounded-full ${isDark(shot.fillDark) ? "bg-white/70" : "bg-black/70"}`} />
                  </>
                ) : (
                  <span
                    aria-hidden
                    className={`absolute bottom-[1.3%] left-1/2 h-[3px] w-[32%] -translate-x-1/2 rounded-full ${isDark(screenFill) ? "bg-white/70" : "bg-black/70"}`}
                  />
                )}
                {/* glass highlight; on a turned phone the far side is a little darker */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: [
                      "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, transparent 32%)",
                      rotateY
                        ? `linear-gradient(${rotateY > 0 ? "90deg" : "270deg"}, transparent 40%, rgba(15,23,42,${Math.min(Math.abs(rotateY) / 80, 0.25)}) 100%)`
                        : "",
                    ]
                      .filter(Boolean)
                      .join(", "),
                  }}
                />
              </div>
              <img
                src={phoneFrame}
                alt=""
                aria-hidden
                draggable={false}
                className="frame-img pointer-events-none absolute inset-0 h-full w-full select-none"
                style={{
                  filter:
                    "drop-shadow(0 0 1px rgba(15,23,42,0.22))",
                }}
              />
            </div>
          ) : (
            <>
              {/* side keys: volume up/down on the left, power on the right */}
              <span
                aria-hidden
                className="absolute -left-[2.5px] top-[18%] z-10 h-[5.5%] w-[2.5px] rounded-l-[1px]"
                style={SIDE_KEY_STYLE_L}
              />
              <span
                aria-hidden
                className="absolute -left-[2.5px] top-[26%] z-10 h-[9%] w-[2.5px] rounded-l-[1px]"
                style={SIDE_KEY_STYLE_L}
              />
              <span
                aria-hidden
                className="absolute -right-[2.5px] top-[28%] z-10 h-[12%] w-[2.5px] rounded-r-[1px]"
                style={SIDE_KEY_STYLE_R}
              />

              {/* outer metal chassis */}
              <div
                className="relative w-full overflow-hidden rounded-[2.55rem]"
                style={{
                  aspectRatio: "9 / 19.5",
                  background: "#1c1c24",
                  padding: "2.5px",
                  boxShadow: [
                    "0 50px 80px -30px rgba(0,0,0,0.7)",
                    "0 20px 36px -16px rgba(0,0,0,0.55)",
                    "0 0 0 1px rgba(255,255,255,0.04)",
                    "inset 0 1px 0 rgba(255,255,255,0.22)",
                    "inset 0 -1px 0 rgba(0,0,0,0.5)",
                  ].join(", "),
                }}
              >
                {/* black bezel */}
                <div
                  className="relative h-full w-full overflow-hidden rounded-[2.4rem]"
                  style={{
                    background: "#050507",
                    padding: "6px",
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04)",
                  }}
                >
                  {/* active screen */}
                  <div
                    className="relative h-full w-full overflow-hidden rounded-[2.05rem] bg-black"
                    style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
                  >
                    <img
                      src={src}
                      alt={alt}
                      loading="lazy"
                      draggable={false}
                      className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-top"
                    />

                    {/* punch-hole camera */}
                    <div aria-hidden className="absolute left-1/2 top-[9px] z-20 -translate-x-1/2">
                      <div
                        className="size-[11px] rounded-full"
                        style={{
                          background: "#050508",
                          boxShadow:
                            "0 0 0 1.5px #0a0a0c, 0 0 0 2.5px rgba(255,255,255,0.04), inset 0 0 0 1px rgba(255,255,255,0.04)",
                        }}
                      />
                    </div>

                    {/* glass specular highlight */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 z-10"
                      style={{
                        background:
                          "linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 22%, transparent 40%, transparent 78%, rgba(255,255,255,0.04) 100%)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* floating status chips */}
          {chips.map((c) => (
            <div
              key={c.label}
              className={`absolute z-30 flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[12.5px] font-medium text-white ${c.className}`}
              style={{
                background: "rgba(10, 14, 18, 0.78)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                boxShadow:
                  "0 16px 36px -14px rgba(0,0,0,0.65), inset 0 0 0 1px rgba(255,255,255,0.1)",
              }}
            >
              <span className="size-1.5 rounded-full bg-accent-bright" />
              {c.label}
            </div>
          ))}
          {children}
        </div>

        {/* soft ground contact shadow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-3 left-1/2 h-5 w-[70%] -translate-x-1/2 rounded-[50%] blur-2xl"
          style={{ background: "rgba(0,0,0,0.45)" }}
        />
      </div>
    </div>
  );
}
