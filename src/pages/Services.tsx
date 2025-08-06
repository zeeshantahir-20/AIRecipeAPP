import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ChefHat, 
  Sparkles, 
  Clock, 
  Heart, 
  Shield, 
  Zap, 
  Users, 
  BookOpen,
  ArrowRight,
  Check
} from 'lucide-react';

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 to-blue-700 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl text-emerald-100 leading-relaxed">
            Discover how our AI-powered platform transforms your cooking experience with intelligent recipe generation and personalized culinary guidance.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From instant recipe generation to personalized meal planning, we provide comprehensive culinary solutions powered by advanced AI technology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* AI Recipe Generation */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8 border border-emerald-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mr-4">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI Recipe Generation</h3>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Transform any combination of ingredients into delicious, practical recipes. Our AI analyzes your available ingredients, dietary preferences, and cooking skill level to create personalized recipes instantly.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Instant recipe creation from ingredients</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Dietary restriction support</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Skill-level appropriate instructions</span>
                </div>
              </div>
              <Link
                to="/signup"
                className="inline-flex items-center text-emerald-700 hover:text-emerald-800 font-semibold"
              >
                Try Recipe Generation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* Smart Meal Planning */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-4">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Smart Meal Planning</h3>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Plan your entire week with AI assistance. Get balanced meal suggestions, shopping lists, and prep schedules that fit your lifestyle and nutritional goals.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-blue-600 mr-3" />
                  <span className="text-gray-700">Weekly meal planning</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-blue-600 mr-3" />
                  <span className="text-gray-700">Automated shopping lists</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-blue-600 mr-3" />
                  <span className="text-gray-700">Nutritional balance optimization</span>
                </div>
              </div>
              <Link
                to="/signup"
                className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold"
              >
                Start Planning
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Additional Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-200">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Dietary Support</h4>
              <p className="text-gray-600 text-sm">
                Vegetarian, vegan, keto, gluten-free, and other dietary preferences fully supported.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-200">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Safe & Reliable</h4>
              <p className="text-gray-600 text-sm">
                All recipes tested for safety and practicality with clear cooking instructions.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-200">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-yellow-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Lightning Fast</h4>
              <p className="text-gray-600 text-sm">
                Get complete recipes with ingredients and instructions in under 10 seconds.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Recipe Library</h4>
              <p className="text-gray-600 text-sm">
                Save, organize, and share your favorite AI-generated recipes with the community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your cooking needs. Start free and upgrade as you discover the power of AI cooking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Free</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  $0<span className="text-lg font-normal text-gray-600">/month</span>
                </div>
                <p className="text-gray-600">Perfect for getting started</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">5 recipes per day</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Basic dietary filters</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Recipe saving</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Community access</span>
                </div>
              </div>

              <Link
                to="/signup"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-center block"
              >
                Get Started Free
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="bg-emerald-600 rounded-2xl shadow-xl border-2 border-emerald-500 p-8 relative transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
                <div className="text-4xl font-bold text-white mb-2">
                  $9<span className="text-lg font-normal text-emerald-100">/month</span>
                </div>
                <p className="text-emerald-100">For serious home cooks</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-200 mr-3" />
                  <span className="text-white">Unlimited recipes</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-200 mr-3" />
                  <span className="text-white">Advanced dietary options</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-200 mr-3" />
                  <span className="text-white">Meal planning tools</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-200 mr-3" />
                  <span className="text-white">Shopping list generation</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-200 mr-3" />
                  <span className="text-white">Priority support</span>
                </div>
              </div>

              <Link
                to="/signup"
                className="w-full bg-white hover:bg-gray-50 text-emerald-600 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-center block"
              >
                Start Pro Trial
              </Link>
            </div>

            {/* Team Plan */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Team</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  $19<span className="text-lg font-normal text-gray-600">/month</span>
                </div>
                <p className="text-gray-600">For families and groups</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Everything in Pro</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">5 user accounts</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Shared recipe collections</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Family meal planning</span>
                </div>
                <div className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-600 mr-3" />
                  <span className="text-gray-700">Admin dashboard</span>
                </div>
              </div>

              <Link
                to="/signup"
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-center block"
              >
                Start Team Plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <ChefHat className="h-16 w-16 text-white mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Kitchen?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Join thousands of home cooks who are already creating amazing meals with AI assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 transition-colors duration-200"
            >
              Start Free Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-emerald-700 transition-colors duration-200"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}