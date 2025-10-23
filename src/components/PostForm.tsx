

import React, { useState, FormEvent } from "react";
import { Post } from "../types/Post";

interface PostFormProps {
  initialData?: Post;
  onSubmit: (post: Post) => void;
}

const PostForm: React.FC<PostFormProps> = ({ initialData, onSubmit }) => {
  const [formData, setFormData] = useState<Omit<Post, "id">>({
    title: initialData?.title || "",
    content: initialData?.content || "",
    author: initialData?.author || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    onSubmit({ ...formData, id: initialData?.id ?? 0 } as Post);
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Tiêu đề bài viết"
        required
      />
      <textarea
        name="content"
        value={formData.content}
        onChange={handleChange}
        placeholder="Nội dung bài viết"
        required
      />
      <input
        type="text"
        name="author"
        value={formData.author}
        onChange={handleChange}
        placeholder="Tác giả"
        required
      />
      <button type="submit" className="btn-submit">
        {initialData ? "Cập nhật bài viết" : "Tạo bài viết"}
      </button>
    </form>
  );
};

export default PostForm;