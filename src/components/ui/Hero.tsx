import React from "react";
import heroVideo from "../../assets/v1.mp4";

const Hero: React.FC = () => {
    return (
        <section className="relative isolate min-h-[100dvh] overflow-hidden bg-[#1f1f1d] px-4 py-6 text-white">
            <div className="mx-auto min-h-[540px] max-w-[1104px] overflow-hidden border border-[#5d5030]/70 bg-[#080806] shadow-[0_28px_80px_rgba(0,0,0,0.5)]">
                <div className="relative min-h-[540px] overflow-hidden pt-[58px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_9%,rgba(211,161,33,0.38),transparent_19%),radial-gradient(circle_at_48%_48%,rgba(255,211,98,0.1),transparent_20%),linear-gradient(90deg,#090805_0%,#0e0c08_42%,#090912_100%)]" />
                    <div className="absolute inset-y-[58px] left-0 w-[58%] bg-[radial-gradient(circle_at_5%_15%,rgba(255,212,92,0.26),transparent_22%),linear-gradient(135deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_22%),linear-gradient(112deg,transparent_0_20%,rgba(240,193,87,0.26)_20.5%,transparent_21.3%_46%,rgba(255,226,135,0.18)_46.4%,transparent_47.1%)] opacity-80" />
                    <div className="absolute inset-y-[58px] left-0 w-[49%] bg-[radial-gradient(ellipse_at_28%_35%,rgba(255,255,255,0.11),transparent_24%),linear-gradient(126deg,transparent_0_29%,rgba(255,219,134,0.22)_29.2%,transparent_30.1%_63%,rgba(255,220,140,0.24)_63.4%,transparent_64.2%)] mix-blend-screen opacity-55" />
                    <div className="absolute bottom-0 left-0 top-[58px] w-[205px] opacity-[0.16] [background-image:linear-gradient(30deg,rgba(212,175,55,0.8)_12%,transparent_12.5%,transparent_87%,rgba(212,175,55,0.8)_87.5%,rgba(212,175,55,0.8)),linear-gradient(150deg,rgba(212,175,55,0.8)_12%,transparent_12.5%,transparent_87%,rgba(212,175,55,0.8)_87.5%,rgba(212,175,55,0.8)),linear-gradient(30deg,rgba(212,175,55,0.8)_12%,transparent_12.5%,transparent_87%,rgba(212,175,55,0.8)_87.5%,rgba(212,175,55,0.8)),linear-gradient(150deg,rgba(212,175,55,0.8)_12%,transparent_12.5%,transparent_87%,rgba(212,175,55,0.8)_87.5%,rgba(212,175,55,0.8)),linear-gradient(60deg,rgba(212,175,55,0.34)_25%,transparent_25.5%,transparent_75%,rgba(212,175,55,0.34)_75%,rgba(212,175,55,0.34)),linear-gradient(60deg,rgba(212,175,55,0.34)_25%,transparent_25.5%,transparent_75%,rgba(212,175,55,0.34)_75%,rgba(212,175,55,0.34))] [background-position:0_0,0_0,34px_60px,34px_60px,0_0,34px_60px] [background-size:68px_120px]" />

                    <div className="absolute right-0 top-[58px] h-[482px] w-[58%] overflow-hidden">
                        <video
                            src={heroVideo}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute left-[8%] top-[48px] h-[360px] w-[82%] rotate-[-2deg] rounded-sm object-cover opacity-55 blur-[1.5px] saturate-[0.75]"
                        />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_43%,rgba(230,235,239,0.72),transparent_7%),radial-gradient(circle_at_92%_55%,rgba(255,255,255,0.58),transparent_5%),radial-gradient(circle_at_81%_61%,rgba(255,255,255,0.42),transparent_12%),radial-gradient(circle_at_62%_20%,rgba(220,177,61,0.62),transparent_4%),radial-gradient(circle_at_52%_17%,rgba(255,221,118,0.5),transparent_3%),radial-gradient(circle_at_58%_32%,rgba(125,0,160,0.45),transparent_9%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_63%_51%,rgba(255,211,98,0.45)_0_1px,transparent_1.5px),radial-gradient(circle_at_40%_28%,rgba(255,211,98,0.45)_0_1px,transparent_1.5px),radial-gradient(circle_at_78%_72%,rgba(255,211,98,0.4)_0_1px,transparent_1.5px)] [background-size:44px_44px,58px_58px,34px_34px]" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_47%,transparent_0%,rgba(8,8,10,0.12)_45%,rgba(8,8,10,0.86)_92%)]" />
                    </div>

                    <div className="relative z-10 grid min-h-[482px] grid-cols-1 items-center px-8 py-10 md:grid-cols-[1fr_0.9fr] md:px-[162px] md:py-0 lg:px-[162px]">
                        <div className="max-w-[520px] pt-4 md:pt-2">
                            <p className="mb-4 font-serif text-[16px] italic leading-none text-[#d8bf75] md:text-[18px]">
                                The art of skin ritual
                            </p>
                            <h1 className="font-serif text-[58px] font-bold leading-[0.91] tracking-normal text-[#d9bd72] [text-shadow:_0_2px_0_#6a5327,_0_12px_24px_rgba(0,0,0,0.78)] md:text-[80px] lg:text-[82px]">
                                DRoyalCore
                                <br />
                                Essence
                            </h1>
                            <p className="mt-6 max-w-[440px] text-[12px] font-medium leading-[1.55] text-white/82 md:text-[13px]">
                                Advanced skin treatments shaped with calm precision, gold-standard care, and a clinic experience that feels quietly indulgent.
                            </p>

                            <div className="mt-6 flex flex-wrap items-center gap-4">
                                <a
                                    href="/treatments"
                                    className="group inline-flex h-[30px] items-center gap-3 bg-[#d2aa35] px-5 text-[8px] font-extrabold uppercase tracking-[0.22em] text-[#191206] shadow-[0_14px_26px_rgba(201,155,45,0.32)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:bg-[#f0cc5d] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#080806] active:scale-[0.98]"
                                >
                                    Explore treatments
                                    <span className="h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-white/85 transition-transform duration-500 group-hover:translate-x-0.5" />
                                </a>
                                <a
                                    href="#brand-video"
                                    className="inline-flex h-[30px] items-center gap-1.5 text-[8px] font-extrabold uppercase tracking-[0.22em] text-white/78 transition-colors duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/70 focus:ring-offset-2 focus:ring-offset-[#080806]"
                                >
                                    Watch film
                                    <span className="material-symbols-outlined text-[13px]">chevron_right</span>
                                </a>
                            </div>
                        </div>

                        <div className="relative mt-10 h-[250px] md:mt-0 md:h-[360px]">
                            <div className="absolute left-1/2 top-[46%] w-[322px] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#9b7e3c] bg-[#14100d] p-2 shadow-[0_20px_55px_rgba(0,0,0,0.62),0_0_0_6px_rgba(219,178,69,0.12)] md:left-[54%] md:w-[326px]">
                                <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-[#d6b35b]/45 bg-black">
                                    <video
                                        src={heroVideo}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="h-full w-full object-cover opacity-80 saturate-[0.78]"
                                    />
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_51%_50%,rgba(212,175,55,0.25),transparent_18%),linear-gradient(180deg,rgba(0,0,0,0.25),rgba(0,0,0,0.62))]" />
                                    <p className="absolute left-4 top-4 text-[8px] font-extrabold uppercase tracking-[0.22em] text-[#d6b35b]">
                                        Featured film
                                    </p>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="material-symbols-outlined flex size-11 items-center justify-center rounded-full border border-[#735a22] bg-[#d2aa35] pl-0.5 text-[25px] text-[#191206] shadow-[0_0_28px_rgba(212,175,55,0.4)]">
                                            play_arrow
                                        </span>
                                    </div>
                                    <p className="absolute bottom-5 left-4 right-4 font-serif text-[22px] leading-none text-white [text-shadow:_0_2px_10px_rgba(0,0,0,0.8)]">
                                        The DRoyalCore Journey
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
