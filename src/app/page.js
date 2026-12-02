import AcademicSpeech from "./academicSpeech/page";
import HeroSlider from "./components/HeroSlider";
import Notice from "./components/Notice";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <HeroSlider />

      <section className="grid grid-cols-1 md:grid-cols-10 gap-5">
        <div className="md:col-span-7">
          <AcademicSpeech />
        </div>

        <div className="md:col-span-3">
          <Notice />
        </div>
      </section>
    </main>
  );
}