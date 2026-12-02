import Image from "next/image";
import Link from "next/link";

const AboutSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 items-center gap-0">

        {/* School Image */}
        <div className="relative h-[350px] md:h-[420px] rounded-xl overflow-hidden">
          <Image
            src="/schoolimage.jpg"
            alt="Moria Government Primary School"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* About Content */}
        <div className="relative md:-ml-20 bg-white border border-default-200 rounded-xl shadow-xl p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            প্রতিষ্ঠান সম্পর্কে
          </h2>

          <div className="w-20 h-1 bg-primary rounded-full my-4" />

          <p className="text-default-500 leading-8 text-justify line-clamp-6">
            মড়িয়া সরকারি প্রাথমিক বিদ্যালয় বগুড়া জেলার গাবতলী
            উপজেলায় অবস্থিত একটি ঐতিহ্যবাহী শিক্ষাপ্রতিষ্ঠান।
            শিক্ষার্থীদের মানসম্মত শিক্ষা, নৈতিকতা ও মানবিক
            মূল্যবোধ বিকাশে বিদ্যালয়টি নিরলসভাবে কাজ করে যাচ্ছে।
            দক্ষ শিক্ষকমণ্ডলীর আন্তরিক প্রচেষ্টায় শিক্ষার্থীদের
            মেধা ও সৃজনশীলতা বিকাশে বিভিন্ন কার্যক্রম পরিচালিত হয়।
          </p>

          <Link
            href="/about"
            className="inline-block mt-5 px-6 py-3 rounded-full bg-[#019165] text-white font-semibold hover:opacity-80 transition"
          >
            বিস্তারিত পড়ুন →
          </Link>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;