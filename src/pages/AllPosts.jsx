import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, PostCard, Button } from "../components";
import appwriteService from "../appwrite/config";

function AllPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService.getPosts([]).then((res) => {
      if (res && res.documents) {
        setPosts(res.documents);
      } else {
        setPosts([]);
      }
    });
  }, []);

  const handlePostDeleted = (deletedId) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.$id !== deletedId));
  };

  return (
    <div className="w-[80%] max-w-6xl mx-auto px-4">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Archive
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              All Posts ({posts.length})
            </h1>
          </div>
          <Link to="/add-post">
            <Button
              bgColor="bg-blue-700 hover:bg-blue-800"
              textColor="text-white text-sm font-semibold"
              className="px-5 py-2 rounded-xl cursor-pointer transition"
            >
              + Write a Post
            </Button>
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-slate-600">
            No posts found yet. Click <span className="font-semibold text-slate-900">+ Write a Post</span> to publish one.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard
                key={post.$id}
                {...post}
                onDelete={handlePostDeleted}
              />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

export default AllPosts;