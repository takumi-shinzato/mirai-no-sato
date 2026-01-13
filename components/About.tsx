import React from "react";

export const About = () => {
    return (
        <section
            id="about"
            className="bg-[#fcfcfb] w-full relative pt-0 md:pt-0"
        >
            <div className="flex flex-col md:flex-row h-auto md:h-[700px]">
                {/* Left Content */}
                <div className="w-full md:w-1/2 px-16 md:px-24 py-12 md:py-20 flex flex-col justify-center items-center">
                    <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-8 font-medium">
                        グループホーム「未来の郷」について
                    </h2>
                    <div className="text-gray-600 mb-10 text-sm md:text-base tracking-wide font-sans max-w-lg">
                        <p className="leading-[2.5]">
                            私たちは、知的、発達、精神の障がいを持つ方へ、自立のためのサポートを行います。医師である代表吉川の知識から、1人1人にフォーカスした個別支援計画の制作をサポートしているため、利用者様に合わせた支援が可能です。新しい論文など最新の医学にも触れ、支援の方法を常にアップデートしていきます。また、就労継続支援や政府の様々なサービスをわかりやすく提案し、申請のお手伝いをします。
                        </p>
                    </div>
                </div>

                {/* Right Image */}
                <div className="w-full md:w-1/2 h-80 md:h-full relative overflow-hidden">
                    <img
                        src="/images/about.jpg"
                        alt="Modern facility exterior"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
};
