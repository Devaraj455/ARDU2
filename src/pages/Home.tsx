import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navigation from '@/components/Navigation';
import { Users, MessageSquare, Shield, TrendingUp } from 'lucide-react';
import { communityStats } from '@/data/dummyData';
import heroImage from '@/assets/hero-drivers.jpg';

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: 'Driver Safety',
      description: 'Report safety issues and get community support'
    },
    {
      icon: Users,
      title: 'Unity & Support',
      description: 'Connect with fellow drivers and build solidarity'
    },
    {
      icon: MessageSquare,
      title: 'Share Updates',
      description: 'Post news, strikes, and community announcements'
    },
    {
      icon: TrendingUp,
      title: 'Community Growth',
      description: 'Track our collective impact and achievements'
    }
  ];

  const testimonials = [
    {
      name: 'Ramesh Kumar',
      text: 'This app helped us organize better during the recent commission protests.',
      auto: 'KA-05-1234'
    },
    {
      name: 'Suresh Gowda',
      text: 'Finally a platform where our voices are heard and respected.',
      auto: 'KA-03-9876'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-hero-gradient text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Voice of Auto Drivers
              </h1>
              <p className="text-xl mb-8 text-gray-200">
                Share, Connect, Empower. Building a stronger community for auto rickshaw drivers across Bangalore.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/feed">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto">
                    Join Feed
                  </Button>
                </Link>
                <Link to="/create">
                  <Button variant="hero-outline" size="lg" className="w-full sm:w-auto">
                    Post Now
                  </Button>
                </Link>
              </div>
            </div>
            <div>
              <img 
                src={heroImage}
                alt="Auto drivers with smartphones"
                className="rounded-lg shadow-elegant w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {communityStats.totalDrivers}
              </div>
              <div className="text-muted-foreground">Active Drivers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {communityStats.postsToday}
              </div>
              <div className="text-muted-foreground">Posts Today</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {communityStats.activeUnions}
              </div>
              <div className="text-muted-foreground">Active Unions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {communityStats.issuesResolved}
              </div>
              <div className="text-muted-foreground">Issues Resolved</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why AutoConnect?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Built by drivers, for drivers. Our platform empowers the auto rickshaw community.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-elegant transition-smooth">
                <CardContent className="pt-6">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Driver Testimonials</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-elegant">
                <CardContent className="pt-6">
                  <p className="text-lg mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">Auto {testimonial.auto}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* --- */}

      {/* History Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-4">Our History </h2>
          <p className="text-muted-foreground text-lg">
            Since our founding in 2018, AutoConnect has been dedicated to empowering auto drivers across Bengaluru. We started as a small group on social media, sharing tips and organizing local meetups. Today, we're a thriving community of thousands, using technology to amplify our voices and improve our working conditions. We've led successful campaigns for fair fares and better safety regulations, proving that when we work together, we can drive real change.
          </p>
        </div>
      </section>

      {/* --- */}

      {/* About Us Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-4">About Us </h2>
          <p className="text-muted-foreground text-lg">
            We are a non-profit community platform for auto rickshaw drivers. Our mission is to provide a safe, supportive, and informative space where drivers can connect, share updates, and advocate for their rights. We believe that a strong, united community is key to overcoming challenges in the gig economy. Our platform offers a news feed, a driver safety reporting system, and resources for unionizing and legal support.
          </p>
        </div>
      </section>

      {/* --- */}

      {/* Services Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-4">Our Services 🛠️</h2>
          <ul className="list-disc list-inside text-muted-foreground text-lg space-y-2">
            <li>Community Feed: Share real-time news, traffic updates, and strike information.</li>
            <li>Safety Reports: Report and track safety issues to alert fellow drivers.</li>
            <li>Driver Directory: Find and connect with other drivers in your area.</li>
            <li>Resource Center: Access information on legal rights, government policies, and union contacts.</li>
            <li>Emergency Support: A dedicated channel for urgent issues and peer-to-peer assistance.</li>
          </ul>
        </div>
      </section>

      {/* --- */}

      {/* Future Mission Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-4">Our Future Mission 🚀</h2>
          <p className="text-muted-foreground text-lg">
            Our vision is to build a nationwide network for all gig-economy drivers. We plan to introduce features like a peer-to-peer ride-sharing service, a digital wallet for fare collection, and partnerships with local businesses to offer exclusive benefits to our members. We will continue to champion driver welfare and work towards a future where all drivers have financial stability and a respected professional identity.
          </p>
        </div>
      </section>

      {/* --- */}

      {/* Contact Us Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-4">Contact Us 📧</h2>
          <p className="text-muted-foreground text-lg mb-4">
            Have questions or want to get involved? Feel free to reach out to us!
          </p>
          <div className="text-muted-foreground text-lg">
            <p>Email: <a href="mailto:contact@autoconnect.com" className="text-primary hover:underline">contact@autoconnect.com</a></p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: 123 Driver's Way, Bengaluru, Karnataka, India</p>
          </div>
        </div>
      </section>

      {/* --- */}

      {/* Trust Page (Coming Soon) */}
      <section className="py-16 px-4 bg-muted/50 text-center">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-4">Trust Page</h2>
          <p className="text-xl text-primary font-semibold">
            Coming Soon... 
          </p>
          <p className="text-muted-foreground text-lg mt-2">
            We are working on a dedicated page to outline our privacy policies, data security measures, and community guidelines. Your trust is our priority.
          </p>
        </div>
      </section>

      {/* --- */}
      
      {/* Call to Action */}
      <section className="py-16 px-4 bg-primary/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Growing Community</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Connect with thousands of auto drivers, share your experiences, and be part of the change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/feed">
              <Button variant="hero" size="lg">Browse Feed</Button>
            </Link>
            <Link to="/create">
              <Button variant="hero-outline" size="lg">Share Your Story</Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Mobile Navigation Spacer */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
};

export default Home;