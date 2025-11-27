import React from "react";

export const Message = () => {
    return (
        <section id="message" className="py-20 md:py-32 px-4 bg-[#fcfcfb]">
            <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 md:gap-24">
                <div className="w-full md:w-1/2 relative">
                    <div className="relative aspect-[3/4] md:aspect-square w-full max-w-md mx-auto overflow-hidden rounded-lg shadow-xl">
                        <img
                            src="/images/message.jpg"
                            alt="Representative"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {/* Decorative element */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-beige -z-10 rounded-full opacity-50 hidden md:block"></div>
                    <div className="absolute -top-6 -left-6 w-20 h-20 bg-accent/20 -z-10 rounded-full hidden md:block"></div>
                </div>

                <div className="w-full md:w-1/2">
                    <span className="text-accent font-medium tracking-widest text-sm mb-4 block">
                        MESSAGE
                    </span>
                    <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-8 font-medium leading-tight">
                        みんなが帰りたくなる
                        <br />
                        「第二の家」をつくりたい。
                    </h2>
                    <div className="text-gray-600 text-sm leading-loose font-sans">
                        <p>
                            私は、現在大学病院で内科医をしております。全身を診られるようになりたいという思いから内科医になりましたが、学生の頃から精神科への興味もありました。グループホームや就労継続支援型での職場体験で利用者様と交流して、思ったことは素直でまっすぐな方が多いということです。そんな温かい人たちに向けて、現在の生きにくい世の中で何か自分のできることをしたいという思いは消えず、グループホームの設立をすることを決意しました。内科医として得た知識と経験を活かし、誰もが安心して寝られる場所。地域の中で共に暮らす仲間たちと週起きて、昼は誰かのために働いて、夜はみんなで笑いながらご飯を食べる。こんな当たり前の幸せを、いつまでも送れる場所。みんなが帰りたくなる「第二の家」を目指します。
                        </p>
                    </div>
                    <div className="mt-10 flex flex-col items-end">
                        <span className="text-base font-serif text-gray-800 mb-2">
                            株式会社 未来の郷
                        </span>
                        <span className="text-lg font-serif font-bold">
                            代表取締役 吉川嘉之
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};
