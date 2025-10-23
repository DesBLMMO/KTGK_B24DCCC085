import { useNavigate, useParams, Link } from "react-router-dom";
import { Post } from "../types/Post";


interface PostDetailProps {
posts: Post[];
onDelete: (id: number) => void;
}


export default function PostDetail({ posts, onDelete }: PostDetailProps) {
const { id } = useParams();
const navigate = useNavigate();
const post = posts.find((p) => p.id === Number(id));


if (!post) return <h2 className="text-center mt-10 text-red-500">Không tìm thấy bài viết</h2>;


return (
<div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
<img src={post.thumbnail} alt={post.title} className="w-full h-64 object-cover rounded-md mb-4" />
<h1 className="text-3xl font-bold mb-2">{post.title}</h1>
<p className="text-gray-600 mb-4">Tác giả: {post.author} | Ngày đăng: {post.date}</p>
<p className="whitespace-pre-wrap mb-5">{post.content}</p>
<div className="flex justify-between">
<button onClick={() => navigate(-1)} className="bg-gray-500 text-white px-4 py-2 rounded">Quay lại</button>
<div className="flex gap-2">
<Link to={`/posts/edit/${post.id}`} className="bg-yellow-500 text-white px-4 py-2 rounded">Chỉnh sửa</Link>
<button onClick={() => { onDelete(post.id); navigate("/"); }} className="bg-red-600 text-white px-4 py-2 rounded">Xóa bài viết</button>
</div>
</div>
</div>
);
}