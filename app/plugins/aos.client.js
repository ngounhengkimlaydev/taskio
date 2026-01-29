import AOS from "aos";
import "aos/dist/aos.css";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook("app:mounted", () => {
    AOS.init({
      duration: 700,
      once: false, // ✅ allow repeat animation
      offset: 50,
    });
  });
});
