import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Sparkles, Clock, Users, ArrowRight, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface HomepageContent {
  id: string;
  section: string;
  title: string;
  content: string;
  image_url: string | null;
}

export default function Home() {
  const [content, setContent] = useState<HomepageContent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const { data, error } = await supabase
        .from('homepage_content')
        .select('*')
        .order('section');

      if (error) throw error;
      setContent(data || []);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const getContentBySection = (section: string) => {
    return content.find(c => c.section === section);
  };

  const heroContent = getContentBySection('hero');
  const featuresContent = getContentBySection('features');
  const aboutContent = getContentBySection('about');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  {heroContent?.title || 'AI-Powered Recipe Generation'}
                </h1>
                <p className="text-xl md:text-2xl text-emerald-100 leading-relaxed">
                  {heroContent?.content || 'Transform your ingredients into delicious meals with our AI-powered recipe generator.'}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-emerald-700 transition-all duration-200"
                >
                  Learn More
                </Link>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-emerald-300" />
                  <span className="text-emerald-100">10k+ Users</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-emerald-300" />
                  <span className="text-emerald-100">4.9/5 Rating</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="text-center">
                  <ChefHat className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Try it Now!</h3>
                  <p className="text-gray-600 mb-4">Enter your ingredients and watch the magic happen</p>
                  <div className="bg-gray-50 rounded-lg p-4 text-left">
                    <p className="text-sm text-gray-500 mb-2">Example:</p>
                    <p className="text-gray-800">"I have chicken, broccoli, and rice"</p>
                    <div className="mt-3 p-3 bg-emerald-50 rounded border-l-4 border-emerald-400">
                      <p className="text-sm text-emerald-800 font-medium">✨ Perfect! I'll create a delicious Chicken Broccoli Rice Bowl for you!</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-2xl transform rotate-6 opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {featuresContent?.title || 'Why Choose Our AI Recipe Generator?'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {featuresContent?.content || 'Our advanced AI understands your preferences and creates personalized recipes.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6 group-hover:bg-emerald-200 transition-colors duration-200">
                <Sparkles className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI-Powered Intelligence</h3>
              <p className="text-gray-600">
                Our advanced AI analyzes your ingredients and preferences to create personalized recipes that match your taste and dietary needs.
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6 group-hover:bg-emerald-200 transition-colors duration-200">
                <Clock className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Instant Results</h3>
              <p className="text-gray-600">
                Get complete recipes with ingredients, instructions, and cooking tips in seconds. No more wondering what to cook!
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6 group-hover:bg-emerald-200 transition-colors duration-200">
                <Users className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community Driven</h3>
              <p className="text-gray-600">
                Join thousands of home cooks sharing their AI-generated recipes and cooking experiences in our vibrant community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {aboutContent?.title || 'About Our Mission'}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {aboutContent?.content || 'We believe cooking should be accessible, creative, and fun. Our AI technology democratizes culinary expertise.'}
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  </div>
                  <p className="text-gray-600">Personalized recipes based on your available ingredients</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  </div>
                  <p className="text-gray-600">Dietary restrictions and preferences support</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  </div>
                  <p className="text-gray-600">Step-by-step cooking instructions with tips</p>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Learn more about us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="relative">
              <img
                src={aboutContent?.image_url || "https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg"}
                alt="About our mission"
                className="rounded-2xl shadow-xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-6 max-w-xs">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <ChefHat className="h-5 w-5 text-emerald-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">50,000+ Recipes</p>
                    <p className="text-xs text-gray-500">Generated this month</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Cooking?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Join thousands of home cooks who are already creating amazing meals with AI assistance.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Start Cooking with AI
            <ChefHat className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}