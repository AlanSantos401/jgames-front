import logo from "../assets/logo.png"

export function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-slate-950">
      <img
        src={logo}
        alt="Logo"
        className="w-25 h-20 animate-pulse"
      />
    </div>
  );
}