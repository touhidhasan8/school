import React from "react";
import { BookOpen, } from "@gravity-ui/icons";
import { GraduationCap} from "@gravity-ui/icons";
import {PersonFill} from '@gravity-ui/icons';
import { Heart} from "@gravity-ui/icons";
import {LayoutRows3} from '@gravity-ui/icons';
import {Bulb} from '@gravity-ui/icons';
import {Hand} from '@gravity-ui/icons';
import {Star,} from "@gravity-ui/icons";

const features = [
  {
    icon: BookOpen,
    title: "মানসম্মত শিক্ষা",
    description:
      "শিক্ষার্থীদের যুগোপযোগী ও মানসম্মত শিক্ষা প্রদান।",
  },
  {
    icon: PersonFill,
    title: "দক্ষ শিক্ষকমণ্ডলী",
    description:
      "অভিজ্ঞ ও আন্তরিক শিক্ষকদের মাধ্যমে পাঠদান।",
  },
  {
    icon: Heart,
    title: "নৈতিক শিক্ষা",
    description:
      "নৈতিকতা, শৃঙ্খলা ও মানবিক মূল্যবোধের বিকাশ।",
  },
  {
    icon: LayoutRows3,
    title: "সহশিক্ষা কার্যক্রম",
    description:
      "খেলাধুলা, সাংস্কৃতিক অনুষ্ঠান ও বিভিন্ন প্রতিযোগিতা।",
  },
  {
    icon: Bulb,
    title: "সৃজনশীলতা বিকাশ",
    description:
      "শিক্ষার্থীদের মেধা ও প্রতিভা বিকাশে বিশেষ গুরুত্ব।",
  },
  {
    icon: Hand,
    title: "অভিভাবক সহযোগিতা",
    description:
      "শিক্ষার্থীদের উন্নয়নে অভিভাবকদের সঙ্গে সমন্বয়।",
  },
  {
    icon: Star,
    title: "আদর্শ মানুষ গঠন",
    description:
      "শিক্ষার্থীদের সুনাগরিক ও মানবিক মানুষ হিসেবে গড়ে তোলা।",
  },
];

export default function AboutPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">

      {/* Header */}
      <div className="text-center mb-10">
        <GraduationCap className="w-12 h-12 text-primary mx-auto mb-3" />

        <h1 className="text-2xl md:text-4xl font-bold text-foreground">
          আমাদের সম্পর্কে
        </h1>

        <p className="text-default-500 mt-3">
          মড়িয়া সরকারি প্রাথমিক বিদ্যালয়, গাবতলী, বগুড়া
        </p>
      </div>

      {/* About Paragraph */}
      <div className="border border-default-200 bg-content1 rounded-2xl p-6 md:p-8 mb-10">
        <h2 className="text-xl font-bold text-foreground mb-4">
          আমাদের পরিচিতি
        </h2>

        <p className="text-default-600 leading-8 text-justify">
          মড়িয়া সরকারি প্রাথমিক বিদ্যালয় বগুড়া জেলার গাবতলী
          উপজেলায় অবস্থিত একটি ঐতিহ্যবাহী শিক্ষাপ্রতিষ্ঠান।
          বিদ্যালয়টি এলাকার শিশুদের মানসম্মত প্রাথমিক শিক্ষা
          প্রদানে গুরুত্বপূর্ণ ভূমিকা পালন করে আসছে। দক্ষ ও
          আন্তরিক শিক্ষকমণ্ডলীর প্রচেষ্টায় শিক্ষার্থীদের মেধা,
          মনন, সৃজনশীলতা ও নৈতিক মূল্যবোধ বিকাশে আমরা
          নিরলসভাবে কাজ করে যাচ্ছি। শিক্ষার্থীদের সুশিক্ষিত,
          আদর্শ ও মানবিক মানুষ হিসেবে গড়ে তোলাই আমাদের
          মূল লক্ষ্য।
        </p>
      </div>

      {/* Features */}
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-foreground">
          আমাদের বিশেষ বৈশিষ্ট্য
        </h2>

        <p className="text-default-500 mt-2">
          শিক্ষার মান উন্নয়নে আমাদের অঙ্গীকার
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="group flex items-start gap-4 p-5 rounded-xl
              border border-default-200 bg-content1
              hover:border-primary hover:shadow-md
              transition-all duration-300"
            >
              <div className="shrink-0 p-3 rounded-lg bg-primary/10 text-primary">
                <Icon className="w-6 h-6" />
              </div>

              <div>
                <h3 className="font-bold text-foreground mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-default-500 leading-7">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}