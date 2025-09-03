export const dynamic = "force-dynamic";

type UserDetail = { id: number; name: string; email: string; phone: string };

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

async function getUser(id: string): Promise<UserDetail> {
    await sleep(500);
    
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!res.ok) throw new Error("Failed to fetch user");

    return res.json();
}

export default async function UserModal({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params;
    const user = await getUser(id);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-[400px] text-black">
                <h2 className="text-xl font-bold mb-2">{user.name}</h2>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
            </div>
        </div>
    );
}
