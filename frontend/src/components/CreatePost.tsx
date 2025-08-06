import React, { useState } from 'react';
import { postsAPI } from '../services/api';
import { Send } from 'lucide-react';
import toast from 'react-hot-toast';

interface CreatePostProps {
  onPostCreated: () => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast.error('Please enter some content');
      return;
    }

    if (content.length > 1000) {
      toast.error('Post content cannot exceed 1000 characters');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await postsAPI.create(content.trim());
      setContent('');
      onPostCreated();
      toast.success('Post created successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card mb-6">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="input-field resize-none h-24"
            maxLength={1000}
            disabled={isSubmitting}
          />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {content.length}/1000 characters
          </span>
          <button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Send size={16} />
            <span>{isSubmitting ? 'Posting...' : 'Post'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost; 