import React from 'react';
import { MessageSquare } from 'lucide-react';
import { BlogCard } from '../ui/BlogCard';
import { useBlogs } from '../../hooks/useBlogs';

export const Blog = () => {
  const { blogs, loading, error } = useBlogs();

  // Filter only published blogs
  const publishedBlogs = blogs.filter(blog => blog.status === 'PUBLISHED');

  return (
    <section id="blog" className="min-h-screen py-20 px-4 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <MessageSquare className="w-8 h-8 text-cyan-400" />
            <h2 className="text-4xl md:text-5xl font-bold">Blog</h2>
          </div>
          <p className="text-gray-400 text-lg">
            Thoughts, ideas, and technical insights
          </p>
        </div>

        {loading && (
          <div className="text-center text-gray-400">Loading blogs...</div>
        )}

        {error && (
          <div className="text-center text-red-400">Error loading blogs</div>
        )}

        {!loading && !error && publishedBlogs.length === 0 && (
          <div className="text-center text-gray-400">No blog posts available</div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
};