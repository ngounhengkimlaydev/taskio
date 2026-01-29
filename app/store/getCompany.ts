import { select } from "#build/ui";
import { defineStore } from "pinia";
export interface Company {
    id: number;
    company_name: {
        latin_name: string;
        local_name: string;
    };
    logo?: string; // optional
}

export const useCompanyStore = defineStore("getCompany", {
    state: () => ({
        lists: [] as Company[],
        selectedCompany: null as Company | null,
        selectedCompanyId: 2 as number
    }),
    getters: {
        selectCompanyData: (state) => state.lists.find(c => c.id === state.selectedCompanyId) ?? null,
    },
    actions: {
        setData(data: Company[]) {
            this.lists = data;
            this.selectedCompany = data[0] ?? null
        },

        selectCompany(id: number) {
            this.selectedCompanyId = id
        },
    }
})