import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getAllMemberships, getSubscriptionsByUser } from "../../api";

const MembershipContext = createContext({ loading: false, subscription: null, membership: null, refreshMembership: async () => {} });

export function MembershipProvider({ children }) {
  const [state, setState] = useState({ loading: !!localStorage.getItem("token"), subscription: null, membership: null });
  const refreshMembership = useCallback(async () => {
    const userId = localStorage.getItem("userId");
    if (!userId || localStorage.getItem("role") !== "USER") return setState({ loading: false, subscription: null, membership: null });
    setState((current) => ({ ...current, loading: true }));
    try {
      const [plansResult, subscriptionsResult] = await Promise.all([getAllMemberships(), getSubscriptionsByUser(userId)]);
      const now = new Date();
      const subscription = (subscriptionsResult.data || []).find((item) => item.active === true && new Date(item.endDate + "T23:59:59") >= now) || null;
      const membership = subscription ? (plansResult.data || []).find((plan) => plan.id === subscription.membershipId) || null : null;
      setState({ loading: false, subscription, membership });
    } catch { setState({ loading: false, subscription: null, membership: null }); }
  }, []);
  useEffect(() => {
    refreshMembership();
    window.addEventListener("fitlife-membership-changed", refreshMembership);
    window.addEventListener("focus", refreshMembership);
    return () => {
      window.removeEventListener("fitlife-membership-changed", refreshMembership);
      window.removeEventListener("focus", refreshMembership);
    };
  }, [refreshMembership]);
  return <MembershipContext.Provider value={{ ...state, refreshMembership }}>{children}</MembershipContext.Provider>;
}
export const useMembership = () => useContext(MembershipContext);
