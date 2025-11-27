import React from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export const Header = () => {
    const [isOpen, setIsOpen] = React.useState(false);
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

    const navItems: Array<{ label: string; href: string; isExternal?: boolean }> = [
        { label: "お知らせ", href: "#news" },
        { label: "私たちについて", href: "#about" },
        { label: "支援・体制", href: "#support" },
        { label: "代表挨拶", href: "#message" },
        { label: "アクセス", href: "#access" },
        { label: "採用情報", href: "/recruit", isExternal: true },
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
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href, item.isExternal)}
                                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors cursor-pointer"
                            >
                                {item.label}
                            </a>
                        ))}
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
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href, item.isExternal)}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 cursor-pointer"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};
