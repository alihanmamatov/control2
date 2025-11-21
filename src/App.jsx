    import React from "react";
    import { useEffect } from "react";
    import { useState } from "react";

    export default function App() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => {
            if (!res.ok) throw new Error("Не удалось загрузить посты");
            return res.json();
        })
        .then((data) => setPosts(data))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
        <h1>Посты</h1>
        <div style={{ display: "grid", gap: 15 }}>
            {posts.map((post) => (
            <div
                key={post.id}
                style={{    
                padding: 15,
                borderRadius: 8,
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                background: "#fff",
                }}
            >
                <h2 style={{ marginBottom: 10 }}>{post.title}</h2>
                <p style={{ marginBottom: 10 }}>{post.body}</p>
                <small>
                Автор: {post.userId} | Пост №{post.id}
                </small>
            </div>
            ))}
        </div>
        </div>
    );
    }

