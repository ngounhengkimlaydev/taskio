import Cookies from "js-cookie";
import { useUserTypeStore } from "./user_type";
import { useInitStore } from "./init";
import { data } from "@/data/menu.json";
import { userDeviceApi } from "~/constants/api";
const reactiveData = reactive(data);
// const userTypeStore = useUserTypeStore()
export const useUserStore = defineStore({
  id: "user",
  state: () => {
    return {
      user: {},
      token: null,
      logged: false,
      total_pending_transaction: {
        deposit: 0,
        withdraw: 0,
      },
      notification_list: [],
      notification_request: [],
      device_id: null,
    };
  },
  getters: {
    auth: (state) => state.user,
    authLevel: (state) => {
      const user = useUserTypeStore().getListAll.find(
        (obj) => obj.id == state.user.user_type_id
      );
      if (isEmpty(user)) {
        return 0;
      } else {
        return user.level;
      }
    },
    isSuperUser: (state) => state.user.user_type_id == useUserTypeStore().IDG,
    isCompanyUser: (state) =>
      state.user.user_type_id == useUserTypeStore().COMPANY,
    isBranchUser: (state) =>
      state.user.user_type_id == useUserTypeStore().BRANCH,
    getNotificationList: (state) => {
      return state.notification_list;
    },
    getNotificationRequest: (state) => {
      return state.notification_request;
    },
  },
  actions: {
    async login(request) {
      const data = await ifetch("/login", request);
      // console.log(data)
      var now = new Date();
      var time = now.getTime();
      var expireTime = time + 1000 * 36000;
      Cookies.set(useRuntimeConfig().public.cookie_key, data.token, {
        expires: expireTime,
      });
      const initStore = useInitStore();
      initStore.setData(data);
      useRouter().push({ path: "/" });
    },
    async requestToken() {
      try {
        const permission = await Notification.requestPermission();
        /** If allow notification */
        if (permission === "granted") {
        }
      } catch (e) {
        console.error(e);
      }
    },
    async updateToken($token) {
      const input = {
        fcm_token: $token,
        device_id: this.device_id,
        loading: false,
      };

      await ifetch(userDeviceApi.updateToken, input);
    },
    setData(data) {
      this.token = Cookies.get(useRuntimeConfig().public.cookie_key);
      this.user = data.user;
      this.logged = true;
    },
    async logout() {
      this.device_id = Cookies.get("browser-id");
      await ifetch("/logout", {
        device_id: this.device_id,
      });
      this.clearToken();
    },
    clearToken() {
      this.user = {};
      this.token = null;
      this.logged = false;
      Cookies.remove(useRuntimeConfig().public.cookie_key);
      navigateTo("/auth/login");
    },
    setNotificationList(item) {
      this.notification_list = item;
    },
    setNotificationRequest(item) {
      this.notification_request = item;
    },
    setTotalPendingTransaction(item) {
      // Object.assign(this.total_pending_transaction, item);
      // reactiveData.find((obj) => {
      //   if (obj.key == "deposit") {
      //     obj.badgeValue = item.deposit;
      //   } else if (obj.key == "withdraw") {
      //     obj.badgeValue = item.withdraw;
      //   }
      // });
    },
  },
});
