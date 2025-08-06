import React from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types';
import { Calendar, User } from 'lucide-react';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 168) {
      const days = Math.floor(diffInHours / 24);
      return `${days}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="card mb-6">
      <div className="flex items-start space-x-3">
        <div className="w-10 h-10 bg-linkedin-100 rounded-full flex items-center justify-center flex-shrink-0">
          <User className="w-5 h-5 text-linkedin-600" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <Link
              to={`/user/${post.author._id}`}
              className="font-semibold text-gray-900 hover:text-linkedin-600 transition-colors"
            >
              {post.author.name}
            </Link>
            <span className="text-gray-500">•</span>
            <div className="flex items-center space-x-1 text-gray-500 text-sm">
              <Calendar size={14} />
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>
          <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PostCard; 