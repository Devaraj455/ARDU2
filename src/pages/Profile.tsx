import { useParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, MessageCircle, MapPin, Calendar, User } from 'lucide-react';
import { dummyDrivers, dummyPosts } from '@/data/dummyData';

const Profile = () => {
  const { id } = useParams();
  const driver = dummyDrivers.find(d => d.id === id) || dummyDrivers[0];
  const userPosts = dummyPosts.filter(post => post.authorId === id);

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto max-w-4xl px-4 py-8">
        {/* Profile Header */}
        <Card className="mb-8 shadow-elegant">
          <CardHeader className="text-center pb-2">
            <Avatar className="h-24 w-24 mx-auto mb-4">
              <AvatarImage src={driver.profilePicture} />
              <AvatarFallback className="text-2xl">{driver.name[0]}</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-bold">{driver.name}</h1>
            <p className="text-muted-foreground">{driver.autoNumber}</p>
          </CardHeader>
          
          <CardContent className="text-center">
            <p className="text-foreground mb-6 max-w-md mx-auto">{driver.bio}</p>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{driver.posts}</div>
                <div className="text-sm text-muted-foreground">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{driver.followers || 0}</div>
                <div className="text-sm text-muted-foreground">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{driver.following || 0}</div>
                <div className="text-sm text-muted-foreground">Following</div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button variant="hero">Follow</Button>
              <Button variant="outline">Message</Button>
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-6">
            <div className="space-y-6">
              {userPosts.length > 0 ? (
                userPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-elegant transition-smooth">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={post.author.profilePicture} />
                            <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold">{post.author.name}</h3>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              <span>{formatDate(post.date)}</span>
                              {post.status === 'pending' && (
                                <Badge variant="secondary">Pending Approval</Badge>
                              )}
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
                      
                      <div className="flex items-center space-x-6 pt-2 border-t border-border">
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <Heart className="h-4 w-4" />
                          <span className="text-sm">{post.likes}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-sm">{post.comments}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No posts yet</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="about" className="mt-6">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">About {driver.name}</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Auto Number</div>
                    <div className="text-muted-foreground">{driver.autoNumber}</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-1" />
                  <div>
                    <div className="font-medium">Bio</div>
                    <div className="text-muted-foreground">{driver.bio}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Joined</div>
                    <div className="text-muted-foreground">January 2024</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact" className="mt-6">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Contact Information</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-8">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Connect with {driver.name} through the platform
                  </p>
                  <Button variant="hero">Send Message</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Mobile Navigation Spacer */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
};

export default Profile;