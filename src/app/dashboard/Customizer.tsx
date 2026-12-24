"use client";
import { useState, useEffect } from "react";
import {
  assets,
  defaults,
  options,
  panels,
  theme,
  limit,
  longField,
  Values,
} from "@/src/lib/customize";
import { customize } from "./customize";
import Image from "next/image";
function Upload({ name, url }: { name: string; url: string }) {
  const [src, set] = useState(url);
  useEffect(
    () => () => {
      if (src.startsWith("blob:")) URL.revokeObjectURL(src);
    },
    [src],
  );
  return (
    <div className="upload">
      <div className={name === "Light logo" ? "swatch night" : "swatch"}>
        <Image
          src={src}
          alt={name + " preview"}
          width={250}
          height={90}
          unoptimized
        />
      </div>
      <label>
        {name}
        <input
          name={name}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(e) => {
            const f = e.target.files?.[0];
            set(f ? URL.createObjectURL(f) : url);
          }}
        />
      </label>
      {url !== assets[name] && (
        <label>
          <input type="checkbox" name={"restore " + name} /> Restore original{" "}
          {name.toLowerCase()}
        </label>
      )}
    </div>
  );
}
export default function Customizer({
  values,
  tab,
  panel,
}: {
  values: Values;
  tab: string;
  panel: string;
}) {
  const [v, set] = useState(values),
    [pending, wait] = useState(false),
    [error, report] = useState("");
  const keys = panels[tab][panel];
  return (
    <form
      className="box customize"
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        if (
          (e.nativeEvent as SubmitEvent).submitter?.getAttribute("name") ===
          "reset"
        ) {
          if (!confirm("Restore the original settings for " + panel + "?"))
            return;
          data.set("reset", "yes");
        } else if (
          [...data.values()].reduce<number>(
            (sum, f) => sum + (typeof f === "string" ? 0 : f.size),
            0,
          ) > 800000
        ) {
          report(
            "Upload up to 800 KB per save. Save larger sets one image at a time.",
          );
          return;
        }
        wait(true);
        report("");
        try {
          const problem = await customize(data);
          if (problem) report(problem);
          else
            window.location.assign(
              "/dashboard?" + new URLSearchParams({ tab, panel, saved: "1" }),
            );
        } catch {
          report(
            "Could not confirm the save. Reload and check before retrying.",
          );
        } finally {
          wait(false);
        }
      }}
    >
      <input name="tab" type="hidden" value={tab} />
      <input name="panel" type="hidden" value={panel} />
      <h2>{panel}</h2>
      {panel === "Branding" && (
        <p>
          PNG, JPEG or WebP · 800 KB per save. Use wide transparent logos, a
          square favicon and a landscape hero photo.
        </p>
      )}
      {["Theme", "Typography"].includes(panel) && (
        <div className="sample" style={theme(v)}>
          <span>Live preview</span>
          <h3>{v.Headline}</h3>
          <p>{v.Introduction}</p>
          <b>{v["Primary button"]}</b>
        </div>
      )}
      {keys.map((k) => {
        const common = {
          name: k,
          value: v[k],
          onChange: (
            e: React.ChangeEvent<
              HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
            >,
          ) => set({ ...v, [k]: e.target.value }),
        };
        if (Object.hasOwn(assets, k))
          return <Upload key={k} name={k} url={v[k]} />;
        if (k.startsWith("Show "))
          return (
            <label key={k}>
              <input type="checkbox" defaultChecked={v[k] === "yes"} name={k} />{" "}
              {k}
            </label>
          );
        return (
          <label key={k}>
            {k}
            {options[k] ? (
              <select {...common}>
                {options[k].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : longField(k) ? (
              <textarea {...common} rows={4} maxLength={limit(k)} required />
            ) : (
              <input
                {...common}
                maxLength={limit(k)}
                type={
                  k === "LinkedIn"
                    ? "url"
                    : k.endsWith(" color")
                      ? "color"
                      : "text"
                }
                required={
                  defaults[k] !== undefined &&
                  !["LinkedIn", "Highlighted line"].includes(k)
                }
              />
            )}
          </label>
        );
      })}
      {error && <p role="alert">{error}</p>}
      <div className="savebar">
        <button disabled={pending}>
          {pending ? "Saving…" : "Save changes"}
        </button>
        <button disabled={pending} name="reset" formNoValidate>
          Restore defaults
        </button>
      </div>
    </form>
  );
}
