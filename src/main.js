/**
 * Application entry point.
 * Sets up Vue app with Pinia, Router, FormKit, Axios, and FontAwesome.
 */

import { createApp } from "vue";
import { createPinia } from "pinia";
import { plugin, defaultConfig } from "@formkit/vue";

import App from "./App.vue";
import router from "./router";

import "./assets/main.css"; // Global styles
import axios from "axios";

// FontAwesome setup
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-regular-svg-icons";
import {
  faAngleLeft,
  faAnglesLeft,
  faAngleRight,
  faAnglesRight,
  faCircleXmark,
  faAngleUp,
  faAngleDown,
  faPlus,
  faUpload,
} from "@fortawesome/free-solid-svg-icons";

// Register icons
library.add(
  faAngleLeft,
  faAnglesLeft,
  faAngleRight,
  faAnglesRight,
  faCircleXmark,
  faEye,
  faEyeSlash,
  faAngleUp,
  faAngleDown,
  faPlus,
  faUpload
);

const app = createApp(App);

// Global component registration
app.component("FontAwesomeIcon", FontAwesomeIcon);

// Plugin setup
app.use(createPinia());
app.use(router);
app.use(plugin, defaultConfig);

// Axios defaults
axios.defaults.baseURL = "https://aviationexamkenya.com/api";
axios.defaults.headers.post["Content-Type"] = "application/json";

// Mount app
app.mount("#app");
