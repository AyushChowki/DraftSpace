import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button } from "./index";

function PostCard({ $id, title, content, featuredImage, userID, onDelete }) {
  const userData = useSelector((state) => state.auth?.userData);
  const isAuthor = Boolean(userData && userID && userData.$id === userID);
  const plainText = String(content || "").replace(/<[^>]+>/g, "");

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const deleted = await appwriteService.deletePost($id);
    if (deleted) {
      if (featuredImage) {
        await appwriteService.deleteFile(featuredImage);
      }
      if (onDelete) {
        onDelete($id);
      }
    }
  };

  return (
    <article className="h-full flex flex-col justify-between bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <Link to={`/post/${$id}`} className="block group">
        {featuredImage && (
          <div className="w-full overflow-hidden rounded-xl mb-4 bg-slate-100 aspect-video">
            <img
              src={appwriteService.getFilePreview(featuredImage)}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <h2
          style={{ color: "#0f172a", opacity: 1 }}
          className="!text-slate-900 !opacity-100 text-lg font-bold leading-snug line-clamp-1 group-hover:text-blue-700 transition-colors"
        >
          {title}
        </h2>
        {plainText && (
          <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
            {plainText}
          </p>
        )}
      </Link>

      {isAuthor && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
          <Link to={`/edit-post/${$id}`}>
            <Button
              bgColor="bg-emerald-600 hover:bg-emerald-700"
              textColor="text-white text-xs font-semibold"
              className="px-4 py-1.5 rounded-lg shadow-xs cursor-pointer transition"
            >
              Edit
            </Button>
          </Link>
          {onDelete && (
            <Button
              bgColor="bg-rose-600 hover:bg-rose-700"
              textColor="text-white text-xs font-semibold"
              className="px-4 py-1.5 rounded-lg shadow-xs cursor-pointer transition"
              onClick={handleDelete}
            >
              Delete
            </Button>
          )}
        </div>
      )}
    </article>
  );
}

export default PostCard;