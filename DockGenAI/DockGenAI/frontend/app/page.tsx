import DockGenForm from "./components/DockGenForm";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-6 text-blue-700">DockGen AI 🐳</h1>
      <DockGenForm />
    </main>
  );
}