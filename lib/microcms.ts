/// <reference types="vite/client" />

// microCMS API クライアント

export interface NewsItem {
    id: string;
    title: string;
    category?: string; // オプショナル
    date?: string; // オプショナル（publishedAtを使用）
    content: string; // HTML形式
    createdAt?: string;
    updatedAt?: string;
    publishedAt?: string;
    revisedAt?: string;
}

export interface MicroCMSListResponse<T> {
    contents: T[];
    totalCount: number;
    offset: number;
    limit: number;
}

const MICROCMS_SERVICE_ID = import.meta.env.VITE_MICROCMS_SERVICE_ID;
const MICROCMS_API_KEY = import.meta.env.VITE_MICROCMS_API_KEY;
const ENDPOINT = 'news'; // microCMSのエンドポイント名

if (!MICROCMS_SERVICE_ID || !MICROCMS_API_KEY) {
    console.warn('microCMSの環境変数が設定されていません。');
}

const getApiUrl = (path: string = '') => {
    return `https://${MICROCMS_SERVICE_ID}.microcms.io/api/v1/${ENDPOINT}${path}`;
};

const getHeaders = () => {
    return {
        'X-MICROCMS-API-KEY': MICROCMS_API_KEY || '',
    };
};

// お知らせ一覧を取得
export const getNewsList = async (): Promise<NewsItem[]> => {
    try {
        const response = await fetch(getApiUrl('?orders=-publishedAt'), {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: MicroCMSListResponse<NewsItem> = await response.json();
        return data.contents;
    } catch (error) {
        console.error('お知らせ一覧の取得に失敗しました:', error);
        throw error;
    }
};

// お知らせ詳細を取得
export const getNewsDetail = async (id: string): Promise<NewsItem | null> => {
    try {
        const response = await fetch(getApiUrl(`/${id}`), {
            headers: getHeaders(),
        });

        if (!response.ok) {
            if (response.status === 404) {
                return null;
            }
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: NewsItem = await response.json();
        return data;
    } catch (error) {
        console.error('お知らせ詳細の取得に失敗しました:', error);
        throw error;
    }
};

