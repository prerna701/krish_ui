import React, { useState, useEffect } from "react";

interface HeroProps {
    title?: string;
    subtitle?: string;
    description?: string;
    onCtaClick?: () => void;
}

const Hero: React.FC<HeroProps> = () => {
    const images = [
        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBaQUoBP0dmYd5LkdwCQi93q5j21U26k6UpKkfyLivLWaxj5tLxLsjAy00HoBTL1xDd8iCnxyYE42RCT5JJQIUqUM81kfpRBuvCDp2fYYlSV0kmlz88Fwp2FnZjequ6lqgBOPxI66UiBXuUaCMNqWLU49x0sGsLVkGja36ILw_ORmWGOqeTNKMWzTq8sdL-OFE-Oid57O22TCWfw2MTwkLN9GBDXOG-W1qyP0-AjrUJpnyPpDNtKMKhNcYx24QOEpTHZIYplbkh6ly7")',
        'url("https://images.unsplash.com/photo-1615397323237-671e3db3d0d5?q=80&w=2000&auto=format&fit=crop")',
        'url("https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=2000&auto=format&fit=crop")',
        'url("https://images.unsplash.com/photo-1512496015851-a1fbbfc61414?q=80&w=2000&auto=format&fit=crop")',
        'url("https://images.unsplash.com/photo-1611077543884-699ce5ee0965?q=80&w=2000&auto=format&fit=crop")'
    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [prevImageIndex, setPrevImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => {
                setPrevImageIndex(prevIndex);
                return (prevIndex + 1) % images.length;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative mt-[120px] flex justify-center bg-background-dark z-10">

            <div className="w-full max-w-[1400px] px-6">

                <div
                    className="
          relative
          w-full
          h-[55vh] md:h-[60vh] lg:h-[65vh]
          rounded-[3rem]
          overflow-hidden
          border border-[#D4AF37]
          shadow-[0_20px_80px_-20px_rgba(212,175,55,0.3)]
          "
                >
                    {images.map((imgUrl, index) => {
                        let opacityClass = "opacity-0";
                        let zIndexClass = "z-0";

                        if (index === currentImageIndex) {
                            opacityClass = "opacity-100";
                            zIndexClass = "z-20";
                        } else if (index === prevImageIndex) {
                            opacityClass = "opacity-100";
                            zIndexClass = "z-10";
                        }

                        return (
                            <div
                                key={index}
                                className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${opacityClass} ${zIndexClass}`}
                                style={{
                                    backgroundImage: imgUrl,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            ></div>
                        );
                    })}

                    {/* Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90 pointer-events-none z-30"></div>

                </div>

            </div>

        </section>
    );
};

export default Hero;
