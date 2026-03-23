'use client';
import { useState, useEffect } from 'react';
import { Post } from '../../../apps/api/src/post/entities/post.entity';
import Image from 'next/image';
import Link from 'next/link';
import { getPosts } from './api/post';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const apiBaseUrl = 'http://localhost:4000';

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await getPosts();
      setPosts(data);
    };
    fetchPosts();
  }, []);

  if (posts.length === 0) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      <ul className='flex items-center justify-center gap-4'>
        {posts.map(post => (
          <li key={post.id} className='w-1/4 aspect-square'>
            <Link className='block relative w-full h-full' href={`/posts/${post.id}`}>
              <Image className='w-full h-full object-cover' fill src={`${apiBaseUrl}${post.imageUrl}`} alt={post.title} unoptimized />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
