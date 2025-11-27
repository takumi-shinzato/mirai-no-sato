import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";

const ContactSection = () => {
    return (
        <section className="bg-beige rounded-xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-8 text-center">
                お問い合わせ・エントリー
            </h2>
            <div className="max-w-2xl mx-auto space-y-6">
                <p className="text-gray-700 text-center leading-relaxed">
                    ご質問やご不明な点がございましたら、
                    お気軽にお問い合わせください。
                    エントリーも以下の連絡先までお願いいたします。
                </p>
                <div className="bg-white rounded-lg p-6 shadow-sm space-y-4">
                    <div className="flex items-start gap-4">
                        <Mail className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                        <div>
                            <p className="text-sm text-gray-500 mb-1">
                                メールアドレス
                            </p>
                            <a
                                href="mailto:yoshiyuki.yoshikawa@mirainosato.co.jp?subject=採用に関するお問い合わせ"
                                className="text-gray-700 font-medium hover:text-accent transition-colors"
                            >
                                yoshiyuki.yoshikawa@mirainosato.co.jp
                            </a>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Phone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                        <div>
                            <p className="text-sm text-gray-500 mb-1">
                                電話番号
                            </p>
                            <a
                                href="tel:03-1234-5678"
                                className="text-gray-700 font-medium hover:text-accent transition-colors"
                            >
                                03-1234-5678
                            </a>
                            <p className="text-xs text-gray-400 mt-1">
                                受付時間：平日9:00-18:00
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const RecruitDetail = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden selection:bg-accent selection:text-white">
            <Header />
            <main className="pt-20">
                <div className="bg-beige py-12 px-4">
                    <div className="max-w-6xl mx-auto">
                        <button
                            onClick={() => navigate("/")}
                            className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-6"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span>トップページに戻る</span>
                        </button>
                        <h1 className="text-3xl md:text-4xl font-serif text-gray-800 tracking-wider mb-2">
                            採用情報
                        </h1>
                        <span className="text-xs text-gray-400 uppercase tracking-widest">
                            Recruitment
                        </span>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-4 py-16">
                    {/* お問い合わせ（上部） */}
                    <ContactSection />

                    <div className="mt-16">
                    {/* 募集職種 */}
                    <section className="mb-16">
                        <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-8 border-b border-gray-200 pb-4">
                            募集職種
                        </h2>
                        <div className="space-y-8">
                            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                                <h3 className="text-xl font-serif font-bold text-gray-800 mb-4">
                                    生活支援員
                                </h3>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">
                                            仕事内容
                                        </h4>
                                        <ul className="list-disc list-inside space-y-1 ml-4">
                                            <li>
                                                利用者様の日常生活のサポート（食事、入浴、清掃等）
                                            </li>
                                            <li>
                                                個別支援計画の作成と実施
                                            </li>
                                            <li>
                                                利用者様とのコミュニケーションを通じた関係構築
                                            </li>
                                            <li>
                                                各種書類作成や記録業務
                                            </li>
                                            <li>
                                                医療機関との連携
                                            </li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">
                                            応募資格
                                        </h4>
                                        <ul className="list-disc list-inside space-y-1 ml-4">
                                            <li>
                                                障がい者支援に関心があり、利用者様に寄り添える方
                                            </li>
                                            <li>
                                                基本的なPC操作ができる方
                                            </li>
                                            <li>
                                                チームワークを大切にできる方
                                            </li>
                                            <li>
                                                未経験者歓迎（研修制度あり）
                                            </li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">
                                            給与・待遇
                                        </h4>
                                        <ul className="list-disc list-inside space-y-1 ml-4">
                                            <li>
                                                月給：200,000円～280,000円（経験・資格により優遇）
                                            </li>
                                            <li>
                                                賞与：年2回（業績により変動）
                                            </li>
                                            <li>
                                                各種社会保険完備
                                            </li>
                                            <li>
                                                交通費支給
                                            </li>
                                            <li>
                                                有給休暇、育児休暇制度あり
                                            </li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">
                                            勤務時間・休日
                                        </h4>
                                        <ul className="list-disc list-inside space-y-1 ml-4">
                                            <li>
                                                勤務時間：シフト制（早番・遅番・夜勤あり）
                                            </li>
                                            <li>
                                                休日：週休2日制（シフトによる）
                                            </li>
                                            <li>
                                                年間休日：120日以上
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                                <h3 className="text-xl font-serif font-bold text-gray-800 mb-4">
                                    看護師
                                </h3>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">
                                            仕事内容
                                        </h4>
                                        <ul className="list-disc list-inside space-y-1 ml-4">
                                            <li>
                                                利用者様の健康管理と観察
                                            </li>
                                            <li>
                                                服薬管理と医療機関との連携
                                            </li>
                                            <li>
                                                健康状態の記録と報告
                                            </li>
                                            <li>
                                                緊急時の対応
                                            </li>
                                            <li>
                                                スタッフへの医療的サポート
                                            </li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">
                                            応募資格
                                        </h4>
                                        <ul className="list-disc list-inside space-y-1 ml-4">
                                            <li>
                                                看護師免許を有する方
                                            </li>
                                            <li>
                                                障がい者支援に興味のある方
                                            </li>
                                            <li>
                                                チーム医療の経験がある方歓迎
                                            </li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">
                                            給与・待遇
                                        </h4>
                                        <ul className="list-disc list-inside space-y-1 ml-4">
                                            <li>
                                                月給：280,000円～350,000円（経験により優遇）
                                            </li>
                                            <li>
                                                賞与：年2回（業績により変動）
                                            </li>
                                            <li>
                                                各種社会保険完備
                                            </li>
                                            <li>
                                                看護師手当あり
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 当社の特徴 */}
                    <section className="mb-16">
                        <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-8 border-b border-gray-200 pb-4">
                            当社の特徴
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                                <h3 className="text-lg font-serif font-bold text-gray-800 mb-3">
                                    医学的根拠に基づいた支援
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    医師である代表の知識を活かし、最新の医学的知見に基づいた支援を提供しています。
                                </p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                                <h3 className="text-lg font-serif font-bold text-gray-800 mb-3">
                                    個別支援計画の重視
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    一人ひとりに合わせた個別支援計画を作成し、利用者様の成長をサポートします。
                                </p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                                <h3 className="text-lg font-serif font-bold text-gray-800 mb-3">
                                    充実した研修制度
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    未経験者でも安心して働けるよう、充実した研修制度を用意しています。
                                </p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                                <h3 className="text-lg font-serif font-bold text-gray-800 mb-3">
                                    働きやすい環境
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    チームワークを大切にし、スタッフ同士が支え合える環境を整えています。
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* 選考プロセス */}
                    <section className="mb-16">
                        <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-8 border-b border-gray-200 pb-4">
                            選考プロセス
                        </h2>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                                    1
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">
                                        エントリー・書類選考
                                    </h3>
                                    <p className="text-gray-600 text-sm">
                                        履歴書・職務経歴書をご送付ください
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                                    2
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">
                                        面接（1次）
                                    </h3>
                                    <p className="text-gray-600 text-sm">
                                        当社での面接を実施します
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                                    3
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">
                                        面接（2次・最終）
                                    </h3>
                                    <p className="text-gray-600 text-sm">
                                        代表との面接を実施します
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                                    4
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">
                                        内定・入社
                                    </h3>
                                    <p className="text-gray-600 text-sm">
                                        内定後、入社日を調整します
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    </div>

                    {/* お問い合わせ（下部） */}
                    <div className="mt-16">
                        <ContactSection />
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

