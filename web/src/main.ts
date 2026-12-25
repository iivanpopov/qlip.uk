import { mount } from "svelte"

import App from "./app.svelte"
import { LOCALSTORAGE_CLIENT_ID } from "./constants"

import "virtual:uno.css"
import "./assets/styles/global.css"

if (!localStorage.getItem(LOCALSTORAGE_CLIENT_ID)) {
  localStorage.setItem(LOCALSTORAGE_CLIENT_ID, crypto.randomUUID())
}

const target = document.querySelector("#app")
if (!target) throw new Error("App mount target #app not found")

export default mount(App, { target })
