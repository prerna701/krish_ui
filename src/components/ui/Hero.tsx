import React from "react";
import heroVideo from "../../assets/v1.mp4";

const Hero: React.FC = () => {
    return (
        <section className="relative w-full bg-[#0D1023] mb-[320px] z-10 md:max-h-[70vh] ">
            <video
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
                style={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "cover",
                }}
            />
        </section>
    );
};

export default Hero;
