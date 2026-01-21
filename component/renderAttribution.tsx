export function ShowAttribution(attributionComment: string, attrLink: string) {
  const el = document.getElementById("hover-attribution");
  if (el) {
    el.textContent = attributionComment + attrLink;
    el.classList.remove("hidden");
    el.classList.add("visible");
  }
}
export function HideAttribution() {
  const el = document.getElementById("hover-attribution");
  if (el) {
    el.classList.remove("visible");
    el.classList.add("hidden");
  }
}
