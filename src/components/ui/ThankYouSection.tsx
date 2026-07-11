
type ThankYouSectionProps = {
  onContactClick: () => void;

}

const ThankYouSection = ({ onContactClick }: ThankYouSectionProps) => {
  return (
    <section className="bg-[#020617] py-10 px-4 min-h-[400px]">
      <div className="max-w-4xl mx-auto">

        {/* Animated border wrapper */}
        <div className="relative p-[2px] rounded-2xl overflow-hidden">

          {/* Moving golden border */}
          <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(120deg,#D4AF37,#f6e27a,#D4AF37,#b8962e)] bg-[length:300%_300%] animate-goldBorder"></div>

          {/* Card */}
          <div className="relative group bg-[#0f172a]/40 backdrop-blur-md rounded-2xl md:p-10 min-h-[300px] text-center transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]">

            <div className="mb-4 flex justify-center items-center gap-2 bg-[#000000]/20 px-4 py-2 rounded-full mx-auto w-max">
              <span className="text-[#D4AF37] text-xl">✦</span>

              <h2 className="text-[#F5F5DC] text-2xl md:text-4xl font-serif font-bold tracking-tight">
                Thank You for <span className="text-[#D4AF37]">Visiting</span>
              </h2>

              <span className="text-[#D4AF37] text-xl">✦</span>
            </div>

            <p className="text-[#F5F5DC]/60 text-sm md:text-base italic mb-8 max-w-xl mx-auto">
              "Your presence defines our purpose. Connect with us to begin your journey."
            </p>

            <button
              onClick={onContactClick}
              className="group relative inline-flex items-center gap-3 px-8 py-3 bg-[#D4AF37] text-black font-bold uppercase tracking-[2px] text-[10px] rounded-full overflow-hidden transition-all duration-300 hover:bg-[#F5F5DC] hover:scale-105 shadow-lg"
            >
              <span className="relative">Contact Us</span>
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ThankYouSection;