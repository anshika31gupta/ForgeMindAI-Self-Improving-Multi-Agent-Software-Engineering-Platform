export default function Dashboard() {
  return (
    <div className="flex h-screen flex-col">
      <header className="border-b border-[#1f2833] bg-[#0b0c10] px-6 py-4">
        <h1 className="text-xl font-semibold tracking-tight text-white">
          ForgeMind AI Control Desk
        </h1>
      </header>
      <main className="flex-1 p-6">
        <p className="text-sm text-gray-400">
          Day-0 scaffold active. Ready to mount live Hermes and agent telemetry channels.
        </p>
      </main>
    </div>
  );
}
