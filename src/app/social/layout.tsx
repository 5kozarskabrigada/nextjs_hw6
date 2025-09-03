export default function SocialLayout({
    users,
    posts,
}: {
    users: React.ReactNode;
    posts: React.ReactNode;
}) {

    return (
        <div className="grid grid-cols-[1fr_2fr] gap-4 p-4 min-h-screen">
            <div className="bg-gray-100 p-2 rounded text-black">{users}</div>
            <div className="bg-gray-50 p-2 rounded text-black">{posts}</div>
        </div>
    )
}
