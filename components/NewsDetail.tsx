import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { getNewsDetail, NewsItem } from "../lib/microcms";

export const NewsDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [newsItem, setNewsItem] = useState<NewsItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    useEffect(() => {
        const fetchNewsDetail = async () => {
            if (!id) {
                setError("IDが指定されていません");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const data = await getNewsDetail(id);
                if (data) {
                    setNewsItem(data);
                    setError(null);
                } else {
                    setError("お知らせが見つかりません");
                }
            } catch (err) {
                console.error("お知らせ詳細の取得に失敗しました:", err);
                setError("お知らせの読み込みに失敗しました");
            } finally {
                setLoading(false);
            }
        };

        fetchNewsDetail();
    }, [id]);

    const formatDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const day = String(date.getDate()).padStart(2, "0");
            return `${year}.${month}.${day}`;
        } catch {
            return dateString;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
                <Header />
                <main className="flex-1 py-20 px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="text-gray-500">読み込み中...</div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    if (error || !newsItem) {
        return (
            <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
                <Header />
                <main className="flex-1 py-20 px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-2xl font-serif text-gray-800 mb-4">
                            {error || "お知らせが見つかりません"}
                        </h1>
                        <button
                            onClick={() => navigate("/")}
                            className="text-blue-600 hover:text-blue-800 underline"
                        >
                            トップページに戻る
                        </button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const handleBackToNews = () => {
        navigate("/");
        setTimeout(() => {
            const newsSection = document.getElementById("news");
            if (newsSection) {
                const headerHeight = 80;
                const elementPosition = newsSection.getBoundingClientRect().top;
                const offsetPosition =
                    elementPosition + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth",
                });
            }
        }, 100);
    };

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden selection:bg-accent selection:text-white flex flex-col">
            <Header />
            <main className="flex-1">
                <section className="bg-[#fcfcfb] py-20 px-4">
                    <div className="max-w-3xl mx-auto">
                        <button
                            onClick={handleBackToNews}
                            className="text-blue-600 hover:text-blue-800 mb-8 inline-flex items-center text-sm"
                        >
                            ← お知らせ一覧に戻る
                        </button>

                        <article className="bg-white rounded-lg shadow-sm p-8">
                            <div className="mb-6">
                                <span className="text-sm text-gray-500 font-mono">
                                    {formatDate(
                                        newsItem.publishedAt ||
                                            newsItem.date ||
                                            newsItem.createdAt ||
                                            ""
                                    )}
                                </span>
                                {newsItem.category && (
                                    <span className="ml-4 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded">
                                        {newsItem.category}
                                    </span>
                                )}
                            </div>

                            <h1 className="text-3xl font-serif text-gray-800 mb-8 leading-relaxed">
                                {newsItem.title}
                            </h1>

                            <div className="prose max-w-none">
                                <div
                                    className="text-gray-700 leading-relaxed"
                                    dangerouslySetInnerHTML={{
                                        __html: newsItem.content,
                                    }}
                                />
                            </div>
                        </article>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};
