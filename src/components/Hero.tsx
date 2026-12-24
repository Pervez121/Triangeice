import { preferences } from "@/src/lib/preferences";
import Image from "next/image";
import Button from "./Button";
export default async function Hero() {
  const v = await preferences();
  const passu = v["Hero image"] === "/passu-glacier.jpg";
  return (
    <section className={passu ? "hero passu" : "hero"}>
      <Image
        src={v["Hero image"]}
        unoptimized={v["Hero image"].startsWith("/brand/")}
        alt={
          passu
            ? "Crevassed ice of Passu Glacier beneath a steep rock face in Hunza, Pakistan"
            : ""
        }
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {passu && (
        <svg
          className="contours"
          viewBox="0 0 500 250"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
        >
          {Array.from({ length: 19 }, (_, i) => (
            <path
              key={i}
              transform={`translate(${i * 7} ${i * 8})`}
              d="M-140 -144 C70 -120 18 30 137 14 S235 112 343 60 S431 101 527 128"
            />
          ))}
        </svg>
      )}
      <div className="wrap">
        <div className="eyebrow">{v.Kicker}</div>
        <h1>
          {v.Headline} <em>{v["Highlighted line"]}</em>
        </h1>
        <p>{v.Introduction}</p>
        <div className="actions">
          <Button href={"/" + v["Primary destination"]}>
            {v["Primary button"]} <span aria-hidden>→</span>
          </Button>
          <Button href={"/" + v["Secondary destination"]} variant="secondary">
            {v["Secondary button"]}
          </Button>
        </div>
      </div>
      {passu && (
        <div className="wrap glacier-note">
          <div className="place">
            <svg
              viewBox="0 0 24 24"
              width="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8" />
              <circle cx="12" cy="12" r="2" />
              <path d="M12 0v6m0 12v6M0 12h6m12 0h6" />
            </svg>
            Passu Glacier, Hunza
          </div>
          <a
            className="coordinates"
            href="https://www.openstreetmap.org/?mlat=36.47&mlon=74.77#map=12/36.47/74.77"
            aria-label="View approximate location of Passu Glacier on OpenStreetMap"
          >
            36.47&deg; N &middot; 74.77&deg; E
          </a>
          <div className="credit">
            <a href="https://commons.wikimedia.org/wiki/File:Passu_Glacier_view.jpg">
              Fbandhani
            </a>
            {" "}&middot; Cropped &amp; shaded &middot;{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">
              CC BY-SA 4.0
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
