import logo from '/images/logo.png';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-slate-950 flex items-center justify-center z-50">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-slate-900/20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Prime Radiant
          </h1>
          <span className="text-2xl md:text-3xl bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent font-bold">
            Softwares
          </span>
        </div>

        {/* Multi-ring Loader */}
        <div className="relative w-32 h-32">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-4 border-purple-500/20"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-500 border-r-pink-500 animate-spin-slow"></div>
          
          {/* Middle ring */}
          <div className="absolute inset-4 rounded-full border-4 border-blue-500/20"></div>
          <div className="absolute inset-4 rounded-full border-4 border-transparent border-b-blue-500 border-l-cyan-500 animate-spin-reverse"></div>
          
          {/* Inner glow */}
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-500/40 via-pink-500/40 to-blue-500/40 animate-pulse blur-sm"></div>
          
          {/* Center logo placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-10 h-10 rounded-lg overflow-hidden">
            <img src={logo} alt="Logo" className="w-full h-full object-contain" />
           </div>
          </div>
        </div>

        <p className="text-gray-400 text-sm font-medium animate-pulse">
          Loading your experience...
        </p>
      </div>
    </div>
  );
}
