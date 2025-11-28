import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg p-10 max-w-xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Welcome Home
        </h1>
        <p className="text-gray-600 text-lg mb-6">
          This is your beautifully designed Home page.  
          Enjoy clean layout, soft colors, and modern UI.
        </p>

        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition-all">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Home;
