import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound: React.FC = () => (
  <div className="min-h-screen bg-brand-black text-white">
    <Navbar />
    <main className="max-w-3xl mx-auto px-4 pt-40 pb-24 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">That page isn’t here</h1>
      <p className="text-brand-silver mb-8">The link may be old. Here is where most people are headed:</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/" className="bg-brand-purple hover:bg-brand-purpleLight text-white px-6 py-3 rounded-lg font-bold">Go to the home page</Link>
        <Link to="/book" className="border border-white/20 hover:border-white/50 text-white px-6 py-3 rounded-lg font-bold">Book a free Growth Audit</Link>
      </div>
    </main>
    <Footer />
  </div>
);
export default NotFound;
