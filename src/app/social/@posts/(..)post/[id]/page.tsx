export const dynamic = "force-dynamic";

type PostDetail = {
    id: number;
    title: string;
    body: string;
};

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

async function getPost(id: string): Promise<PostDetail> {
    await sleep(1000);

    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!res.ok) throw new Error("Failed to fetch post");
    
    return res.json();
}

export default async function PostModal({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = await getPost(id);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black">
                <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                <p>{post.body}</p>
            </div>
        </div>
    );
}
