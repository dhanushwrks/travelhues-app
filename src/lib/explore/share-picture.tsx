import { ImageResponse } from "next/og";

export const shareSize = { width: 1200, height: 630 };

/** The picture chat apps and social sites show when someone shares a page. */
export function sharePicture({ title, note, rows }: { title: string; note: string; rows: { label: string; text: string }[] }) {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", padding: 64, background: "linear-gradient(#ee9f80, #fbe0bd)", color: "#121212" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 610 }}>
        <div style={{ display: "flex", fontSize: 32 }}>Travelhues</div>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 30 }}>{note}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, marginLeft: 56, width: 406 }}>
        {rows.slice(0, 5).map((row) => (
          <div key={`${row.label} ${row.text}`} style={{ display: "flex", flexDirection: "column", background: "#fff", borderRadius: 22, padding: "13px 22px" }}>
            <div style={{ display: "flex", fontSize: 20, color: "#b23a22" }}>{row.label}</div>
            <div style={{ display: "flex", fontSize: 25 }}>{row.text}</div>
          </div>
        ))}
      </div>
    </div>,
    shareSize,
  );
}
