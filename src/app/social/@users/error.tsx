"use client";

export default function UsersError({ error, reset }: { error: Error; reset: () => void }) {
    return (
        <div>
            <button onClick={() => reset()} className="mt-2 px-3 py-1 bg-blue-500 text-white rounded">
                Try again
            </button>
        </div>
    );
}
