/* VERPAGE SHOWCASE — penyimpanan browser menggunakan localStorage */
(() => {
  const STORAGE_KEY = "verpage_showcase_items_v1";
  const form = document.getElementById("vp-saver");
  const gallery = document.getElementById("vp-gallery");
  if (!form || !gallery) return;

  const $ = (id) => document.getElementById(id);
  const safeRead = () => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  };
  let items = safeRead();

  const persist = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return true;
    } catch {
      alert("Penyimpanan browser penuh atau dinonaktifkan. Coba gunakan gambar berukuran lebih kecil.");
      return false;
    }
  };

  function render() {
    gallery.innerHTML = "";
    $("vp-total").textContent = items.length;
    $("vp-empty").hidden = items.length > 0;

    items.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "vp-card";

      const media = document.createElement("div");
      media.className = "vp-card-media";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title;
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => {
        img.remove();
        media.style.background = "linear-gradient(135deg,#ffe27a,#cbbcff)";
        const fallback = document.createElement("div");
        fallback.textContent = "IMAGE NOT AVAILABLE ✦";
        fallback.style.cssText = "height:100%;display:grid;place-items:center;font-size:10px;font-weight:900;color:#29242d";
        media.appendChild(fallback);
      };
      const number = document.createElement("span");
      number.className = "vp-card-number";
      number.textContent = `#${String(index + 1).padStart(2, "0")}`;
      media.append(img, number);

      const body = document.createElement("div");
      body.className = "vp-card-body";
      const category = document.createElement("div");
      category.className = "vp-card-category";
      category.textContent = item.category;
      const title = document.createElement("h4");
      title.className = "vp-card-title";
      title.textContent = item.title;

      const actions = document.createElement("div");
      actions.className = "vp-card-actions";
      const open = document.createElement("a");
      open.className = "vp-card-open";
      open.href = item.link;
      open.target = "_blank";
      open.rel = "noopener noreferrer";
      open.textContent = "VIEW PROJECT ↗";
      const del = document.createElement("button");
      del.className = "vp-card-delete";
      del.type = "button";
      del.textContent = "✕";
      del.setAttribute("aria-label", `Hapus ${item.title}`);
      del.addEventListener("click", () => {
        if (!confirm(`Hapus "${item.title}" dari showcase?`)) return;
        items.splice(index, 1);
        if (persist()) render();
      });
      actions.append(open, del);
      body.append(category, title, actions);
      card.append(media, body);
      gallery.appendChild(card);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = $("vp-title").value.trim();
    const link = $("vp-link").value.trim();
    const image = $("vp-image").value.trim();
    const category = $("vp-category").value;

    try {
      const linkURL = new URL(link);
      const imageURL = new URL(image);
      if (!["http:", "https:"].includes(linkURL.protocol) || !["http:", "https:"].includes(imageURL.protocol)) {
        throw new Error("URL harus menggunakan http atau https.");
      }
    } catch {
      alert("Masukkan link project dan link gambar yang valid (diawali https://).");
      return;
    }

    items.push({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, title, link, image, category });
    if (persist()) {
      form.reset();
      render();
    } else {
      items.pop();
    }
  });

  render();
})();
