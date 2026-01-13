import React from "react";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export const Access = () => {
    return (
        <section id="access" className="py-20 bg-white px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-2xl font-serif text-gray-800 tracking-wider mb-2">
                        アクセス
                    </h2>
                    <span className="text-xs text-gray-400 uppercase tracking-widest">
                        Access
                    </span>
                </div>

                <div className="flex flex-col md:flex-row bg-white shadow-sm rounded-xl overflow-hidden">
                    {/* Info */}
                    <div className="w-full md:w-2/5 p-8 md:p-12 bg-white">
                        <h3 className="text-xl font-serif font-bold text-gray-800 mb-6">
                            株式会社 未来の郷
                        </h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">
                                        住所
                                    </p>
                                    <p className="text-gray-700">
                                        〒175-0012
                                        <br />
                                        東京都豊島区上池袋1-26-6-204
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">
                                        電話番号
                                    </p>
                                    <p className="text-gray-700 text-lg font-medium">
                                        03-1234-5678
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1">
                                        受付時間：平日9:00-18:00（土日・祝祭日は定休）
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">
                                        営業時間
                                    </p>
                                    <p className="text-gray-700">
                                        平日9:00-18:00
                                    </p>
                                    <p className="text-gray-500 text-xs mt-1">
                                        （土日・祝祭日は定休）
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Mail className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">
                                        メールアドレス
                                    </p>
                                    <a
                                        href="mailto:yoshiyuki.yoshikawa@mirainosato.co.jp"
                                        className="text-gray-700 text-sm font-medium hover:text-accent transition-colors"
                                    >
                                        yoshiyuki.yoshikawa@mirainosato.co.jp
                                    </a>
                                    <p className="text-xs text-gray-400 mt-1">
                                        お問い合わせはこちらから
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="w-full md:w-3/5 h-64 md:h-auto min-h-[400px] bg-gray-200">
                        <iframe
                            src="https://www.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E8%B1%8A%E5%B3%B6%E5%8C%BA%E4%B8%8A%E6%B1%A0%E8%A2%8B1-26-6-204&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Google Map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};
