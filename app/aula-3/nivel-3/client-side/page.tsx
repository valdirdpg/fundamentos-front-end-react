import { Suspense } from 'react';

interface Post {
    id: number;
    title: string;
}

// 1. Componente assíncrono que faz o fetch (substitui o TransactionList)
async function PostList() {
    const data = await fetch('https://api.vercel.app/blog');
    const posts: Post[] = await data.json();

    return (
        <ul className="list-disc pl-5 space-y-1">
            {posts.map((post) => (
                <li key={post.id}>{post.title}</li>
            ))}
        </ul>
    );
}

// 2. Componente de fallback exibido enquanto carrega (substitui o TransactionSkeleton)
function PostSkeleton() {
    return (
        <ul className="space-y-2 animate-pulse">
            <li className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></li>
            <li className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></li>
            <li className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/3"></li>
        </ul>
    );
}

// 3. Page principal síncrona envolvendo o componente assíncrono com Suspense
export default function Page() {
    return (
        <main className="p-8">
            <h1 className="text-xl font-bold mb-4">Posts do Blog</h1>
            <Suspense fallback={<PostSkeleton />}>
                <PostList />
            </Suspense>
        </main>
    );
}