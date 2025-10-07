function showToast(message, type = "info", link = null) {
  const toast = document.createElement("div");
  toast.className = `code-toast ${type}`;
  toast.innerHTML = link
    ? `${message}<br><a href="${link}" target="_blank">View Original</a>`
    : message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}
