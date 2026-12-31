import Footer from "@/components/ui/Footer";

// Placeholder until feat/home-page builds the language picker
export default function HomePage() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-page flex-1 flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted">
          Welcome to Koe
        </p>
        <h1 className="text-3xl font-semibold">The place for learning languages</h1>
        <p className="text-muted">
          The new site is being built. Türkçe dersleri yakında burada.
        </p>
      </main>
      <Footer>Koe · The place for learning languages</Footer>
    </>
  );
}
