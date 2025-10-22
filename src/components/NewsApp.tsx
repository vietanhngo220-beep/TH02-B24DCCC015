import axios from "axios";
import { useEffect, useState } from "react";

interface News {
    id: number;
    title: string;
    image_url: string;
    summary: string;
    url: string;
    published_at: string;
}

export default function NewsApp() {
    const [news, setNews] = useState<News[]>([]);

    useEffect(() => {
        axios
            .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
            .then(res => setNews(res.data.results))
            .catch(() => alert("Lỗi tải tin tức"));
    }, []);

    return (
        <div>
            <h2>Bài 3: Tin tức</h2>
            {news.map(n => (
                <div key={n.id} style={{ marginBottom: 20 }}>
                    <img src={n.image_url} alt={n.title} width="300" />
                    <h3>{n.title}</h3>
                    <p>{n.summary}</p>
                    <a href={n.url} target="_blank" rel="noreferrer">Xem chi tiết</a>
                    <p><i>{new Date(n.published_at).toLocaleDateString()}</i></p>
                </div>
            ))}
        </div>
    );
}
