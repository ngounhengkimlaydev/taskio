import { useUserStore } from "./user";
import { useUserTypeStore } from "./user_type";
import { useCompanyStore } from "./company";
import { useBranchStore } from "./branch";
import { useRoleModuleStore } from "./role_module";
import { useMenuStore } from "./menu";
import { useCurrencyStore } from "./currency";
export const useInitStore = defineStore("init", () => {
  const userStore = useUserStore();
  const userTypeStore = useUserTypeStore();
  const companyStore = useCompanyStore();
  const branchStore = useBranchStore();
  const roleModuleStore = useRoleModuleStore();
  const menuStore = useMenuStore();
  const currencyStore = useCurrencyStore();

  async function fetchData() {
    console.log('store init fetch data')
    const data = await ifetch("/fetch_data");
    setData(data);
  }
  function setData(data) {
    userStore.setData(data);
    userTypeStore.setData(data["user_type"]);
    userTypeStore.setListAll(data["user_type_all"]);
    companyStore.setData(data["company"]);
    branchStore.setData(data["branch"]);
    roleModuleStore.setData(data["role_module"]);
    currencyStore.setData(data["currency"]);
    menuStore.setRoleModuleMenu();
  }

  return {
    fetchData,
    setData,
  };
});
