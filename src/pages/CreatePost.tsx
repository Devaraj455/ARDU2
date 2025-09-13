import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Upload, Clock } from 'lucide-react';
import { dummyDrivers } from '@/data/dummyData';
import { useToast } from '@/hooks/use-toast';

const CreatePost = () => {
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const { toast } = useToast();

  const currentUser = dummyDrivers[0]; // Assuming logged in as Ramesh Kumar

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!caption.trim()) {
      toast({
        title: "Caption Required",
        description: "Please enter a caption for your post.",
        variant: "destructive",
      });
      return;
    }

    if (!category) {
      toast({
        title: "Category Required", 
        description: "Please select a category for your post.",
        variant: "destructive",
      });
      return;
    }

    // Simulate post submission
    toast({
      title: "Post Submitted Successfully!",
      description: "Your post is pending admin approval and will appear in the feed once approved.",
    });

    // Reset form
    setCaption('');
    setCategory('');
    setImageFile(null);
    setImagePreview('');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={currentUser.profilePicture} />
                <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{currentUser.name}</div>
                <div className="text-sm text-muted-foreground">{currentUser.autoNumber}</div>
              </div>
            </CardTitle>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="caption">What's on your mind?</Label>
                <Textarea
                  id="caption"
                  placeholder="Share updates about strikes, safety issues, community news, or anything important for fellow drivers..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select post category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="strike">Strike/Protest</SelectItem>
                    <SelectItem value="news">News/Updates</SelectItem>
                    <SelectItem value="safety">Safety Issues</SelectItem>
                    <SelectItem value="fight">Disputes/Fights</SelectItem>
                    <SelectItem value="community">Community Support</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Add Photo/Video (Optional)</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-smooth">
                  <Input
                    id="image"
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  
                  {imagePreview ? (
                    <div className="space-y-4">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="max-h-64 mx-auto rounded-lg"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById('image')?.click()}
                      >
                        Change Image
                      </Button>
                    </div>
                  ) : (
                    <div 
                      className="cursor-pointer"
                      onClick={() => document.getElementById('image')?.click()}
                    >
                      <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Click to upload an image or video
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        JPG, PNG, MP4 up to 10MB
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Post Preview */}
              {caption && (
                <div className="border border-border rounded-lg p-4 bg-muted/50">
                  <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Preview of your post
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={currentUser.profilePicture} />
                        <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-sm">{currentUser.name}</div>
                        <div className="text-xs text-muted-foreground">{currentUser.autoNumber} • Pending approval</div>
                      </div>
                    </div>
                    <p className="text-sm">{caption}</p>
                    {imagePreview && (
                      <img src={imagePreview} alt="Preview" className="rounded max-h-32" />
                    )}
                  </div>
                </div>
              )}

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <div className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200 text-sm">
                  <Clock className="h-4 w-4" />
                  <strong>Note:</strong> All posts require admin approval before appearing in the feed.
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="submit" variant="hero" className="flex-1">
                  Submit Post
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setCaption('');
                    setCategory('');
                    setImageFile(null);
                    setImagePreview('');
                  }}
                >
                  Clear
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
      
      {/* Mobile Navigation Spacer */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
};

export default CreatePost;