import React from 'react';
import { ChefHat, Users, Lightbulb, Target } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-blue-50 py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About AI Recipe Generator
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We're on a mission to revolutionize home cooking by making culinary creativity accessible to everyone through the power of artificial intelligence.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-4">
                We believe that everyone deserves to enjoy delicious, home-cooked meals regardless of their cooking experience or the ingredients they have on hand. Our AI-powered platform bridges the gap between what's in your kitchen and what's possible on your plate.
              </p>
              <p className="text-lg text-gray-600">
                By leveraging advanced artificial intelligence, we transform the overwhelming question of "what should I cook?" into an exciting journey of culinary discovery.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
                alt="Our mission"
                className="rounded-lg shadow-xl w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                <ChefHat className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality First</h3>
              <p className="text-gray-600">
                Every recipe is crafted with attention to taste, nutrition, and cooking practicality.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Accessibility</h3>
              <p className="text-gray-600">
                Making gourmet cooking accessible to everyone, regardless of skill level or budget.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                <Lightbulb className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600">
                Continuously improving our AI to provide more creative and personalized recipes.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                <Target className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Purpose</h3>
              <p className="text-gray-600">
                Reducing food waste and inspiring healthier eating habits through smart recipe generation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
          </div>

          <div className="prose prose-lg mx-auto text-gray-600">
            <p>
              The idea for AI Recipe Generator was born from a simple frustration: standing in front of an open refrigerator, 
              looking at random ingredients, and having no idea what to cook. We've all been there – tired after a long day, 
              hungry, and overwhelmed by the endless possibilities and decisions involved in meal preparation.
            </p>

            <p>
              Our founders, a team of food enthusiasts and technology experts, realized that artificial intelligence could 
              solve this everyday problem. By training our AI on thousands of recipes, cooking techniques, and flavor profiles, 
              we created a system that can instantly transform your available ingredients into delicious, practical meal ideas.
            </p>

            <p>
              What started as a solution to reduce food waste and simplify meal planning has evolved into a comprehensive 
              platform that inspires culinary creativity. Today, our AI has generated over 100,000 recipes for home cooks 
              around the world, helping them discover new flavors and cooking techniques they never would have tried otherwise.
            </p>

            <p>
              We're proud to be part of the movement that's making cooking more accessible, sustainable, and enjoyable for 
              everyone. Whether you're a beginner cook looking for simple meals or an experienced chef seeking inspiration, 
              our AI is here to be your creative culinary partner.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600">The passionate people behind AI Recipe Generator</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-emerald-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <ChefHat className="h-16 w-16 text-emerald-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">M. Zeeshan Tahir</h3>
              <p className="text-emerald-600 font-medium mb-2">CEO & Founder</p>
              <p className="text-gray-600">
                Former chef turned tech entrepreneur with a passion for making cooking accessible to everyone.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-emerald-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Lightbulb className="h-16 w-16 text-emerald-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Marcus Rodriguez</h3>
              <p className="text-emerald-600 font-medium mb-2">CTO & Co-Founder</p>
              <p className="text-gray-600">
                AI researcher and developer with expertise in natural language processing and machine learning.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-emerald-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="h-16 w-16 text-emerald-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Emily Johnson</h3>
              <p className="text-emerald-600 font-medium mb-2">Head of Product</p>
              <p className="text-gray-600">
                Product designer focused on creating intuitive experiences that make cooking fun and stress-free.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}