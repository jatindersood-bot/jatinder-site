export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold mb-4">Jatinder Mahindra</h1>

      <p className="text-lg text-gray-600 mb-6">
        Senior Product Manager focused on data-driven product strategy,
        experimentation, and cross-functional leadership.
      </p>

      <div className="flex gap-4">
        <a
          href="/ask"
          className="px-4 py-2 border rounded-lg hover:bg-gray-100"
        >
          Ask My CV (AI)
        </a>

        <a
          href="https://www.linkedin.com/"
          className="px-4 py-2 border rounded-lg hover:bg-gray-100"
        >
          LinkedIn
        </a>
      </div>
    </main>
  );
}