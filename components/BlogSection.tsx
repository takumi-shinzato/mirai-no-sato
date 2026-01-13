import React from "react";
import { ArrowRight } from "lucide-react";

export const BlogSection = () => {
    return (
        <section id="blog" className="py-20 md:py-32 bg-[#fcfcfb]">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <div className="mb-10">
                    <h2 className="text-2xl font-serif text-gray-800 tracking-wider mb-2">
                        日々のこと
                    </h2>
                    <span className="text-xs text-gray-400 uppercase tracking-widest">
                        Blog
                    </span>
                </div>

                {/* ブログ記事のプレースホルダー */}
                <div className="border-t border-gray-300 py-12 text-gray-500 text-sm tracking-wider">
                    記事はまだありません
                </div>

                <div className="mt-8">
                    <a href="#" className="group inline-flex items-center gap-4 px-12 py-3 bg-transparent border border-gray-400 rounded-full text-sm text-gray-600 hover:border-gray-600 hover:bg-white transition-all duration-300 tracking-widest">
                        一覧を見る
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
    );
};
