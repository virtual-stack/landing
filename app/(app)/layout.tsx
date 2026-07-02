export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <div className="phone">
        <StatusBar />
        <div className="screen">{children}</div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="status-dots">
        <span className="status-dot" />
        <span className="status-dot" />
        <span className="status-dot" />
      </div>
    </div>
  );
}
