"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
export default function MapView() {
  const [split, setSplit] = useState(50);
  const [point, setPoint] = useState([50, 50]);
  const [scenes, setScenes] = useState<Record<number, ImageData>>({});
  function load(image: HTMLImageElement, day: number) {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    setScenes((prev) => ({ ...prev, [day]: pixels }));
  }
  return (
    <section className="ocean">
      <div className="wrap comparison">
        <div>
          <div className="eyebrow">Interactive map / 01</div>
          <h2>Karakoram from orbit</h2>
          <p>
            Move the divider to compare two Terra MODIS scenes. Select a point
            to read approximate coordinates. Cloud cover, viewing angle and
            image seams can change how snow appears.
          </p>
          <p>
            Visual comparison only. These scenes cannot establish a glacier
            trend or hazard level.
          </p>
          <Link href="/datasets/karakoram-scenes">
            Image sources and downloads ↗
          </Link>
        </div>
        <figure>
          <div
            className="map"
            onClick={(e) => {
              const b = e.currentTarget.getBoundingClientRect();
              setPoint([
                ((e.clientX - b.left) * 100) / b.width,
                ((e.clientY - b.top) * 100) / b.height,
              ]);
            }}
          >
            <Image
              fill
              sizes="(min-width:900px) 55vw, 100vw"
              unoptimized
              onLoad={(e) => load(e.currentTarget, 16)}
              src="/karakoram-16.jpg"
              alt="Karakoram terrain, 16 October 2024"
            />
            <Image
              fill
              sizes="(min-width:900px) 55vw, 100vw"
              unoptimized
              onLoad={(e) => load(e.currentTarget, 15)}
              src="/karakoram.jpg"
              style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
              alt="Same extent on 15 October 2024"
            />
            <div className="divider" style={{ left: split + "%" }} />
            <button
              aria-label="Coordinate cursor. Use arrow keys to move"
              style={{ left: point[0] + "%", top: point[1] + "%" }}
              onKeyDown={(e) => {
                const d = [
                  "ArrowLeft",
                  "ArrowRight",
                  "ArrowUp",
                  "ArrowDown",
                ].indexOf(e.key);
                if (d < 0) return;
                e.preventDefault();
                setPoint(
                  point.map((v, i) =>
                    Math.floor(d / 2) === i
                      ? Math.max(0, Math.min(100, v + (d % 2 ? 1 : -1)))
                      : v,
                  ),
                );
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <input
            aria-label="Image divider"
            type="range"
            value={split}
            onChange={(e) => setSplit(+e.target.value)}
          />
          <figcaption>
            15 Oct 2024{" "}
            <output>
              {(37 - point[1] * 0.02).toFixed(2)}° N ·{" "}
              {(73 + point[0] * 0.03).toFixed(2)}° E
            </output>
            16 Oct 2024
          </figcaption>
          <small>NASA EOSDIS GIBS · Terra MODIS · True color</small>
          <div className="samples">
            JPEG brightness at cursor (0-255)
            {[15, 16].map((day) => {
              const img = scenes[day];
              if (!img) return null;
              const x = Math.round((point[0] * (img.width - 1)) / 100),
                y = Math.round((point[1] * (img.height - 1)) / 100);
              const offset = (y * img.width + x) * 4;
              const [r, g, b] = img.data.subarray(offset, offset + 3);
              const value = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
              return (
                <label key={day}>
                  {day} Oct <meter min={0} max={255} value={value} />
                  {value}
                </label>
              );
            })}
            <p>
              Display brightness only. These values do not measure reflectance
              or ice thickness.
            </p>
          </div>
        </figure>
      </div>
    </section>
  );
}
