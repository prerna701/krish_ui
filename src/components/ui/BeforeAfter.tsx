import React, { useState, useMemo } from "react";
import GlossyButton from './GlossyButton';
import { useBeforeAfterCases } from '../../hooks/useBeforeAfterCases';

interface BeforeAfterProps {
    onViewAll?: () => void;
}

const BeforeAfter: React.FC<BeforeAfterProps> = ({ onViewAll }) => {
    const { cases, loading } = useBeforeAfterCases();
    const [showAll, setShowAll] = useState(false);

    const displayedCases = useMemo(() => {
        return showAll ? cases : cases.slice(0, 6);
    }, [cases, showAll]);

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
                {loading ? (
                    <div style={{ textAlign: "center", padding: "40px", color: "#555" }}>Loading...</div>
                ) : (
                    displayedCases.map(({ label, before, after }) => (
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
                )))}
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
