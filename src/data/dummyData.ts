import { Driver, Post } from '@/types';
import rameshProfile from '@/assets/ramesh-profile.jpg';
import sureshProfile from '@/assets/suresh-profile.jpg';
import lakshmiProfile from '@/assets/lakshmi-profile.jpg';
import driversProtest from '@/assets/drivers-protest.jpg';
import decoratedAuto from '@/assets/decorated-auto.jpg';

export const dummyDrivers: Driver[] = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    autoNumber: 'KA-05-1234',
    bio: 'Auto driver, Bengaluru. Fighting for fair rides.',
    profilePicture: rameshProfile,
    posts: 15,
    followers: 234,
    following: 89,
  },
  {
    id: '2',
    name: 'Suresh Gowda',
    autoNumber: 'KA-03-9876',
    bio: '15 years driving, part of drivers\' union.',
    profilePicture: sureshProfile,
    posts: 8,
    followers: 156,
    following: 45,
  },
  {
    id: '3',
    name: 'Lakshmi Devi',
    autoNumber: 'KA-01-4455',
    bio: 'First woman auto driver in my area. Supporting the community.',
    profilePicture: lakshmiProfile,
    posts: 12,
    followers: 312,
    following: 67,
  },
];

export const dummyPosts: Post[] = [
  {
    id: '1',
    authorId: '1',
    author: dummyDrivers[0],
    caption: 'Today union meeting about high commission apps. All drivers requested to join strike tomorrow at Majestic.',
    image: driversProtest,
    likes: 45,
    comments: 12,
    date: '2024-01-15T10:30:00Z',
    status: 'approved',
    category: 'strike',
  },
  {
    id: '2',
    authorId: '2',
    author: dummyDrivers[1],
    caption: 'Fight broke out between auto drivers and Rapido bikers at Indiranagar. Request police to take action.',
    image: driversProtest,
    likes: 23,
    comments: 8,
    date: '2024-01-14T15:45:00Z',
    status: 'approved',
    category: 'fight',
  },
  {
    id: '3',
    authorId: '3',
    author: dummyDrivers[2],
    caption: 'Happy to share free rides for students this Independence Day. Let\'s give back to society.',
    image: decoratedAuto,
    likes: 67,
    comments: 18,
    date: '2024-01-13T09:15:00Z',
    status: 'pending',
    category: 'community',
  },
];

export const communityStats = {
  totalDrivers: '15,000+',
  postsToday: '89',
  activeUnions: '12',
  issuesResolved: '234',
};