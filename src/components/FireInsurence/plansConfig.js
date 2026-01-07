export const PLANS = {
    Standard: {
        label: "Standard",
        base: 2725,
        additional: 0,
        benefits: [
            "Fire and lightning",
            "Earthquake",
            "Natural disasters",
        ],
    },

    Essential: {
        label: "Essential",
        base: 2725,
        additional: 148,
        recommended: true,
        benefits: [
            "Fire and lightning",
            "Earthquake",
            "Natural disasters",
            "Theft & Burglary",
            "Money in Safe",
        ],
    },

    Premium: {
        label: "Premium",
        base: 2725,
        additional: 1038,
        benefits: [
            "Fire and lightning",
            "Earthquake",
            "Natural disasters",
            "Theft & Burglary",
            "Money in Safe",
            "Cash in transit",
            "Glass breakage",
            "Neon sign / Glow sign",
            "Public liability",
        ],
    },
};

export const GST_RATE = 0.18;
