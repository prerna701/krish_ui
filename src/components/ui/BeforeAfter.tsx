import React from "react";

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
];

interface BeforeAfterProps {
    onViewAll?: () => void;
}

const BeforeAfter: React.FC<BeforeAfterProps> = ({ onViewAll }) => (
    <section style={{ background: "#fff", padding: "60px 24px" }}>
        <h2 style={{ textAlign: "center", fontSize: "2rem", fontWeight: 700, marginBottom: 8, color: "#111" }}>
            Before &amp; After
        </h2>
        <p style={{ textAlign: "center", color: "#555", marginBottom: 40, fontSize: "0.95rem" }}>
            Real results from our skin rituals
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center", maxWidth: 1100, margin: "0 auto" }}>
            {cases.map(({ label, before, after }) => (
                <div
                    key={label}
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
        <div className="mt-16 flex justify-center">
            <button
                onClick={onViewAll}
                className="group relative px-10 py-4 bg-transparent border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#D4AF37] rounded-full transition-all duration-500 overflow-hidden"
            >
                <span className="relative z-10 font-bold tracking-widest text-sm flex items-center gap-3">
                    VIEW ALL RESULTS
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">east</span>
                </span>
                <div className="absolute inset-0 bg-[#D4AF37] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <style>{`
                    .group:hover .relative { color: black !important; }
                `}</style>
            </button>
        </div>
    </section>
);

export default BeforeAfter;
