import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, RTE } from "../index";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, getValues, control, reset } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.$id || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth?.userData);

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 36)
        .replace(/-+$/g, "");
    }
    return "";
  }, []);

  useEffect(() => {
    if (post) {
      reset({
        title: post.title || "",
        slug: slugTransform(post.title || "") || post.$id || "",
        content: post.content || "",
        status: post.status || "active",
      });
    }
  }, [post, reset, slugTransform]);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => {
      subscription.unsubscribe();
    };
  }, [watch, slugTransform, setValue]);

  const submit = async (data) => {
    if (!userData?.$id) {
      console.log("User session not found; please log in again.");
      return;
    }

    const safeContent = String(data.content || "");

    if (post) {
      const file = data.image?.[0]
        ? await appwriteService.uploadFile(data.image[0])
        : null;

      if (file && post.featuredImage) {
        await appwriteService.deleteFile(post.featuredImage);
      }

      const dbPost = await appwriteService.updatePost(post.$id, {
        title: data.title,
        content: safeContent,
        status: data.status,
        featuredImage: file ? file.$id : post.featuredImage,
      });

      if (dbPost) {
        navigate("/all-posts");
      }
    } else {
      const file = data.image?.[0]
        ? await appwriteService.uploadFile(data.image[0])
        : null;

      const rawSlug = slugTransform(data.title) || slugTransform(data.slug);
      const finalSlug = rawSlug.slice(0, 36).replace(/-+$/g, "");

      if (!finalSlug) {
        console.log("Could not generate a valid slug from title.");
        return;
      }

      if (file) {
        const dbPost = await appwriteService.createPost({
          title: data.title,
          slug: finalSlug,
          content: safeContent,
          featuredImage: file.$id,
          status: data.status,
          userID: userData.$id,
        });

        if (dbPost) {
          navigate("/all-posts");
        }
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Auto-generated from title"
          className="mb-4 bg-slate-100 cursor-not-allowed"
          readOnly
          {...register("slug", { required: true })}
        />
        <RTE
          label="Content :"
          name="content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post?.featuredImage && (
          <div className="w-full mb-4 p-3 rounded-xl bg-white border border-slate-300">
            <p
              style={{ color: "#0f172a", opacity: 1 }}
              className="!text-slate-900 !opacity-100 text-base font-bold mb-2"
            >
              {post.title}
            </p>
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="w-full rounded-lg object-cover"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="mb-4"
          {...register("status", { required: true })}
        />
        <Button
          type="submit"
          bgColor={post ? "bg-emerald-600 hover:bg-emerald-700" : "bg-blue-700 hover:bg-blue-800"}
          textColor="text-white font-semibold"
          className="w-full cursor-pointer"
        >
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;