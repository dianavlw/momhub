import React, { createContext, useContext, useEffect, useState } from "react";
import { nanoid } from "nanoid"; // optional nice ids; if not installed, use Date.now()

const PostsCtx = createContext(null);
export function usePosts() {
  return useContext(PostsCtx);
}

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("mh_posts");
    if (raw) setPosts(JSON.parse(raw));
  }, []);
  useEffect(() => {
    localStorage.setItem("mh_posts", JSON.stringify(posts));
  }, [posts]);

  function addPost({ text, user }) {
    const id = nanoid ? nanoid() : String(Date.now());
    const post = {
      id,
      text,
      user: { name: user.name, email: user.email },
      createdAt: Date.now(),
    };
    setPosts((p) => [post, ...p]);
    return id;
  }
  function deletePost(id) {
    setPosts((p) => p.filter((x) => x.id !== id));
  }
  function getPost(id) {
    return posts.find((p) => p.id === id) || null;
  }

  return (
    <PostsCtx.Provider value={{ posts, addPost, deletePost, getPost }}>
      {children}
    </PostsCtx.Provider>
  );
}
