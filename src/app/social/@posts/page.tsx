import Link from "next/link";

export const dynamic = "force-dynamic";

type Post = { 
    id: number; 
    title: string 
};

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));


async function getPosts(): Promise<Post[]> {
    await sleep(1500);

    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) throw new Error("Failed to fetch posts");

    return res.json();
}


export default async function PostsPage() {
    const posts = await getPosts();

    return (
        <ul>
            {posts.map(post => (
                <li key={post.id} className="mb-2 hover:underline">
                    <Link href={`/social/(..)post/${post.id}`}>{post.title}</Link>
                </li>
            ))}
        </ul>
    )
}
