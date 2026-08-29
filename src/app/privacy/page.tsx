export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold">Privacy</h1>
      <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-400">
        TechPulse stores accounts, stories, claps, follows, lists, highlights, mutes, and reading
        history in PostgreSQL. Session identity is an HTTP-only cookie. There is no third-party
        analytics in this demo.
      </p>
      <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-400">
        You can hide profile activity in Settings. Muting a writer removes their stories from your
        For you feed.
      </p>
    </div>
  );
}
