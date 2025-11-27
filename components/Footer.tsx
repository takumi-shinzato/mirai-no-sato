import React from "react";

export const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <div className="mb-6 md:mb-0 flex items-center gap-3">
                        <img
                            src="/images/logo.png"
                            alt="未来の郷 ロゴ"
                            className="h-12 w-auto"
                        />
                        <div>
                            <h3 className="text-xl font-serif font-bold mb-1">
                                株式会社 未来の郷
                            </h3>
                            <p className="text-gray-400 text-xs mb-1">
                                〒175-0012
                            </p>
                            <p className="text-gray-400 text-xs mb-2">
                                東京都豊島区上池袋1-26-6-204
                            </p>
                            <p className="text-gray-400 text-xs mb-1">
                                営業日 平日9:00-18:00
                            </p>
                            <p className="text-gray-400 text-xs mb-2">
                                （土日・祝祭日は定休）
                            </p>
                            <a
                                href="mailto:yoshiyuki.yoshikawa@mirainosato.co.jp"
                                className="text-gray-400 text-xs hover:text-white transition-colors"
                            >
                                yoshiyuki.yoshikawa@mirainosato.co.jp
                            </a>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-6 text-sm text-gray-300">
                        {/* Links removed for single page layout */}
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-8 text-center md:text-left">
                    <p className="text-xs text-gray-500">
                        &copy; Mirai no Sato All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};
