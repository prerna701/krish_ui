export interface Treatment {
    id: string;
    title: string;
    subtitle: string;
    price: string;
    image: string;
    description: string;
    about: string;
    duration: string;
    process: { title: string; description: string }[];
    benefits: { title: string; description: string; icon: string }[];
    aftercare: string[];
    results: { label: string; before: string; after: string }[];
}


export const treatmentsData: Record<string, Treatment> = {
    "korean-facials": {
        id: "korean-facials",
        title: "The Golden Glow Facial",
        subtitle: "Signature Ritual",
        price: "285.00",
        duration: "90 Mins",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCquyVgQ9FPEUXGm2OH9yfoIIFhNnsZp_4nsedeHYMHZ3qNWUZcI_eNmLWElWovCzNGfwCVVLnW26ey7cVq-kalwXAynW1O8Kbgz0zrVN35ES73QwEsd-oSOp_062iPzRz5Gy313EuRdkvxFTDbZvNLqpKosph7mOnR-RF0qMbSFWzGid2izEJ01wG7-c4pMhCwBJcnUhptkId_f5q18UscxxTKSdyxxCmejZJN1hdajF2182MK-Creqz7sr28T0pE01iiuXMzhCalQ",
        description: "Experience the pinnacle of skincare where ancient Korean wisdom meets modern luxury.",
        about: "Experience the pinnacle of skincare where ancient Korean wisdom meets modern luxury. This treatment utilizes rare ingredients and time-honored techniques to transform your complexion into a luminous, porcelain masterpiece.",
        process: [
            { title: "Deep Cleansing", description: "Double-cleansing method using fermented botanical oils to remove all impurities." },
            { title: "Snail Mucin Infusion", description: "High-concentration snail secretion filtrate for intense cellular repair and hydration." },
            { title: "24k Gold Mask", description: "A luxury lifting mask infused with 24k gold flakes to brighten and firm the skin." },
            { title: "Lymphatic Massage", description: "Traditional sculptural face massage to drain toxins and redefine facial contours." }
        ],
        benefits: [
            { title: "Radiance", description: "Instant glow and brightness from within.", icon: "auto_awesome" },
            { title: "Anti-ageing", description: "Visible reduction in fine lines and fatigue.", icon: "history_toggle_off" },
            { title: "Porcelain Finish", description: "Smooth, refined skin texture and even tone.", icon: "face" }
        ],
        aftercare: [
            "Avoid direct sun exposure for 24 hours.",
            "Drink plenty of water to assist detoxification.",
            "Do not apply heavy makeup for at least 12 hours.",
            "Use a high-quality SPF 50+ the following morning."
        ],
        results: [
            { label: "Golden Glow Case #1", before: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500&q=80", after: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500&q=80" },
            { label: "Golden Glow Case #2", before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&q=80", after: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=500&q=80" }
        ]
    },
    "acne-treatment": {
        id: "acne-treatment",
        title: "Clear Skin Therapy",
        subtitle: "Acne Specialist",
        price: "245.00",
        duration: "60 Mins",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOSzbHVgb_els26pZhCPLqweeQI0vfq_sx_gOkhrSBj-GtylARW9kFc1U_c7dky4tRESGCxuso4noELPHGF6SsY6qM_reqZA6x_PU8wXsnqGD8mCd5aTSpXs5h5wqPGNXLB_k7wtxiR791B2Zm-fIWOm5rqdrbihKBeQD7dMWMXn42SKbec0JeJpNCCpQzkdJoyjfm2FIjVxHgoM1LBrVylWSPMk0jnaVA_Y8FBBIOboHHquooywBos1njc0Cea7ED7D0FxediSJHp",
        description: "Over 500+ successful acne treatments. Experience therapeutic care backed by clinical results.",
        about: "Experience therapeutic care backed by clinical results and expert care. Our Acne Specialist Ritual is designed to target root causes while soothing inflammation and preventing future breakouts.",
        process: [
            { title: "Clinical Consult", description: "Detailed analysis of skin condition and breakout triggers." },
            { title: "Deep Pore Cleansing", description: "Steam and enzyme-based exfoliation to clear follicular blockages." },
            { title: "Blue Light Therapy", description: "Targeted LED therapy to eliminate acne-causing bacteria." },
            { title: "Soothing Mask", description: "Algotherapy mask to reduce redness and inflammation." }
        ],
        benefits: [
            { title: "Clarity", description: "Significant reduction in active lesions.", icon: "spa" },
            { title: "Refined Pores", description: "Minimized appearance of enlarged pores.", icon: "texture" },
            { title: "Oil Control", description: "Balanced sebum production for lasting results.", icon: "water_drop" }
        ],
        aftercare: [
            "Use only non-comedogenic products.",
            "Avoid touching or picking at the skin.",
            "Apply the prescribed topical treatment nightly.",
            "Keep pillowcases fresh and clean."
        ],
        results: [
            { label: "Acne Clear Case #1", before: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&q=80", after: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500&q=80" },
            { label: "Acne Clear Case #2", before: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&q=80", after: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=500&q=80" }
        ]
    },
    "hydra-facials": {
        id: "hydra-facials",
        title: "Deep Hydra Infusion",
        subtitle: "Hydration Ritual",
        price: "315.00",
        duration: "75 Mins",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzWJdTZ_bVFDrTjpIFGp4T6UAgR8OBmBBda03bJSvKybhdQW5Plb0TogTckPmzr6Naf5LHYP82d8xOdK9kylcTGqes2tpMW3rB5I441V8myTPWBYzYtzWa9fjgP8Yfzu_5xVpnyxxBAj9AAfd2gwFqESsPig28WE_a9OpELmHCp4h1qCo-KBueGT1uUwx8u6y0j2cvq_-8SFqHSAqDY0yYdl0KPNMx0-F1cHgJkAUnGEipOW9c8eWG3j7Yn3v9RJR4vwTLHFA_o24R",
        description: "A multi-step treatment that cleanses, exfoliates, and extracts to remove impurities.",
        about: "A multi-step treatment that cleanses, exfoliates, and extracts to remove impurities and dead skin cells while at the same time quenching the skin with vital nutrients.",
        process: [
            { title: "Vortex Cleansing", description: "Hydro-peel tip deeply cleanses and exfoliates the skin surface." },
            { title: "Painless Extraction", description: "Automated suction to clear out pores without irritation." },
            { title: "Antioxidant Infusion", description: "Saturation of the skin surface with antioxidants and peptides." },
            { title: "Hydration Seal", description: "Barrier-restoring cream to lock in the infusion." }
        ],
        benefits: [
            { title: "Deep Hydration", description: "Plump and dewy skin appearance.", icon: "humidity_high" },
            { title: "Even Tone", description: "Improved skin texture and radiance.", icon: "palette" },
            { title: "Pore Health", description: "Deeply cleared and tightened pores.", icon: "circle" }
        ],
        aftercare: [
            "Wait 6 hours before washing face.",
            "Avoid hot saunas or steam rooms.",
            "Use a broad-spectrum SPF daily.",
            "Discontinue active acids for 48 hours."
        ],
        results: [
            { label: "Hydra Glow Case #1", before: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&q=80", after: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&q=80" }
        ]
    },
    "hyperpigmentation": {
        id: "hyperpigmentation",
        title: "Luminous Tone Therapy",
        subtitle: "Correction Ritual",
        price: "295.00",
        duration: "60 Mins",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCquyVgQ9FPEUXGm2OH9yfoIIFhNnsZp_4nsedeHYMHZ3qNWUZcI_eNmLWElWovCzNGfwCVVLnW26ey7cVq-kalwXAynW1O8Kbgz0zrVN35ES73QwEsd-oSOp_062iPzRz5Gy313EuRdkvxFTDbZvNLqpKosph7mOnR-RF0qMbSFWzGid2izEJ01wG7-c4pMhCwBJcnUhptkId_f5q18UscxxTKSdyxxCmejZJN1hdajF2182MK-Creqz7sr28T0pE01iiuXMzhCalQ",
        description: "Target stubborn pigmentation and uneven skin tone with our brightening protocol.",
        about: "Target stubborn pigmentation and uneven skin tone with our brightening protocol. We use a combination of pigment-inhibiting botanicals and laser-assisted delivery for maximum efficacy.",
        process: [
            { title: "Pigment Map", description: "Digital imaging to identify depth and type of pigmentation." },
            { title: "Gentle Peel", description: "Low-pH chemical exfoliation to lift surface-level pigment." },
            { title: "Brightening Infusion", description: "Delivery of Vitamin C, Tranexamic acid, and Glutathione." },
            { title: "Protective Veil", description: "Barrier-protecting mineral SPF and cooling mask." }
        ],
        benefits: [
            { title: "Brightening", description: "Reduction in dark spots and melasma.", icon: "light_mode" },
            { title: "Uniformity", description: "More balanced and even skin complexion.", icon: "grid_view" },
            { title: "Protection", description: "Increased resilience against UV damage.", icon: "shield" }
        ],
        aftercare: [
            "EXTREME sun protection is mandatory.",
            "Reapply SPF every 2 hours.",
            "Use the prescribed melanin inhibitors.",
            "Avoid heat sources for 24 hours."
        ],
        results: [
            { label: "Luminous Tone Case #1", before: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500&q=80", after: "https://images.unsplash.com/photo-1614735241165-6756e1df61ab?w=500&q=80" }
        ]
    }
};
