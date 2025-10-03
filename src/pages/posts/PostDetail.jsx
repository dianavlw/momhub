import React from "react";
import { Button, Card } from "../../components/Css.jsx";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { usePosts } from "../../context/PostsContext.jsx";

export default function PostDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user, signedIn } = useAuth();
  const { getPost, deletePost } = usePosts();

  const post = getPost(id);
  if (!post)
    return (
      <div className="max-w-xl mx-auto p-6">
        <Card className="p-6">Post not found.</Card>
      </div>
    );

  const canDelete = signedIn && user?.email === post.user?.email;

  return (
    <div className="max-w-xl mx-auto p-6 space-y-3">
      <Card className="p-6 space-y-3">
        <h1 className="text-xl font-semibold">Post</h1>
        <div className="text-slate-500 text-sm">
          by <span className="font-medium">{post.user?.name}</span> ·{" "}
          {new Date(post.createdAt).toLocaleString()}
        </div>
        <p className="text-slate-800 whitespace-pre-wrap">{post.text}</p>

        {canDelete && (
          <Button
            onClick={() => {
              deletePost(id);
              nav("/");
            }}
            className="bg-rose-600 hover:bg-rose-700"
          >
            Delete Post
          </Button>
        )}
      </Card>
    </div>
  );
}
