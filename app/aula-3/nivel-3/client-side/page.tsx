import { Suspense } from 'react';
import Posts from '@/app/components/posts';

async function getPosts() {
    const res = await fetch('https://api.vercel.app/blog');
    if (!res.ok) {
        throw new Error('Falha ao buscar os posts');
    }
    return res.json(); // Retorna Promise<Post[]>
}

export default function Page() {
    // Note que NÃO usamos "await" aqui, passamos a Promise diretamente
    const posts = getPosts();

    return (
        <Suspense fallback={<p>Carregando posts...</p>}>
            <Posts posts={posts} />
        </Suspense>
    );
}