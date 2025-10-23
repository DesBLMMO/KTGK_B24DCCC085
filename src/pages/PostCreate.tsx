import React from "react";
import { useNavigate } from "react-router-dom";
import { Post } from "../types/Post";
import PostForm from "../components/PostForm";

interface PostCreateProps {
  onAdd: (post: Post) => void;
}

const PostCreate: React.FC<PostCreateProps> = ({ onAdd }) => {
  const navigate = useNavigate();

  const handleCreate = (newPost: Post) => {
    onAdd(newPost);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Đăng bài viết mới</h2>
      <PostForm onSubmit={handleCreate} />
    </div>
  );
};

export default PostCreate;