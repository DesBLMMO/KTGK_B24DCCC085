import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import PostCreate from "./pages/PostCreate";
import PostEdit from "./pages/PostEdit";
import { Post } from "./types/Post";

export default function App(): JSX.Element {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Giới thiệu React Router",
      author: "Nguyễn Văn A",
      thumbnail: "https://picsum.photos/id/1015/400/200",
      content: "React Router là thư viện giúp điều hướng trong ứng dụng React...",
      category: "Công nghệ",
      date: "2025-10-20",
    },
    {
      id: 2,
      title: "Khám phá Đà Lạt mùa thu",
      author: "Trần B",
      thumbnail: "https://picsum.photos/id/1025/400/200",
      content: "Đà Lạt mùa thu mang vẻ đẹp thơ mộng với rừng thông và sương sớm...",
      category: "Du lịch",
      date: "2025-10-15",
    },
  ]);

  const addPost = (post: Omit<Post, "id">) => {
    const newPost: Post = {
      id: posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1,
      ...post,
      date: new Date().toISOString().split("T")[0],
    };
    setPosts([newPost, ...posts]);
    alert("Đăng bài thành công!");
  };

  const updatePost = (id: number, updatedPost: Post) => {
    setPosts(posts.map((p) => (p.id === id ? updatedPost : p)));
    alert("Cập nhật thành công!");
  };

  const deletePost = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  return (
    <Router>
      <Navbar />
      <div className="page-container">
        <Routes>
          <Route path="/" element={<PostList posts={posts} onDelete={deletePost} />} />
          <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={deletePost} />} />
          <Route path="/create" element={<PostCreate onSubmit={addPost} />} />
          <Route path="/posts/edit/:id" element={<PostEdit posts={posts} onUpdate={updatePost} />} />
        </Routes>
      </div>
    </Router>
  );
}