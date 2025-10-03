import React, { useState } from "react";
import { Button, Textarea, Card } from "../../components/Css.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { usePosts } from "../../context/PostsContext.jsx";
import { useNavigate, Link } from "react-router-dom";

export default function NewPost() {
  const { user, signedIn, signIn, signOut } = useAuth();

  const { addPost } = usePosts();
  const nav = useNavigate();
  const [text, setText] = useState("");

  if (!signedIn) {
    return (
      <div className="max-w-sm mx-auto p-6">
        <Card className="p-6">
          Please{" "}
          <Link className="text-rose-600 underline" to="/auth/sign-in">
            sign in
          </Link>{" "}
          to create a post.
        </Card>
      </div>
    );
  }

  function onSubmit(e) {
    e.preventDefault();
    const id = addPost({ text, user });
    nav(`/posts/${id}`);
  }
  // WHen creating a new post, it publishes to be viewed on home feed, i need to add a hashtag options,
  //  image, links and location option, as of now its only illustrates time and date,
  return (
    <div className="max-w-xl mx-auto p-6 space-y-3">
      <Card className="p-6">
        <h1 className="text-xl font-semibold mb-4">New Post</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <Textarea
            rows={8}
            placeholder="Share an idea…"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex gap-2">
            <Button type="submit" disabled={!text.trim()}>
              Publish
            </Button>
            <Button
              type="button"
              className="bg-slate-200 text-slate-800"
              onClick={() => nav(-1)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
