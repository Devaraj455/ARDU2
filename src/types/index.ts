export interface Driver {
  id: string;
  name: string;
  autoNumber: string;
  bio: string;
  profilePicture: string;
  posts: number;
  followers?: number;
  following?: number;
}

export interface Post {
  id: string;
  authorId: string;
  author: Driver;
  caption: string;
  image: string;
  likes: number;
  comments: number;
  date: string;
  status: 'approved' | 'pending' | 'rejected';
  category: 'strike' | 'news' | 'safety' | 'fight' | 'community';
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  author: Driver;
  text: string;
  date: string;
}