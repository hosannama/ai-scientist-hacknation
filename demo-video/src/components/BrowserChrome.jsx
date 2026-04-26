import { FONT } from "../constants";

export const BrowserChrome = ({ children, url = "labprocure.app" }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      borderRadius: 10,
      overflow: "hidden",
      boxShadow: "0 30px 60px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.1)",
    }}
  >
    {/* Chrome bar */}
    <div
      style={{
        height: 38,
        background: "#e8eaed",
        display: "flex",
        alignItems: "center",
        padding: "0 14px",
        gap: 6,
        flexShrink: 0,
      }}
    >
      <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57" }} />
      <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e" }} />
      <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840" }} />
      <div
        style={{
          flex: 1,
          margin: "0 10px",
          height: 24,
          background: "#fff",
          borderRadius: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          color: "#374151",
          fontFamily: FONT.mono,
          border: "1px solid rgba(0,0,0,0.1)",
        }}
      >
        🔒 {url}
      </div>
    </div>
    {/* Page content */}
    <div style={{ flex: 1, overflow: "hidden", background: "#f8fafc" }}>
      {children}
    </div>
  </div>
);
