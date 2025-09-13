import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Heart, MessageCircle, Share, Calendar } from 'lucide-react';
import { dummyPosts } from '@/data/dummyData';
import { Link } from 'react-router-dom';

const Feed = () => {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const handleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      strike: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      news: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      safety: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      fight: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      community: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    };
    return colors[category as keyof typeof colors] || colors.community;
  };

  const approvedPosts = dummyPosts.filter(post => post.status === 'approved');

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">Community Feed</h1>
          <Link to="/create">
            <Button variant="hero" size="sm">
              Create Post
            </Button>
          </Link>
        </div>

        <div className="space-y-6">
          {approvedPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden hover:shadow-elegant transition-smooth">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Link to={`/profile/${post.authorId}`}>
                      <Avatar className="h-10 w-10 cursor-pointer hover:ring-2 hover:ring-primary transition-smooth">
                        <AvatarImage src={post.author.profilePicture} />
                        <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                      </Avatar>
                    </Link>
                    <div>
                      <Link to={`/profile/${post.authorId}`}>
                        <h3 className="font-semibold hover:text-primary transition-smooth cursor-pointer">
                          {post.author.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{post.author.autoNumber}</span>
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(post.date)}</span>
                      </div>
                    </div>
                  </div>
                  <Badge className={getCategoryColor(post.category)}>
                    {post.category}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-foreground leading-relaxed">{post.caption}</p>
                
                {post.image && (
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src={post.image}
                      alt="Post content"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}
                
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => handleLike(post.id)}
                      className="flex items-center space-x-2 text-muted-foreground hover:text-red-500 transition-smooth"
                    >
                      <Heart 
                        className={`h-4 w-4 ${likedPosts.has(post.id) ? 'fill-red-500 text-red-500' : ''}`} 
                      />
                      <span className="text-sm">
                        {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                      </span>
                    </button>
                    
                    <button className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-smooth">
                      <MessageCircle className="h-4 w-4" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                  </div>
                  
                  <button className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-smooth">
                    <Share className="h-4 w-4" />
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Mobile Navigation Spacer */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
};

export default Feed;