const CarrieBanner = () => {
  return (
    <div className="mt-16 mb-12">
      <div className="bg-black border border-white/20 p-12 flex items-center justify-center relative min-h-[200px]">
        <div className="text-center">
          <h2 className="text-[120px] font-bold tracking-wider mb-4" style={{
            color: '#ff8c42',
            textShadow: '0 0 20px rgba(255, 140, 66, 0.5)',
            fontFamily: 'Impact, Arial Black, sans-serif',
            letterSpacing: '0.05em'
          }}>
            "CARRIE"
          </h2>
          <p className="text-[24px] mb-6" style={{
            color: '#ff8c42',
            fontFamily: 'Georgia, serif'
          }}>
            If only they knew she had the power.
          </p>
        </div>
        <div className="absolute bottom-4 right-8 text-white/60 text-[16px]">
          Carrie (Film 1976)
        </div>
      </div>
    </div>
  );
};

export default CarrieBanner;