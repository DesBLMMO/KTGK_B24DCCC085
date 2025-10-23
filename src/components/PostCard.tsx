import { Link } from "react-router-dom";
import { Post } from "../types/Post";


interface PostCardProps {
post: Post;
onDelete: (id: number) => void;
}


export default function PostCard({ post, onDelete }: PostCardProps) {
return (
<div className="border rounded-xl shadow p-4 flex flex-col bg-white">
<img src={post.thumbnail} alt={post.title} className="rounded-md mb-3 w-full h-48 object-cover" />
<h2 className="text-lg font-bold mb-1">{post.title}</h2>
<p className="text-sm text-gray-600 mb-2">Tác giả: {post.author} | {post.date}</p>
<p className="text-gray-700 mb-3">{post.content.slice(0, 100)}...</p>
<div className="flex justify-between mt-auto">
<Link to={`/posts/${post.id}`} className="text-blue-500 hover:underline">Đọc thêm</Link>
<button onClick={() => onDelete(post.id)} className="text-red-500 hover:text-red-700">Xóa</button>
</div>
</div>
);
}