import Link from "next/link";

export const dynamic = "force-dynamic";

type User = { 
    id: number; 
    name: string 
};

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

async function getUsers(): Promise<User[]> {
    await sleep(1500); 

    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Failed to fetch users");

    return res.json();
}

export default async function UsersPage() {
    const users = await getUsers();

    return (
        <ul>
            {users.map(user => (
                <li key={user.id} className="mb-2 hover:underline">
                    <Link href={`/social/(..)user/${user.id}`}>{user.name}</Link>
                </li>
            ))}
        </ul>
    )
}
