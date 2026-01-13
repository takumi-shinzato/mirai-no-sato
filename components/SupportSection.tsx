import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export const SupportSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const accordionItems = [
        {
            title: "知的障がいを持つ方への向き合い方",
            subtitle: "――　知的障がい　――",
            color: "border-l-4 border-primary",
            content: (
                <>
                    <div className="text-gray-700 leading-relaxed space-y-6 mb-8">
                        <p>
                            今まで知的障がいの考え方では、「すべての項目で一定値を超えること」が求められてきました。しかし、本当に大切なのは、一人ひとりの個性ではないでしょうか。そこで、私たちは共同生活の中で、得意を一緒に見つけ、伸ばしていくことで地域社会で暮らしていくサポートをしていきます。
                        </p>
                    </div>

                    <div className="mt-10">
                        <h3 className="text-xl md:text-2xl font-serif text-gray-800 mb-6 border-b border-gray-200 pb-2">
                            知的障がいについて
                        </h3>
                        <div className="text-gray-700 leading-relaxed space-y-4">
                            <p>
                                重度の方から軽度で境界型である方、原因も完全に先天性であるダウン症などの染色体異常、フェニルケトン尿症などの遺伝子変異、また後天的な脳障がいで起きるものなど様々あります。
                            </p>
                            <p>
                                先天性といってもいわゆる親から子へ遺伝していくというわけではなく、正常な遺伝子の突然変異がほとんどです。人間は60兆個の細胞がありその一つ一つに10万個の遺伝情報を有しています。この膨大な数の遺伝子に異変が生じることは誰にでも起こりえるます。
                            </p>
                            <p>
                                知的障がいの方は今まで主に学校を卒業した後、在宅か施設の大きく分けて二つの選択肢がありました。在宅が難しいとされれば多くの場合施設に入所し一生を過ごしてきました。しかしここ最近は、グループホームが普及し地域で暮らすという三つ目の選択肢があります。
                            </p>
                            <p>
                                重症度によって支援の仕方は大きく変わってきます。多くは学童期から判明するもので普通の学校の勉強についていけない方はWISC等特別な検査を行い、特別支援学級に移ったりします。
                            </p>
                            <p>
                                重症度が比較的軽度な方はWISCで評価する項目の中の言語理解、知覚推理、処理速度、ワーキングメモリーが一様に弱いわけではく、何かは全く平均値であるようにも関わらず何かが低いといことは判定されることよよくあります。これら就労等を考えている方がいれば、得意、不得意を見極め、就職先のアドバイス、また得意なことを伸ばしていき、不得意なことの苦手意識を少しでも取り除いてあげられるよう支援をしていきます。
                            </p>
                        </div>
                    </div>

                    <div className="mt-10">
                        <h3 className="text-xl md:text-2xl font-serif text-gray-800 mb-6 border-b border-gray-200 pb-2">
                            支援・体制について
                        </h3>
                        <ul className="space-y-6 text-gray-700">
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・幅の広い相談体制
                                </h4>
                                <p className="leading-relaxed">
                                    外部の相談機関とのコミュニケーション方法を伝えることで、職員には話せない悩みにも対応します。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・障害者就労・生活支援センターの紹介
                                </h4>
                                <p className="leading-relaxed">
                                    就労に必要な技能の訓練や就労状況を知れます。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・成年後見制度の利用を検討
                                </h4>
                                <p className="leading-relaxed">
                                    将来を考え、家庭裁判所への申し立てを共に考えていきます。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・医療給付や経済期間的支援などの申請サポート
                                </h4>
                                <p className="leading-relaxed">
                                    障害基礎年金や免税金の特別措置、生活保護などの申請が必要な場合、お手伝いしていきます。
                                </p>
                            </li>
                        </ul>
                    </div>

                    <div className="mt-10">
                        <h3 className="text-xl md:text-2xl font-serif text-gray-800 mb-6 border-b border-gray-200 pb-2">
                            生活での支援
                        </h3>
                        <ul className="space-y-6 text-gray-700">
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・頼りやすい環境作り
                                </h4>
                                <p className="leading-relaxed">
                                    日常生活での会話を大切にしながら、自立のためのお手伝いをすることを大切にします。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・様々なスキルの習得するための楽しい体験
                                </h4>
                                <p className="leading-relaxed">
                                    楽しい経験と結びつけることで、繰り返しやすいと思えるカリキュラムを準備しております。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・体の負担にならないリラックスできる運動
                                </h4>
                                <p className="leading-relaxed">
                                    細かな動きを必要としないメニューで、心身ともに健康な状態を保っていきます。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・専門的な治療への対応
                                </h4>
                                <p className="leading-relaxed">
                                    言語聴覚士による言語療法、感覚統合療法など、必要に応じて瞬時に対応します。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・音楽療法の導入
                                </h4>
                                <p className="leading-relaxed">
                                    共有スペースでプロジェクターとスピーカーを使用ができ、音楽を楽しみながらレベルアップを目指します。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・コグトレ（
                                    <a
                                        href="https://cog-tr.net/cogtr/coget/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:text-blue-800 underline"
                                    >
                                        https://cog-tr.net/cogtr/coget/
                                    </a>
                                    ）／認知機能強化トレーニング
                                </h4>
                                <p className="leading-relaxed">
                                    コグトレは認知機能を構成する記憶、言語理解、注意、知覚、推論・判断のトレーニングになります。
                                </p>
                                <p className="leading-relaxed mt-2">
                                    一般的に学童期向けのものでありますが、大人でも一定の効果が確認できております。
                                </p>
                            </li>
                        </ul>
                    </div>
                </>
            ),
        },
        {
            title: "発達障がいを持つ方との向き合い方",
            subtitle: "――　自閉症スペクトラム症　――",
            color: "border-l-4 border-accent",
            content: (
                <>
                    <div className="text-gray-700 leading-relaxed space-y-6 mb-8">
                        <p>
                            現代の職場では、ある程度の総合力が求められ、苦労されている方が多いと思います。しかし自閉症の方の中には、ある1つの分野においてとてつもない興味や集中力で取り組める方が多くいます。例えばスティーブ・ジョブズ、アパレベト・アイシュシュタイン、トーマス・エジソンなどは同疾患であると言われております。これらの例は少し極端ですが性質的にはエンジニア、プログラマーなど専門的な知識が求められる職業に向いています。私たちは、一緒に生活する中で見えてくる興味や得意を、本人と共有することで社会とのつながりを増やせるような支援をしていきます。
                        </p>
                    </div>

                    <div className="mt-10">
                        <h3 className="text-xl md:text-2xl font-serif text-gray-800 mb-6 border-b border-gray-200 pb-2">
                            支援・体制について
                        </h3>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            上述の知的障がいの方への支援に加え、同疾患の方に向けたサポートを行います。
                        </p>
                        <ul className="space-y-6 text-gray-700">
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・刺激が少なりリラックスできる環境づくり
                                </h4>
                                <p className="leading-relaxed">
                                    音や光に少して敏感な方が多ぐそれを取り除いた環境づくりを目指します。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・過ごしやすいきれいな部屋作りサポート
                                </h4>
                                <p className="leading-relaxed">
                                    部屋をきれいにするという習慣を付けられるような支援をしていきます。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・バランスの良い食事
                                </h4>
                                <p className="leading-relaxed">
                                    好みなどのヒアリングを通して、栄養面の偏りがないバランスの取れた献立を一緒に作っていきます。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・会話をしやすい話し方
                                </h4>
                                <p className="leading-relaxed">
                                    行動を読むことお苦手で間接的な表現が伝わらないことがあります。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・見てわかるコミュニケーション
                                </h4>
                                <p className="leading-relaxed">
                                    聴覚でのコミュニケーションが苦手な方に対して、視覚を頼りに情報を届けられる工夫を行います。
                                </p>
                            </li>
                        </ul>
                    </div>
                </>
            ),
        },
        {
            title: "精神障がいを持つ方との向き合い方",
            subtitle: "――　統合失調症　――",
            color: "border-l-4 border-gray-400",
            content: (
                <>
                    <div className="text-gray-700 leading-relaxed space-y-6 mb-8">
                        <p>
                            日本人の100人に一人の割合でかかると言われており、決して珍しいものではありません。性格や人格などはほとんど関係なく、脳のホルモンのバランスが崩れてしまうことによるものです。問題としては再発が多く長期化することがよくあるということです。そこで私たちは、病気と向き合いながら暮らしていくための支援をしていきます。
                        </p>
                    </div>

                    <div className="mt-10">
                        <h3 className="text-xl md:text-2xl font-serif text-gray-800 mb-6 border-b border-gray-200 pb-2">
                            うつ病
                        </h3>
                        <div className="text-gray-700 leading-relaxed space-y-4">
                            <p>
                                うつ病は一般的なイメージは心が弱い人がなる疾患ではないでしょうか。
                            </p>
                            <p>
                                しかしこの考え方は間違いで、ホルモンバランスの崩れから発症します。
                            </p>
                            <p>
                                そのため、病気を治すために一番大切なことは休養です。私たちは運動や日光浴を通して、ゆっくり休め癒される環境を提供します。
                            </p>
                        </div>
                    </div>

                    <div className="mt-10">
                        <h3 className="text-xl md:text-2xl font-serif text-gray-800 mb-6 border-b border-gray-200 pb-2">
                            支援・体制について
                        </h3>
                        <ul className="space-y-6 text-gray-700">
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・自宅での生活が難しくなった方への相談窓口
                                </h4>
                                <p className="leading-relaxed">
                                    入院治療を終えたが、退院後に再発してしまった方が相談に来られる環境を整えます。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・訪問看護の利用
                                </h4>
                                <p className="leading-relaxed">
                                    訪問看護を活用し、健康状態のチェックをしていきます。
                                </p>
                                <p className="leading-relaxed mt-2">
                                    代表の吉川も8月に一度日目を通し、適宜健康の相談をさせていただきます。
                                </p>
                            </li>
                            <li>
                                <h4 className="font-semibold text-gray-800 mb-2">
                                    ・いつでも病院を紹介できる体制
                                </h4>
                                <p className="leading-relaxed">
                                    すべてのスタッフが一人一人の日々の暮らしを共有し、異変を感じたらすぐに対応します。
                                </p>
                                <p className="leading-relaxed mt-2">
                                    24時間の緊急連絡が出来るよう、また代表の吉川にも連絡が行き届く体制を整えます。
                                </p>
                            </li>
                        </ul>
                    </div>
                </>
            ),
        },
    ];

    return (
        <section id="support" className="bg-[#fcfcfb] py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-2xl md:text-3xl font-serif text-gray-800 tracking-wider mb-2">
                        支援・体制
                    </h2>
                    <span className="text-xs text-gray-400 uppercase tracking-widest">
                        Support & System
                    </span>
                </div>

                <div className="max-w-3xl mx-auto mb-16 text-gray-600 leading-loose text-sm md:text-base font-sans tracking-wide text-left">
                    <p className="mb-6">
                        グループホームの利用者様には大きく分けて精神、知的発達の方々に別れると思います。精神の中でも統合失調症、うつ病、知的発達であればダウン症、自閉症スペクトラム症候群など様々な疾患の方がおられると思います。それぞれで生活における注意点や私どもで支援できる事柄が大きく変わるため、利用者一人一人にフォーカスしてサービス管理責任者と個別支援計画を作成していきます。
                    </p>
                    <p className="mb-6">
                        現在、精神、発達の疾患ともに脳神経科学の発展と共に様々なことが解明されてきており、投薬のみに頼らない治療補助手段などが多くあります。また今後も日々解明され更新していくと思われます。日々自分も学んでいき、取り入れられそうなものがあれば積極的に導入していきたいと思います。
                    </p>
                    <p>
                        また通常での就労、社会復帰が困難であれば、就労継続支援や政府の様々なサービスの方にも繋げていくような支援をしていきます。政府のサービスなどはかなりややこしいところもあるため、使用できるサービスをわかりやすく提案し、申請の手伝いをできればと思っています。
                    </p>
                </div>

                <div className="space-y-4">
                    {accordionItems.map((item, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300 ${item.color}`}
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full px-6 md:px-8 py-6 md:py-8 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex-1">
                                    <h2 className="text-xl md:text-2xl font-serif text-gray-800 mb-2">
                                        {item.title}
                                    </h2>
                                    <p className="text-sm md:text-base text-gray-600 font-serif">
                                        {item.subtitle}
                                    </p>
                                </div>
                                <ChevronDown
                                    className={`ml-4 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
                                        openIndex === index
                                            ? "transform rotate-180"
                                            : ""
                                    }`}
                                    size={24}
                                />
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${
                                    openIndex === index
                                        ? "max-h-[10000px] opacity-100"
                                        : "max-h-0 opacity-0"
                                }`}
                            >
                                <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
                                    {item.content}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
