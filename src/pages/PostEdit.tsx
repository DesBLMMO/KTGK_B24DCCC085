import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Post } from '../types/Post';
import PostForm from '../components/PostForm';

interface PostEditProps {
  posts: Post[];
  onUpdate: (id: number, updatedPost: Post) => void;
}

const PostEdit: React.FC<PostEditProps> = ({ posts, onUpdate }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const numericId = Number(id);
  const post = posts.find((p) => p.id === numericId);

  if (!post) {
    return <p>Bài viết không tồn tại!</p>;
  }

  const handleUpdatePost = (updatedPost: Post) => {
    onUpdate(numericId, { ...updatedPost, id: numericId });
    alert('Cập nhật thành công!');
    navigate(`/posts/${numericId}`);
  };

  return (
    <div className="container">
      <h2>Chỉnh sửa bài viết</h2>
      <PostForm initialData={post} onSubmit={handleUpdatePost} />
    </div>
  );
};

export default PostEdit;