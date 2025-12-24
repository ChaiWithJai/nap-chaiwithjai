import IntakeForm from '@/components/IntakeForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600">
              <span className="text-lg font-bold text-white">N</span>
            </div>
            <span className="font-semibold text-slate-800">NAP</span>
          </div>
          <a
            href="https://chaiwithjai.com"
            className="text-sm text-slate-500 hover:text-slate-700"
          >
            by Jai Bhagat
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-teal-600 to-teal-700 py-12 text-white">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h1 className="mb-4 text-3xl font-bold md:text-4xl">
            Prepare for Your Next High-Stakes Moment
          </h1>
          <p className="text-lg text-teal-100">
            A 7-day action plan that matches breathwork techniques to your specific goal.
          </p>
          <p className="mt-2 text-sm text-teal-200">Free. No login required. Takes 2 minutes.</p>
        </div>
      </section>

      {/* Form */}
      <section className="py-8">
        <IntakeForm />
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-8">
        <div className="mx-auto max-w-4xl px-4 text-center text-sm text-slate-500">
          <p>
            The Neurosomatics Action Plan is based on evidence-based breathwork techniques.
          </p>
          <p className="mt-2">
            <a href="https://chaiwithjai.com" className="text-teal-600 hover:underline">
              chaiwithjai.com
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
