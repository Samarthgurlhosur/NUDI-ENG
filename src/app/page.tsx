import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Languages, MessageCircle, Brain, Trophy } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
      
      {/* Hero Section */}
      <section className="space-y-6 w-full mt-10">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 tracking-tight">
          Learn English Easily <br className="hidden md:block"/> 
          <span className="text-[var(--color-primary)]">Through Kannada</span>
        </h1>
        <p className="text-xl text-gray-500 font-medium max-w-xl mx-auto">
          The fun, free, and effective way to master English from zero to professional fluency.
        </p>
        
        {/* Placeholder for an engaging illustration */}
        <div className="w-full max-w-sm mx-auto h-48 bg-green-100 rounded-3xl flex items-center justify-center mb-8 border-4 border-green-200">
          <span className="text-6xl">🌍🎓🗣️</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mx-auto">
          <Link href="/auth/register" className="w-full sm:w-auto">
            <Button size="lg" fullWidth>Get Started</Button>
          </Link>
          <Link href="/auth/login" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" fullWidth>I already have a profile</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12">
        <h2 className="text-2xl font-bold mb-8 text-gray-700">Why Nudi English?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <Card className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-xl text-blue-500">
              <Languages size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Learn in Kannada</h3>
              <p className="text-sm text-gray-500 mt-1">Translations and grammar rules explained in your mother tongue.</p>
            </div>
          </Card>

          <Card className="flex items-start gap-4">
            <div className="bg-green-100 p-3 rounded-xl text-green-500">
              <MessageCircle size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Practice Speaking</h3>
              <p className="text-sm text-gray-500 mt-1">Real-life conversations with immediate pronunciation feedback.</p>
            </div>
          </Card>

          <Card className="flex items-start gap-4">
            <div className="bg-purple-100 p-3 rounded-xl text-purple-500">
              <Brain size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">AI Tutor</h3>
              <p className="text-sm text-gray-500 mt-1">Instant corrections and personalized lessons from our AI.</p>
            </div>
          </Card>

          <Card className="flex items-start gap-4">
            <div className="bg-yellow-100 p-3 rounded-xl text-yellow-500">
              <Trophy size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Stay Motivated</h3>
              <p className="text-sm text-gray-500 mt-1">Earn XP, maintain streaks, and climb the leaderboard.</p>
            </div>
          </Card>
        </div>
      </section>

    </div>
  );
}
