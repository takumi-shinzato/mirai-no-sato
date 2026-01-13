import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isNewsDetailPage = location.pathname.startsWith("/news/");
    const isRecruitPage = location.pathname === "/recruit";
    const isOtherPage = isNewsDetailPage || isRecruitPage;

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string,
        isExternal?: boolean
    ) => {
        e.preventDefault();
        
        if (isExternal) {
            navigate(href);
            setIsOpen(false);
            return;
        }

        const sectionId = href.replace("#", "");

        if (isOtherPage) {
            navigate("/");
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    const headerHeight = 80;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition =
                        elementPosition + window.pageYOffset - headerHeight;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth",
                    });
                }
            }, 100);
        } else {
            const element = document.getElementById(sectionId);
            if (element) {
                const headerHeight = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition =
                    elementPosition + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth",
                });
            }
        }
        setIsOpen(false);
    };

    const handleLogoClick = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (isOtherPage) {
            navigate("/");
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }, 100);
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const offices = [
        { label: "未来の郷 赤羽台", href: "#" },
        { label: "未来の郷 東十条", href: "#" },
        { label: "未来の郷 下目黒", href: "#" },
    ];

    return (
        <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div
                        className="flex-shrink-0 flex items-center gap-3 cursor-pointer"
                        onClick={handleLogoClick}
                    >
                        <img
                            src="/images/logo.png"
                            alt="未来の郷 ロゴ"
                            className="h-10 w-auto"
                        />
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 tracking-wider">
                                株式会社
                            </span>
                            <span className="text-xl font-serif font-bold text-gray-500 tracking-wide">
                                未来の郷
                            </span>
                        </div>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex space-x-8 items-center">
                        <a
                            href="#about"
                            onClick={(e) => handleNavClick(e, "#about")}
                            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer"
                        >
                            私たちについて
                        </a>

                        <div 
                            className="relative group h-20 flex items-center"
                            onMouseEnter={() => setIsDropdownOpen(true)}
                            onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                            <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer focus:outline-none">
                                事業所一覧
                                <ChevronDown size={14} />
                            </button>
                            {isDropdownOpen && (
                                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-md py-2 border border-gray-100">
                                    {offices.map((office) => (
                                        <a
                                            key={office.label}
                                            href={office.href}
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary whitespace-nowrap"
                                        >
                                            {office.label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        <a
                            href="#news"
                            onClick={(e) => handleNavClick(e, "#news")}
                            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer"
                        >
                            お知らせ
                        </a>

                        <a
                            href="#blog"
                            onClick={(e) => handleNavClick(e, "#blog")}
                            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer"
                        >
                            ブログ
                        </a>

                        <a
                            href="#contact"
                            onClick={(e) => handleNavClick(e, "#contact")}
                            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer"
                        >
                            お問合せ
                        </a>

                        <button
                            onClick={() => navigate("/recruit")}
                            className="text-sm font-medium text-[#ea9393] border border-[#ea9393] px-6 py-2 rounded-md hover:bg-[#ea9393] hover:text-white transition-all duration-300"
                        >
                            採用情報
                        </button>
                    </nav>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-500 hover:text-gray-700 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full h-screen overflow-y-auto pb-20">
                    <div className="px-4 pt-4 pb-3 space-y-4">
                        <a
                            href="#about"
                            onClick={(e) => handleNavClick(e, "#about")}
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                        >
                            私たちについて
                        </a>
                        
                        <div className="px-3 py-2">
                            <div className="text-base font-medium text-gray-700 mb-2">事業所一覧</div>
                            <div className="pl-4 space-y-2 border-l-2 border-gray-100">
                                {offices.map((office) => (
                                    <a
                                        key={office.label}
                                        href={office.href}
                                        className="block text-sm text-gray-600 hover:text-primary py-1"
                                    >
                                        {office.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <a
                            href="#news"
                            onClick={(e) => handleNavClick(e, "#news")}
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                        >
                            お知らせ
                        </a>

                        <a
                            href="#blog"
                            onClick={(e) => handleNavClick(e, "#blog")}
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                        >
                            ブログ
                        </a>

                        <a
                            href="#contact"
                            onClick={(e) => handleNavClick(e, "#contact")}
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                        >
                            お問合せ
                        </a>

                        <button
                            onClick={() => {
                                navigate("/recruit");
                                setIsOpen(false);
                            }}
                            className="w-full text-center text-base font-medium text-[#ea9393] border border-[#ea9393] px-6 py-3 rounded-md hover:bg-[#ea9393] hover:text-white transition-all duration-300 mt-4"
                        >
                            採用情報
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};
