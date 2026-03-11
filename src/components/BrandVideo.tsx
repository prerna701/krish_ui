import React from "react";

const BrandVideo: React.FC = () => {
    return (
        <section className="relative px-6 bg-background-dark pb-24 z-20">

            <div className="max-w-[1200px] mx-auto flex justify-center">

                {/* Video Wrapper */}
                <div className="w-[85%] md:w-[70%] lg:w-[55%]
        relative group
        -translate-y-[12vh] md:-translate-y-[15vh] lg:-translate-y-[35vh]
        -mb-[12vh] md:-mb-[15vh] lg:-mb-[35vh]">

                    {/* Video Card */}
                    <div className="relative aspect-[16/9]
          rounded-[3rem] overflow-hidden
          border border-[#D4AF37]
          bg-black
          shadow-[0_40px_120px_-20px_rgba(212,175,55,0.45)]">

                        {/* Thumbnail */}
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-60
              transition-transform duration-[2500ms] group-hover:scale-110"
                            style={{
                                backgroundImage:
                                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCb2NGqYk7FSKaK7kESzguWFBRjzyZizeNZvR1vwpwhPiyOEgfcPef92A-q37XbF0nM4ZAOsWvQLdP5kJPHr9GEUYhJ8nRk2MQEj5MNhvxzaYz5aXOZYO4yPbTOvUMjiwjUmqBl7YZIkAxZth2-iVrNUuJKFDBZ3oUsppoTULwoPPybO1FKeuieZYiGA3vpVvzWay9LNx7v8u8nui4KVgWgBJhjI-UC5KTJ5VN6j_SEp7RYUIt8njQrbaLamZiUJAODIKMQGZEdNaTN")',
                            }}
                        />

                        {/* Dark overlay */}
                        <div className="absolute inset-0 bg-black/50"></div>

                        {/* CONTENT ON VIDEO */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 z-20">

                            {/* Subtitle */}


                            {/* Title */}


                            {/* Description */}


                            {/* Play Button */}
                            <button className="size-20 rounded-full bg-white/10 backdrop-blur-xl
              border border-[#D4AF37]
              text-[#D4AF37]
              flex items-center justify-center
              transition-all duration-500
              hover:scale-110 hover:bg-[#D4AF37] hover:text-black">

                                <span className="material-symbols-outlined text-4xl translate-x-1">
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
