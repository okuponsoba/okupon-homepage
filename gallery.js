const gallery = document.querySelector("#gallery");
const images = Array.isArray(window.galleryImages) ? window.galleryImages : [];

if (images.length === 0) {
  gallery.classList.remove("gallery-grid");
  gallery.innerHTML = `
    <div class="empty-gallery">
      <h2>まだ画像はありません</h2>
    </div>
  `;
} else {
  gallery.innerHTML = images.map((image) => `
    <article class="gallery-card">
      <img src="${image.file}" alt="${image.title}">
      <div>
        <p class="app-label">${image.date}</p>
        <h2>${image.title}</h2>
      </div>
      <div class="gallery-actions">
        <a class="button primary" href="${image.file}" download>ダウンロード</a>
        <a class="button" href="${image.file}">画像を開く</a>
      </div>
    </article>
  `).join("");
}
