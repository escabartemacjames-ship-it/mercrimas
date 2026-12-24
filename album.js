// All the personal content lives in memories.js.
(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const { photos, year, letter, music } = scrapbook;
  // The optional one-file copy bundles photos and music into the page.
  const source = path => window.albumFiles?.[path] || path;
  const viewer = byId("viewer");
  const note = byId("letter");
  const total = photos.length;
  const countLabel = n => String(n).padStart(2, "0");
  const wrap = n => (n % total + total) % total;
  let current = 0;

  // Letter
  document.title = "Our " + year + " • Us on film";
  byId("postmark").textContent = year;
  for (const field of ["year", "subtitle", "greeting", "closing", "signature"]) {
    byId(field).textContent = scrapbook[field] || "";
  }
  for (const text of letter.trim().split(/\n\s*\n/)) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    byId("message").append(paragraph);
  }
  // Keep the whole gallery hidden until the opening letter is dismissed.
  const albumPage = byId("album-page");
  function openLetter() {
    if (!note.open) note.showModal();
    note.scrollTop = 0;
  }
  byId("read").onclick = openLetter;
  byId("see-photos").onclick = () => note.close();
  note.addEventListener("close", () => {
    if (!albumPage.hidden) return;
    note.classList.remove("opening");
    note.querySelector(".dismiss").hidden = false;
    byId("see-label").textContent = "Back to photos";
    byId("album-header").hidden = false;
    albumPage.hidden = false;
    byId("title").focus({ preventScroll: true });
  });

  // If an image is missing, keep the caption visible and show what to fix.
  function showImage(image, photo) {
    const frame = image.parentNode;
    frame.querySelector(".missing")?.remove();
    image.hidden = false;
    image.onerror = () => {
      image.hidden = true;
      const missing = document.createElement("span");
      missing.className = "missing";
      missing.textContent = "Photo unavailable";
      missing.title = photo.file;
      frame.append(missing);
    };
    image.alt = photo.alt || photo.caption || "A memory together";
    image.src = source(photo.file);
  }

  // Create each print once. The data-slot attribute drives the CSS movement.
  document.querySelector(".album").dataset.count = total;
  document.querySelector(".pager").hidden = total < 2;
  document.querySelectorAll("#viewer [data-move]").forEach(button => button.hidden = total < 2);
  const cards = photos.map((photo, index) => {
    const card = byId("print-template").content.firstElementChild.cloneNode(true);
    const image = card.querySelector("img");
    const caption = photo.caption || "";
    image.style.objectPosition = photo.focus || "center";
    image.loading = index <= 1 || index === total - 1 ? "eager" : "lazy";
    showImage(image, photo);
    card.querySelector(".caption span").textContent = caption;
    card.querySelector(".caption").classList.toggle("long", caption.length > 25);
    card.querySelector(".caption").classList.toggle("extended", caption.length > 60);
    card.setAttribute("aria-label", "Open photo " + (index + 1) + " of " + total + ". " + caption);
    card.onclick = () => {
      setCurrent(index);
      viewer.showModal();
      showFullPhoto();
    };
    byId("prints").append(card);
    return card;
  });

  const dots = byId("dots");
  if (total > 9) dots.classList.add("number");
  else photos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "Go to photo " + (index + 1));
    button.onclick = () => setCurrent(index);
    dots.append(button);
  });

  function showFullPhoto() {
    const photo = photos[current];
    byId("full-image").classList.toggle("framed", Boolean(photo.trimBars));
    showImage(byId("full-image"), photo);
    byId("full-caption").textContent = photo.caption || "";
    byId("full-count").textContent = total > 1 ? (current + 1) + " / " + total : "";
    viewer.scrollTop = 0;
  }

  function setCurrent(index) {
    if (!total) return;
    current = wrap(index);
    cards.forEach((card, i) => {
      let distance = wrap(i - current);
      if (distance > total / 2) distance -= total;
      const slot = Math.max(-2, Math.min(2, distance));
      // Skip the transition when recycling prints across the back of the stack.
      if (!card.hasAttribute("data-slot") || Math.abs(Number(card.dataset.slot) - slot) > 1) {
        card.classList.add("no-motion");
        card.dataset.slot = slot;
        void card.offsetWidth;
        card.classList.remove("no-motion");
      } else card.dataset.slot = slot;
      card.inert = Math.abs(slot) > 1;
      if (Math.abs(slot) <= 1) card.querySelector("img").loading = "eager";
      if (total <= 9) dots.children[i].setAttribute("aria-current", String(current === i));
    });
    if (total > 9) dots.textContent = countLabel(current + 1) + " / " + total;
    byId("announce").textContent = "Photo " + (current + 1) + " of " + total + ". " + (photos[current].caption || "");
    if (viewer.open) showFullPhoto();
  }

  if (total) setCurrent(0);
  else {
    byId("stage").hidden = true;
    document.querySelector(".album").textContent = "Add a picture to the photos list in memories.js.";
  }

  // Buttons, arrow keys and touch gestures
  document.querySelectorAll("[data-move]").forEach(button => {
    button.onclick = () => setCurrent(current + Number(button.dataset.move));
  });
  document.addEventListener("keydown", event => {
    if (note.open || event.altKey || event.ctrlKey || event.metaKey || total < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const focusedCard = cards.includes(document.activeElement);
      setCurrent(current + (event.key === "ArrowLeft" ? -1 : 1));
      if (focusedCard) cards[current].focus({ preventScroll: true });
    }
  });

  for (const element of [byId("stage"), viewer.querySelector(".full-print")]) {
    let start = null;
    element.addEventListener("touchstart", event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    element.addEventListener("touchcancel", () => start = null);
    element.addEventListener("touchend", event => {
      if (!start || total < 2) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        if (event.cancelable) event.preventDefault();
        setCurrent(current + (dx < 0 ? 1 : -1));
      }
    }, { passive: false });
  }

  // Native dialogs also support Escape and keyboard focus management.
  for (const dialog of [viewer, note]) {
    dialog.querySelector(".dismiss").onclick = () => dialog.close();
    dialog.addEventListener("click", event => {
      if (dialog === note && albumPage.hidden) return;
      if (event.target === dialog) dialog.close();
    });
  }
  viewer.addEventListener("close", () => cards[current]?.focus({ preventScroll: true }));

  // Start every visit with Sam’s letter. No timer advances the page.
  openLetter();

  // The audio starts only when the listener presses Play.
  if (music) {
    const track = byId("track");
    const toggle = byId("music");
    track.src = source(music);
    track.volume = .62;
    toggle.hidden = false;
    function reflectPlayback() {
      const label = track.paused ? "Play music" : "Pause music";
      byId("track-label").textContent = label;
      toggle.title = label;
      toggle.setAttribute("aria-pressed", String(!track.paused));
    }
    reflectPlayback();
    track.addEventListener("play", reflectPlayback);
    track.addEventListener("pause", reflectPlayback);
    toggle.onclick = async () => {
      if (!track.paused) {
        track.pause();
        return;
      }
      try {
        await track.play();
      } catch (error) {
        if (error.name === "AbortError") return;
        const status = byId("notification");
        status.textContent = "The music couldn’t play. You can still enjoy the photos.";
        status.hidden = false;
        setTimeout(() => status.hidden = true, 4000);
        reflectPlayback();
      }
    };
  }
})();
