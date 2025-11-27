import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const Recruit = () => {
    const navigate = useNavigate();

    return (
        <section id="recruit" className="py-20 bg-white px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-2xl md:text-3xl font-serif text-gray-800 tracking-wider mb-2">
                        採用情報
                    </h2>
                    <span className="text-xs text-gray-400 uppercase tracking-widest">
                        Recruitment
                    </span>
                </div>

                <div className="bg-beige rounded-xl p-8 md:p-12 shadow-sm">
                    <div className="text-center mb-8">
                        <h3 className="text-xl md:text-2xl font-serif font-bold text-gray-800 mb-4">
                            一緒に未来を創る仲間を募集しています
                        </h3>
                        <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
                            株式会社 未来の郷では、障がいを持つ方々の自立をサポートする
                            熱意あるスタッフを募集しています。
                            一人ひとりに寄り添い、共に成長できる環境で、
                            あなたの経験とスキルを活かしてみませんか？
                        </p>
                    </div>

                    <div className="flex justify-center mt-10">
                        <button
                            onClick={() => navigate("/recruit")}
                            className="group flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 shadow-md hover:shadow-lg"
                        >
                            詳細を見る
                            <ArrowRight
                                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

