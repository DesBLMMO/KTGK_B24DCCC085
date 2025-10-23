import { useState } from "react";
import { Link } from "react-router-dom";
import { Post } from "../types/Post";
import PostCard from "../components/PostCard";


interface PostListProps {
posts: Post[];
onDelete: (id: number) => void;
}


export default function PostList({ posts, onDelete }: PostListProps) {
const [filter, setFilter] = useState("");
const filtered = posts.filter(p => p.title.toLowerCase().includes(filter.toLowerCase()));


return (
<div>
<div className="flex justify-between mb-4 items-center">
<h1 className="text-2xl font-bold">Danh sách bài viết ({filtered.length})</h1>
<Link to="/create" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Viết bài mới</Link>
</div>
<input
type="text"
placeholder="Tìm bài viết theo tiêu đề..."
value={filter}
onChange={(e) => setFilter(e.target.value)}
className="border px-3 py-2 mb-5 w-full rounded-md"
/>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
{filtered.map(post => (
<PostCard key={post.id} post={post} onDelete={onDelete} />
))}
</div>
</div>
);
}