import React, { useState } from 'react';
import { Play, Youtube, Twitter, Instagram, Facebook, Mail, ArrowRight } from 'lucide-react';

export default function EbenezerGiftLanding() {
  const [hoveredVideo, setHoveredVideo] = useState(null);

  // Replace these with your actual YouTube channel ID and video IDs
  const CHANNEL_ID = 'YOUR_CHANNEL_ID'; // Get from youtube.com/@yourhandle/about
  const CHANNEL_HANDLE = 'Ebenezer gift';
  const FEATURED_VIDEO_ID = 'dQw4w9WgXcQ'; // Replace with your video ID
  
  const latestVideos = [
    { id: '1', title: 'How to Never Give Up on Your Dreams', views: '45K' },
    { id: '2', title: 'The Power of Belief - Motivational Message', views: '32K' },
    { id: '3', title: 'Change Your Life Today - Daily Motivation', views: '28K' },
    { id: '4', title: 'Success Secrets Nobody Tells You', views: '19K' },
  ];

  const socialLinks = [
    { icon: Youtube, label: 'YouTube', url: 'https://youtube.com/@' + CHANNEL_HANDLE.replace(/\s+/g, '') },
    { icon: Instagram, label: 'Instagram', url: '#' },
    { icon: Twitter, label: 'Twitter', url: '#' },
    { icon: Facebook, label: 'Facebook', url: '#' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/50 backdrop-blur-md z-50 border-b border-yellow-500/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center font-bold text-black">
              E
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">
              {CHANNEL_HANDLE}
            </span>
          </div>
          <a
            href={`https://youtube.com/@${CHANNEL_HANDLE.replace(/\s+/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-full font-semibold flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-red-600/50"
          >
            <Youtube size={18} />
            Subscribe
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-yellow-400 text-sm font-semibold">
                  ✨ Daily Motivation & Success Stories
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Transform Your Life With <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">Daily Motivation</span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Join thousands who have changed their lives through powerful motivational content, success strategies, and inspiring stories. Your journey to greatness starts here.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href={`https://youtube.com/@${CHANNEL_HANDLE.replace(/\s+/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-400 text-black font-bold rounded-lg hover:shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 flex items-center justify-center gap-2 text-lg"
                >
                  <Youtube size={22} />
                  Subscribe Now
                </a>
                <a
                  href="#latest"
                  className="px-8 py-4 border-2 border-yellow-500/30 hover:border-yellow-500/60 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Watch Videos
                  <ArrowRight size={20} />
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-8 border-t border-yellow-500/10">
                <div>
                  <p className="text-3xl font-bold text-yellow-400">100K+</p>
                  <p className="text-gray-400">Subscribers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-yellow-400">500+</p>
                  <p className="text-gray-400">Videos</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-yellow-400">10M+</p>
                  <p className="text-gray-400">Total Views</p>
                </div>
              </div>
            </div>

            {/* Right Side - Featured Video */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
              <div className="relative bg-black/40 border border-yellow-500/20 rounded-2xl overflow-hidden">
                <iframe
                  width="100%"
                  height="400"
                  src={`https://www.youtube.com/embed/${FEATURED_VIDEO_ID}`}
                  title="Featured Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Videos Section */}
      <section id="latest" className="py-20 px-6 bg-black/30 border-t border-yellow-500/10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Latest Uploads</h2>
            <p className="text-gray-400 text-lg">New motivational content every week to keep you inspired</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestVideos.map((video) => (
              <div
                key={video.id}
                onMouseEnter={() => setHoveredVideo(video.id)}
                onMouseLeave={() => setHoveredVideo(null)}
                className="group cursor-pointer"
              >
                <div className="relative bg-gradient-to-br from-gray-800 to-black rounded-lg overflow-hidden mb-4 aspect-video flex items-center justify-center border border-yellow-500/10 group-hover:border-yellow-500/30 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-yellow-600/0 group-hover:from-yellow-500/10 group-hover:to-yellow-600/10 transition-all duration-300"></div>
                  <Play size={48} className="text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-semibold text-lg group-hover:text-yellow-400 transition-colors duration-300 line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2">{video.views} views</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href={`https://youtube.com/@${CHANNEL_HANDLE.replace(/\s+/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 border-2 border-yellow-500 hover:bg-yellow-500 hover:text-black text-yellow-400 font-bold rounded-lg transition-all duration-300"
            >
              View All Videos →
            </a>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Life?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Subscribe to Ebenezer Gift and get daily motivation, success tips, and life-changing content delivered to you.
          </p>
          <a
            href={`https://youtube.com/@${CHANNEL_HANDLE.replace(/\s+/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gradient-to-r from-yellow-500 to-yellow-400 text-black font-bold text-lg rounded-lg hover:shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300"
          >
            Subscribe to the Channel
          </a>
        </div>
      </section>

      {/* Footer - Social Links */}
      <footer className="border-t border-yellow-500/10 py-12 px-6 bg-black/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center font-bold text-black">
                  E
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">
                  {CHANNEL_HANDLE}
                </span>
              </div>
              <p className="text-gray-400">Inspiring millions to achieve greatness daily.</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">About Us</a><br />
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Contact</a><br />
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Privacy Policy</a>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-yellow-500/10 border border-yellow-500/30 rounded-full flex items-center justify-center hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition-all duration-300"
                      title={social.label}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-yellow-500/10 pt-8 text-center text-gray-500">
            <p>&copy; 2026 {CHANNEL_HANDLE}. All rights reserved. Made with ❤️</p>
          </div>
        </div>
      </footer>

      {/* CSS Animations */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
