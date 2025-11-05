import React from 'react';
import { Calendar, ExternalLink, Tag } from 'lucide-react';

export const BlogCard = ({ blog }) => {
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Create excerpt from content (first 150 characters)
  const getExcerpt = (content) => {
    if (!content) return 'Exploring modern development practices and emerging technologies...';
    return content.length > 150 
      ? content.substring(0, 150) + '...' 
      : content;
  };

  return (
    <article className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
      <div className="h-48 bg-gradient-to-br from-cyan-500/20 to-blue-600/20"></div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(blog.publicationDate)}</span>
          </div>
          {blog.status && (
            <span className={`px-2 py-1 rounded text-xs ${
              blog.status === 'PUBLISHED' 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-yellow-500/20 text-yellow-400'
            }`}>
              {blog.status}
            </span>
          )}
        </div>
        
        <h3 className="text-xl font-semibold mb-2 text-gray-100">
          {blog.title || 'Blog Post Title'}
        </h3>
        
        <p className="text-gray-400 mb-4 line-clamp-3">
          {getExcerpt(blog.content)}
        </p>

        {blog.tags && blog.tags.length > 0 && (
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {blog.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="flex items-center space-x-1 px-2 py-1 bg-cyan-500/10 text-cyan-400 rounded text-xs"
              >
                <Tag className="w-3 h-3" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        )}
        
        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center space-x-1">
          <span>Read More</span>
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};