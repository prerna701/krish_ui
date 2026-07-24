export interface Treatment {
    id: string;
    title: string;
    about: string;
    bestFor: string[];
    benefits: string[];
    sessions: string;
    image: string;
    price: string;
    duration: string;
    subtitle?: string;
}

export const treatmentsData: Record<string, Treatment> = {
    "pigmentation": {
        id: "pigmentation",
        title: "Pigmentation & Melasma Treatment",
        about: "Our advanced pigmentation treatment targets stubborn melasma, sun spots, and dark patches using medical-grade technology to restore a brighter, more even complexion.",
        bestFor: ["Melasma", "Hyperpigmentation", "Sun spots", "Acne marks"],
        benefits: ["Reduces pigmentation", "Brightens skin tone", "Evens complexion", "Healthy natural glow"],
        sessions: "1–2 Sessions (depending on skin condition)",
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
        price: "250.00",
        duration: "60 Mins"
    },
    "korean-glass-skin": {
        id: "korean-glass-skin",
        title: "Korean Glass Skin Treatment",
        about: "Achieve radiant, hydrated, and luminous Korean glass skin with our advanced skin rejuvenation treatment.",
        bestFor: ["Dull skin", "Dry skin", "Dehydrated skin", "Uneven texture"],
        benefits: ["Instant glow", "Deep hydration", "Smooth skin", "Glass-like finish"],
        sessions: "1 Session (Recommended: 2 sessions for longer-lasting results)",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
        price: "285.00",
        duration: "90 Mins"
    },
    "permanent-whitening": {
        id: "permanent-whitening",
        title: "Permanent Whitening Treatment",
        about: "A premium skin brightening treatment designed to improve overall skin tone safely and effectively.",
        bestFor: ["Uneven skin tone", "Dull skin", "Mild pigmentation", "Tanning"],
        benefits: ["Brighter complexion", "Healthy glow", "Improved skin texture", "Even skin tone"],
        sessions: "1–2 Sessions",
        image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800&q=80",
        price: "299.00",
        duration: "60 Mins"
    },
    "tanning-removal": {
        id: "tanning-removal",
        title: "Tanning Removal Treatment",
        about: "Restore your natural complexion by removing stubborn sun tan with advanced dermatological care.",
        bestFor: ["Sun tan", "UV damage", "Dull skin"],
        benefits: ["Removes tan", "Brightens skin", "Refreshes complexion"],
        sessions: "1 Session (Severe tanning may require 2 sessions)",
        image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
        price: "150.00",
        duration: "45 Mins"
    },
    "acne-removal": {
        id: "acne-removal",
        title: "Acne Removal Treatment",
        about: "Advanced acne therapy that helps control active acne, reduce inflammation, and improve overall skin health.",
        bestFor: ["Active acne", "Pimples", "Oily skin", "Acne marks"],
        benefits: ["Reduces acne", "Controls oil", "Prevents future breakouts", "Clearer skin"],
        sessions: "1–2 Sessions",
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
        price: "200.00",
        duration: "60 Mins"
    },
    "open-pores": {
        id: "open-pores",
        title: "Open Pores Treatment",
        about: "Reduce enlarged pores and achieve smoother, firmer-looking skin with advanced pore refinement technology.",
        bestFor: ["Open pores", "Oily skin", "Rough texture"],
        benefits: ["Tightens pores", "Smooth skin", "Better texture", "Youthful appearance"],
        sessions: "1–2 Sessions",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
        price: "180.00",
        duration: "45 Mins"
    },
    "uneven-skin-tone": {
        id: "uneven-skin-tone",
        title: "Uneven Skin Tone Treatment",
        about: "A customized treatment to restore an even, brighter, and healthier complexion.",
        bestFor: ["Patchy skin", "Uneven complexion", "Mild pigmentation"],
        benefits: ["Uniform skin tone", "Brighter skin", "Healthy glow"],
        sessions: "1–2 Sessions",
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80",
        price: "220.00",
        duration: "60 Mins"
    },
    "blemishes-removal": {
        id: "blemishes-removal",
        title: "Blemishes Removal Treatment",
        about: "Reduce blemishes, dark spots, and post-acne marks with targeted skin correction therapy.",
        bestFor: ["Acne marks", "Dark spots", "Skin blemishes"],
        benefits: ["Clearer skin", "Reduced marks", "Smooth complexion"],
        sessions: "1–2 Sessions",
        image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&q=80",
        price: "210.00",
        duration: "60 Mins"
    },
    "body-pigmentation": {
        id: "body-pigmentation",
        title: "Body Pigmentation Removal",
        about: "Advanced treatment to reduce pigmentation on various body areas and restore an even skin tone.",
        bestFor: ["Dark neck", "Underarms", "Elbows", "Knees"],
        benefits: ["Lighter skin tone", "Reduced pigmentation", "Improved texture"],
        sessions: "1–2 Sessions",
        image: "https://images.unsplash.com/photo-1614735241165-6756e1df61ab?w=800&q=80",
        price: "350.00",
        duration: "90 Mins"
    },
    "body-whitening": {
        id: "body-whitening",
        title: "Body Whitening & Glow Treatment",
        about: "A luxury body treatment that brightens, hydrates, and revitalizes the skin for a radiant glow.",
        bestFor: ["Dull body skin", "Uneven tone", "Dry skin"],
        benefits: ["Instant body glow", "Softer skin", "Bright complexion"],
        sessions: "1 Session (2 sessions recommended for enhanced results)",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
        price: "400.00",
        duration: "120 Mins"
    },
    "intimate-whitening": {
        id: "intimate-whitening",
        title: "Intimate Area Whitening Treatment",
        about: "A safe and effective treatment for reducing pigmentation in intimate and sensitive body areas.",
        bestFor: ["Bikini area", "Inner thighs", "Underarms"],
        benefits: ["Reduced pigmentation", "Even skin tone", "Smooth skin"],
        sessions: "1–2 Sessions",
        image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80",
        price: "275.00",
        duration: "60 Mins"
    }
};
