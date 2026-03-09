export default function TruckerLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#F0F7F8] to-[#E0F0F2]">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-[#1a5d68] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-orange-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
        <h2 className="text-2xl font-bold text-[#1a5d68] mb-2 font-sans">
          Loading Trucker Dashboard...
        </h2>
        <p className="text-[#268999] font-medium font-sans">
          Please wait while we load your trucking information
        </p>
      </div>
    </div>
  );
}

