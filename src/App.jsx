import React, { useState } from 'react';

function App() {
  const [isLightOn, setIsLightOn] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center relative overflow-hidden">
      <div 
        className={`absolute inset-0 transition-all duration-1000 ${
          isLightOn 
            ? 'bg-gradient-to-b from-green-900/30 to-gray-900' 
            : 'bg-gray-900'
        }`}
      />
      
      <div className="relative z-10 flex items-center justify-center gap-16 w-full px-8">
        <div className="flex flex-col items-center relative">
          <div className="relative">
            <div className={`relative transition-all duration-500 ${
              isLightOn ? 'drop-shadow-[0_0_40px_rgba(134,239,172,0.6)]' : ''
            }`}>
              <div 
                className={`w-40 h-32 rounded-b-[50%] transition-colors duration-500 relative ${
                  isLightOn ? 'bg-gradient-to-b from-green-200 to-green-100' : 'bg-gray-700'
                }`}
                style={{
                  clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'
                }}
              >
                <div className="absolute top-10 left-1/2 -translate-x-1/2 flex gap-4">
                  <div className={`w-3 h-1.5 rounded-full transition-colors ${
                    isLightOn ? 'bg-gray-800' : 'bg-gray-600'
                  }`}></div>
                  <div className={`w-3 h-1.5 rounded-full transition-colors ${
                    isLightOn ? 'bg-gray-800' : 'bg-gray-600'
                  }`}></div>
                </div>
                {isLightOn && (
                  <div className="absolute top-16 left-1/2 -translate-x-1/2">
                    <div className="w-10 h-5 border-b-4 border-gray-800 rounded-b-full bg-pink-400"></div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="w-3 h-40 bg-gray-500 mx-auto mt-1"></div>
            
            <div className="w-24 h-2 bg-gray-600 rounded-full mx-auto"></div>
            <div className="w-28 h-3 bg-gray-700 rounded-full mx-auto mt-1"></div>
            
            <div 
              className="absolute top-[60%] left-1/2 transform -translate-x-1/2 cursor-pointer hover:translate-y-1 transition-transform"
              onClick={() => setIsLightOn(!isLightOn)}
            >
              <div className="w-0.5 h-16 bg-gray-400"></div>
              <div className="w-3 h-5 bg-white rounded-full mx-auto border border-gray-400"></div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-700 ${
          isLightOn 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 translate-x-10 pointer-events-none'
        }`}>
          <div className="bg-gray-800 rounded-2xl p-8 w-96 border-4 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.5)]">
            <h1 className="text-white text-3xl font-bold text-center mb-8">Welcome Back</h1>
            
            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm block mb-2">Username</label>
                <input 
                  type="text" 
                  placeholder="Enter your username"
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-green-500"
                />
              </div>
              
              <div>
                <label className="block text-gray-400 mb-2 text-sm">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-green-500"
                />
              </div>
              
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors">
                Login
              </button>
              
              <div className="text-center mt-4">
                <a href="#" className="text-gray-400 text-sm hover:text-green-400">
                  Forgot Password?
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;