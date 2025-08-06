import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Send, Heart, MessageCircle, User, ThumbsUp, Share2, Bookmark, MoreHorizontal, TrendingUp, Users, Briefcase, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

interface Post {
  _id: string;
  content: string;
  author: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  likes?: string[];
}

// Get API base URL based on environment
const getApiBaseUrl = () => {
  if (process.env.NODE_ENV === 'production') {
    return 'https://linkedin-community-server.vercel.app';
  }
  return 'http://localhost:5000';
};

const Home: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const apiBaseUrl = getApiBaseUrl();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/posts`);
      if (response.ok) {
        const data = await response.json();
        setPosts(data);
      }
    } catch (error) {
      toast.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    setSubmitting(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ content: newPost })
      });

      if (response.ok) {
        const newPostData = await response.json();
        setPosts([newPostData, ...posts]);
        setNewPost('');
        toast.success('Post created successfully!');
      } else {
        toast.error('Failed to create post');
      }
    } catch (error) {
      toast.error('Failed to create post');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to LinkedIn Community
          </h1>
          <p className="text-gray-600 mb-8">
            Please sign in to view and create posts
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Profile & Network */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="card">
              <div className="text-center pb-4 border-b border-gray-200">
                <div className="w-16 h-16 bg-linkedin-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">{user?.name}</h3>
                <p className="text-sm text-gray-600">{user?.bio || 'Professional'}</p>
              </div>
              <div className="pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Profile views</span>
                  <span className="font-medium">42</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Post impressions</span>
                  <span className="font-medium">1,234</span>
                </div>
              </div>
            </div>

            {/* Network Stats */}
            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-3">Your Network</h4>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Connections</span>
                  <span className="font-medium">156</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Following</span>
                  <span className="font-medium">89</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Followers</span>
                  <span className="font-medium">234</span>
                </div>
              </div>
            </div>

            {/* Trending Topics */}
            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                <TrendingUp size={16} className="mr-2" />
                Trending
              </h4>
              <div className="space-y-2">
                <div className="text-sm">
                  <span className="text-gray-600">#</span>
                  <span className="font-medium">TechInnovation</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">#</span>
                  <span className="font-medium">RemoteWork</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">#</span>
                  <span className="font-medium">CareerGrowth</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Create Post */}
            <div className="card mb-6">
              <form onSubmit={handleSubmitPost} className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-linkedin-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      placeholder="Start a post..."
                      className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-linkedin-500 focus:border-transparent"
                      rows={3}
                      maxLength={1000}
                    />
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex space-x-4">
                        <button type="button" className="flex items-center space-x-1 text-gray-500 hover:text-linkedin-600 transition-colors">
                          <Calendar size={16} />
                          <span className="text-sm">Schedule</span>
                        </button>
                        <button type="button" className="flex items-center space-x-1 text-gray-500 hover:text-linkedin-600 transition-colors">
                          <Users size={16} />
                          <span className="text-sm">Anyone</span>
                        </button>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">
                          {newPost.length}/1000
                        </span>
                        <button
                          type="submit"
                          disabled={submitting || !newPost.trim()}
                          className="btn-primary flex items-center space-x-2"
                        >
                          <Send size={16} />
                          <span>{submitting ? 'Posting...' : 'Post'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-linkedin-600 mx-auto"></div>
                  <p className="mt-2 text-gray-600">Loading posts...</p>
                </div>
              ) : posts.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">No posts yet. Be the first to share something!</p>
                </div>
              ) : (
                posts.map((post) => (
                  <div key={post._id} className="card">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-linkedin-600 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                            <span className="text-sm text-gray-500">•</span>
                            <span className="text-sm text-gray-500">{formatDate(post.createdAt)}</span>
                          </div>
                          <button className="text-gray-400 hover:text-gray-600">
                            <MoreHorizontal size={16} />
                          </button>
                        </div>
                        <p className="text-gray-800 mb-4">{post.content}</p>
                        
                        {/* Engagement Stats */}
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                          <div className="flex items-center space-x-4">
                            <span>👍 12</span>
                            <span>💬 3 comments</span>
                            <span>🔄 2 reposts</span>
                          </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                          <button className="flex items-center space-x-2 text-gray-500 hover:text-linkedin-600 transition-colors">
                            <ThumbsUp size={16} />
                            <span className="text-sm">Like</span>
                          </button>
                          <button className="flex items-center space-x-2 text-gray-500 hover:text-linkedin-600 transition-colors">
                            <MessageCircle size={16} />
                            <span className="text-sm">Comment</span>
                          </button>
                          <button className="flex items-center space-x-2 text-gray-500 hover:text-linkedin-600 transition-colors">
                            <Share2 size={16} />
                            <span className="text-sm">Repost</span>
                          </button>
                          <button className="flex items-center space-x-2 text-gray-500 hover:text-linkedin-600 transition-colors">
                            <Bookmark size={16} />
                            <span className="text-sm">Save</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Sidebar - News & Jobs */}
          <div className="lg:col-span-1 space-y-6">
            {/* News */}
            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-3">LinkedIn News</h4>
              <div className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Top news in your industry</p>
                  <p className="text-gray-600">2h ago • 1,234 readers</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Remote work trends</p>
                  <p className="text-gray-600">4h ago • 5,678 readers</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Tech industry updates</p>
                  <p className="text-gray-600">6h ago • 3,456 readers</p>
                </div>
              </div>
            </div>

            {/* Job Recommendations */}
            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Briefcase size={16} className="mr-2" />
                Jobs for you
              </h4>
              <div className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Senior React Developer</p>
                  <p className="text-gray-600">TechCorp • Remote</p>
                  <p className="text-xs text-gray-500">2 days ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Full Stack Engineer</p>
                  <p className="text-gray-600">StartupXYZ • Hybrid</p>
                  <p className="text-xs text-gray-500">1 week ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">UI/UX Designer</p>
                  <p className="text-gray-600">DesignStudio • On-site</p>
                  <p className="text-xs text-gray-500">3 days ago</p>
                </div>
              </div>
            </div>

            {/* Who to Follow */}
            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-3">Who to follow</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium">Sarah Johnson</p>
                      <p className="text-xs text-gray-500">Product Manager</p>
                    </div>
                  </div>
                  <button className="text-xs text-linkedin-600 hover:text-linkedin-700 font-medium">
                    Follow
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium">Mike Chen</p>
                      <p className="text-xs text-gray-500">Software Engineer</p>
                    </div>
                  </div>
                  <button className="text-xs text-linkedin-600 hover:text-linkedin-700 font-medium">
                    Follow
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 