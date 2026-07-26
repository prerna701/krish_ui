import React, { useState } from "react";
import GlossyButton from './GlossyButton';

const cases = [
    {
        label: "Acne Treatment",
        before: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
        after: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=80",
    },
    {
        label: "Skin Brightening",
        before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80",
        after: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=400&q=80",
    },
    {
        label: "Anti-Aging",
        before: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=400&q=80",
        after: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80",
    },
    {
        label: "Scar Removal",
        before: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
        after: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    },
    {
        label: "Pigmentation",
        before: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
        after: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    },
    {
        label: "Pore Minimizing",
        before: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80",
        after: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80",
    },
    {
        label: "Fine Lines",
        before: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&q=80",
        after: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
        label: "Texture Improvement",
        before: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
        after: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80",
    }
];

interface BeforeAfterProps {
    onViewAll?: () => void;
}

const BeforeAfter: React.FC<BeforeAfterProps> = ({ onViewAll }) => {
    const [showAll, setShowAll] = useState(false);
    const displayedCases = showAll ? cases : cases.slice(0, 6);

    const handleViewAll = () => {
        if (onViewAll && !showAll) {
            onViewAll();
        }
        setShowAll(!showAll);
    };

    return (
        <section
            className="bg-gradient-to-br from-[#F2E9D8] via-[#EADBCA] to-[#D9A577] min-h-[calc(100vh-90px)] py-8 px-6 flex flex-col justify-center w-full transition-all duration-500"
        >
            <h2 style={{ textAlign: "center", fontSize: "2rem", fontWeight: 700, marginBottom: 8, color: "#111" }}>
                Before &amp; After
            </h2>
            <p style={{ textAlign: "center", color: "#555", marginBottom: 24, fontSize: "0.95rem", width: "100%" }}>
                Real results from our skin rituals
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center", maxWidth: 1100, margin: "0 auto" }}>
                {displayedCases.map(({ label, before, after }) => (
                    <div
                        key={label}
                        className="animate-fade-in-up"
                        style={{
                            border: "2px dotted #111",
                            borderRadius: 16,
                            background: "#fff",
                            padding: 20,
                            width: "100%",
                            maxWidth: 340,
                            boxSizing: "border-box",
                        }}
                    >
                        <p style={{ textAlign: "center", fontWeight: 600, marginBottom: 16, color: "#111", fontSize: "0.9rem", letterSpacing: "0.05em" }}>
                            {label}
                        </p>

                        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
                            {/* Before */}
                            <div style={{ flex: 1, textAlign: "center" }}>
                                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", letterSpacing: "0.1em", textTransform: "uppercase" }}>Before</span>
                                <img src={before} alt={`${label} before`} style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8, marginTop: 6 }} />
                            </div>

                            {/* Divider */}
                            <div style={{ width: 1, height: 180, background: "#ddd", margin: "0 12px", flexShrink: 0 }} />

                            {/* After */}
                            <div style={{ flex: 1, textAlign: "center" }}>
                                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#888", letterSpacing: "0.1em", textTransform: "uppercase" }}>After</span>
                                <img src={after} alt={`${label} after`} style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8, marginTop: 6 }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* View All Button */}
            {cases.length > 6 && (
                <div className="mt-8 flex justify-center w-full flex-shrink-0">
                    <GlossyButton onClick={handleViewAll}>
                        {showAll ? "SHOW LESS" : "VIEW ALL RESULTS"}
                    </GlossyButton>
                </div>
            )}
        </section>
    );
};

export default BeforeAfter;
