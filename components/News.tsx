import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getNewsList, NewsItem } from "../lib/microcms";

export const News = () => {
    const [newsData, setNewsData] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                setLoading(true);
                const data = await getNewsList();
                setNewsData(data);
                setError(null);
            } catch (err) {
                console.error("お知らせの取得に失敗しました:", err);
                setError("お知らせの読み込みに失敗しました");
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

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

    return (
        <section id="news" className="bg-[#fcfcfb] py-20 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-2xl font-serif text-gray-800 tracking-wider mb-2">
                        お知らせ
                    </h2>
                    <span className="text-xs text-gray-400 uppercase tracking-widest">
                        Information
                    </span>
                </div>

                {loading && (
                    <div className="text-center py-10 text-gray-500">
                        読み込み中...
                    </div>
                )}

                {error && (
                    <div className="text-center py-10 text-red-500">
                        {error}
                    </div>
                )}

                {!loading && !error && (
                    <div className="border-t border-gray-200">
                        {newsData.length === 0 ? (
                            <div className="text-center py-10 text-gray-500">
                                お知らせはありません
                            </div>
                        ) : (
                            newsData.map((item) => (
                                <Link
                                    key={item.id}
                                    to={`/news/${item.id}`}
                                    className="group flex flex-col sm:flex-row sm:items-center py-5 border-b border-gray-200 hover:bg-gray-50 transition-colors px-4 cursor-pointer block"
                                >
                                    <div className="flex items-center mb-2 sm:mb-0">
                                        <span className="text-sm text-gray-500 font-mono mr-6">
                                            {formatDate(
                                                item.publishedAt ||
                                                    item.date ||
                                                    item.createdAt ||
                                                    ""
                                            )}
                                        </span>
                                    </div>
                                    <span className="text-sm md:text-base text-gray-700 group-hover:text-blue-600 transition-colors line-clamp-1">
                                        {item.title}
                                    </span>
                                </Link>
                            ))
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};
