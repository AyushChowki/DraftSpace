import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Container, PostCard, Button } from "../components";

function Home() {
  const [posts, setPosts] = useState([]);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    appwriteService.getPosts().then((res) => {
      if (res && res.documents) {
        setPosts(res.documents);
      } else {
        setPosts([]);
      }
    });
  }, [authStatus]);

  const handlePostDeleted = (deletedId) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.$id !== deletedId));
  };

  if (posts.length === 0) {
    return (
      <div className="w-full py-16">
        <Container>
          <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-10 text-center shadow-sm">
            <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wide uppercase text-blue-700 bg-blue-50 rounded-full">
              MyDraftSpace
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {authStatus ? "No posts published yet" : "Welcome to MyDraftSpace"}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {authStatus
                ? "Start writing your first story and share your ideas with readers."
                : "Sign in to read community posts, write drafts, and publish articles."}
            </p>
            <div className="mt-6">
              <Link to={authStatus ? "/add-post" : "/login"}>
                <Button
                  bgColor="bg-blue-700 hover:bg-blue-800"
                  textColor="text-white text-sm font-semibold"
                  className="px-6 py-2.5 rounded-xl cursor-pointer transition"
                >
                  {authStatus ? "Create First Post" : "Login to Continue"}
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="w-full py-10">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Latest Stories
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Explore MyDraftSpace
            </h1>
          </div>
          {authStatus && (
            <Link to="/add-post">
              <Button
                bgColor="bg-blue-700 hover:bg-blue-800"
                textColor="text-white text-sm font-semibold"
                className="px-5 py-2 rounded-xl cursor-pointer transition"
              >
                + New Post
              </Button>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard
              key={post.$id}
              {...post}
              onDelete={handlePostDeleted}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Home;