export const SEARCH_OPEN_EVENT = "openstudent:search";

export function openSearch() {
  window.dispatchEvent(new CustomEvent(SEARCH_OPEN_EVENT));
}
