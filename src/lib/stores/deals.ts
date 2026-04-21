"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CONTRACTS,
  type Contract,
  type ContractStatus,
} from "@/lib/fixtures/deals";

type UserContract = Contract;

type DealsState = {
  contracts: UserContract[];
  statusOverrides: Record<string, ContractStatus>;
  addContract: (c: Omit<Contract, "id">) => string;
  updateContractStatus: (id: string, status: ContractStatus) => void;
};

export const useDealsStore = create<DealsState>()(
  persist(
    (set) => ({
      contracts: [],
      statusOverrides: {},
      addContract: (c) => {
        const id = `ct_user_${Date.now().toString(36)}${Math.random()
          .toString(36)
          .slice(2, 6)}`;
        set((s) => ({ contracts: [...s.contracts, { ...c, id }] }));
        return id;
      },
      updateContractStatus: (id, status) =>
        set((s) => {
          const inStore = s.contracts.find((x) => x.id === id);
          if (inStore) {
            return {
              contracts: s.contracts.map((x) =>
                x.id === id ? { ...x, status } : x,
              ),
            };
          }
          return { statusOverrides: { ...s.statusOverrides, [id]: status } };
        }),
    }),
    { name: "stardust-deals" },
  ),
);

export function useMergedContracts(): Contract[] {
  const userContracts = useDealsStore((s) => s.contracts);
  const overrides = useDealsStore((s) => s.statusOverrides);
  const base = CONTRACTS.map((c) =>
    overrides[c.id] ? { ...c, status: overrides[c.id] } : c,
  );
  // user-added first so new ones surface at top of "Active deals"
  return [...userContracts, ...base];
}

export function findMergedContract(
  id: string,
  userContracts: Contract[],
  overrides: Record<string, ContractStatus>,
): Contract | undefined {
  const user = userContracts.find((c) => c.id === id);
  if (user) return user;
  const fixture = CONTRACTS.find((c) => c.id === id);
  if (!fixture) return undefined;
  return overrides[id] ? { ...fixture, status: overrides[id] } : fixture;
}
