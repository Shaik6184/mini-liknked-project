import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { postsAPI } from '../services/api';
import { Post } from '../types';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';
import LoadingSpinner from '../components/LoadingSpinner';
import { Users, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const fetchedPosts = await postsAPI.getAll();
      setPosts(fetchedPosts);
      setError(null);
    } catch (error: any) {
      setError('Failed to load posts');
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePostCreated = () => {
    fetchPosts();
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      {user ? (
        <CreatePost onPostCreated={handlePostCreated} />
      ) : (
        <div className="card mb-6 text-center">
          <Users className="w-12 h-12 text-linkedin-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Welcome to LinkedIn Community
          </h2>
          <p className="text-gray-600 mb-4">
            Join our community to connect with professionals and share your thoughts.
          </p>
          <div className="flex space-x-4 justify-center">
            <Link to="/login" className="btn-secondary flex items-center space-x-2">
              <LogIn size={16} />
              <span>Login</span>
            </Link>
            <Link to="/register" className="btn-primary">
              Sign Up
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="card mb-6 bg-red-50 border-red-200">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      <div className="space-y-6">
        {posts.length === 0 ? (
          <div className="card text-center py-12">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No posts yet
            </h3>
            <p className="text-gray-600">
              {user 
                ? 'Be the first to share something with the community!'
                : 'Sign up to start sharing posts with the community!'
              }
            </p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home; 