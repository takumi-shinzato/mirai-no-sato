import React from "react";

export const ServiceIcons = () => {
    const offices = [
        { label: "未来の郷 赤羽台", href: "#", color: "bg-[#e8f3e8]" },
        { label: "未来の郷 東十条", href: "#", color: "bg-[#fcece8]" },
        { label: "未来の郷 下目黒", href: "#", color: "bg-[#fff9e6]" },
    ];

    return (
        <div className="relative z-30 -mt-16 md:-mt-24 mb-10 md:mb-20 pointer-events-none">
            <div className="max-w-4xl mx-auto px-2 pointer-events-auto">
                <div className="flex flex-nowrap justify-center gap-3 md:gap-16">
                    {offices.map((office, index) => (
                        <a
                            key={index}
                            href={office.href}
                            className="flex flex-col items-center gap-3 group cursor-pointer flex-shrink-0"
                        >
                            <div
                                className={`w-24 h-24 sm:w-28 sm:h-28 md:w-40 md:h-40 rounded-full flex items-center justify-center text-gray-700 shadow-md transition-transform duration-300 group-hover:-translate-y-1 ${office.color} border-[4px] md:border-[6px] border-white`}
                            >
                                <span className="text-[10px] sm:text-xs md:text-base font-bold tracking-wider text-center px-1 leading-relaxed font-serif text-gray-600 whitespace-pre-line">
                                    {office.label.replace(
                                        "未来の郷 ",
                                        "未来の郷\n"
                                    )}
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};
