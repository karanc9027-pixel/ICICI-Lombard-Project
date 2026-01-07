import { createSelector } from "@reduxjs/toolkit";
import { PLANS, GST_RATE } from "./plansConfig";

export const selectFire = state => state.fireInsurance;

export const selectSelectedPlan = createSelector(
    selectFire,
    fire => PLANS[ fire.selectedPlan ]
);

export const selectPremiumBreakup = createSelector(
    selectSelectedPlan,
    plan => {
        const base = plan.base;
        const additional = plan.additional;
        const subtotal = base + additional;
        const gst = Math.round( subtotal * GST_RATE );
        const total = subtotal + gst;

        return {
            base,
            additional,
            subtotal,
            gst,
            total,
            benefits: plan.benefits,
        };
    }
);
