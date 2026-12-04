import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/content";
import PostList from "@/components/PostList";

export const metadata: Metadata = { title: "My kidney donation" };

export default function KidneyPage() {
  const posts = getAllPosts().filter((p) => p.tags.includes("kidney"));
  return (
    <>
      <h1 className="page-title">My kidney donation</h1>
      <div className="prose">
        <p>
          I donated a kidney anonymously on December 20, 2023. These are the posts I (and a few friends) wrote before,
          during and after the donation. <Link href="/contact/">Get in touch</Link> if you have questions or want to talk about donating.
        </p>
      </div>
      <PostList posts={posts} />
    </>
  );
}
