import React from "react";

const BrandVideo: React.FC = () => {
    return (
        <section className="relative px-6 bg-[#0D1023] pb-6 z-20">

            <div className="max-w-[1200px] mx-auto flex justify-center">

                {/* Video Wrapper */}
                <div className="w-[85%] md:w-[70%] lg:w-[55%]
        relative group
        -translate-y-[12vh] md:-translate-y-[15vh] lg:-translate-y-[35vh]
        -mb-[12vh] md:-mb-[15vh] lg:-mb-[35vh]">

                    {/* Video Card */}
                    <div className="relative aspect-[16/9] lg:aspect-[21/9]
          rounded-[2rem] md:rounded-[3rem] overflow-hidden
          border-2 border-[#D3A121]/50 hover:border-[#D3A121] transition-colors duration-700
          bg-[#0D1023]
          shadow-[0_20px_60px_-15px_rgba(211,161,33,0.3)] hover:shadow-[0_30px_80px_-20px_rgba(211,161,33,0.5)]">

                        {/* Thumbnail */}
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-70
              transition-transform duration-[2500ms] group-hover:scale-105"
                            style={{
                                backgroundImage:
                                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCb2NGqYk7FSKaK7kESzguWFBRjzyZizeNZvR1vwpwhPiyOEgfcPef92A-q37XbF0nM4ZAOsWvQLdP5kJPHr9GEUYhJ8nRk2MQEj5MNhvxzaYz5aXOZYO4yPbTOvUMjiwjUmqBl7YZIkAxZth2-iVrNUuJKFDBZ3oUsppoTULwoPPybO1FKeuieZYiGA3vpVvzWay9LNx7v8u8nui4KVgWgBJhjI-UC5KTJ5VN6j_SEp7RYUIt8njQrbaLamZiUJAODIKMQGZEdNaTN")',
                            }}
                        />

                        {/* Dark overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/80"></div>

                        {/* CONTENT ON VIDEO */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-12 z-20">

                            {/* Subtitle */}
                            <span className="text-[#D3A121] text-[10px] md:text-sm font-bold uppercase tracking-[0.5em] mb-4">
                                Experience Luxury
                            </span>

                            {/* Title */}
                            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4 drop-shadow-xl">
                                The DRoyalCore Journey
                            </h2>

                            {/* Description */}
                            <p className="text-white/80 text-sm md:text-base max-w-xl mx-auto mb-10 font-medium leading-relaxed drop-shadow-md">
                                Discover the science and artistry behind our signature skin rituals. Immerse yourself in a world where modern innovation meets timeless elegance.
                            </p>

                            {/* Play Button */}
                            <button className="size-16 md:size-24 rounded-full bg-gold-gradient backdrop-blur-xl
              border-none shadow-[0_0_40px_rgba(211,161,33,0.4)]
              text-[#4e4400]
              flex items-center justify-center
              transition-all duration-500 hover:scale-110 hover:shadow-[0_0_60px_rgba(211,161,33,0.6)] group/btn">

                                <span className="material-symbols-outlined text-4xl md:text-5xl translate-x-1 group-hover/btn:scale-110 transition-transform">
                                    play_arrow
                                </span>

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default BrandVideo;
