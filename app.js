// Hello Readnit — a tiny notes app. Replace this file with your own app.
const VERSION = "1.0.0"; // bump it with every release (and write what changed in Readnit → My apps → Post an update)

const $ = s => document.querySelector(s);
const KEY = "helloreadnit-notes";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const save = notes => { try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch {} };
let notes = load();

function render() {
  $("#notes").replaceChildren(...notes.map((n, i) => {
    const li = document.createElement("li");
    const span = document.createElement("span"); span.textContent = n; // textContent, never innerHTML, for user text
    const del = document.createElement("button"); del.type = "button"; del.textContent = "×"; del.setAttribute("aria-label", "Delete note");
    del.onclick = () => { notes.splice(i, 1); save(notes); render(); };
    li.append(span, del); return li;
  }));
  $("#empty").hidden = notes.length > 0;
}

$("#add").addEventListener("submit", e => {
  e.preventDefault();
  const t = $("#text").value.trim(); if (!t) return;
  notes.unshift(t); save(notes); $("#text").value = ""; render();
});

$("#ver").textContent = VERSION;
render();

// Offline + updates: the service worker keeps a copy for offline use and fetches the newest files first.
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
