import React from "react";

export const Message = () => {
    return (
        <section id="message" className="py-20 md:py-32 px-8 bg-white">
            <div className="max-w-4xl mx-auto">
                <div className="w-full">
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
                            私は、現在大学病院で内科医をしております。全身を診られるようになりたいという思いから内科医になりましたが、学生の頃から精神科への興味もありました。グループホームや就労継続支援型での職場体験で利用者様と交流して、思ったことは素直でまっすぐな方が多いということです。そんな温かい人たちに向けて、現在の生きにくい世の中で何か自分のできることをしたいという思いは消えず、グループホームの設立をすることを決意しました。地域の中で共に暮らす仲間たちと朝起きて、昼は誰かのために働いて、夜はみんなで笑いながらご飯を食べ、安心して眠れる場所。こんな当たり前の幸せを、いつまでも送れる場所。みんなが何があっても帰りたくなる「第二の家」を目指します。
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
