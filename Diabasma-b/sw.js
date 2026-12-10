// Η παλιά διεύθυνση του Διαβάσματος δεν έχει πια σελίδα για να κρατήσει στη συσκευή.
// Όποια συσκευή είχε το παλιό sw.js παίρνει αυτό: σβήνει τα αντίγραφα, αποσύρεται και ξαναφορτώνει τη σελίδα,
// ώστε ο μαθητής να δει τη σελίδα που τον στέλνει στο diabasma.gr και όχι ένα παλιό αντίγραφο.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: "window" }))
    .then(clients => Promise.all(clients.map(c => c.navigate(c.url).catch(() => {})))));
});
