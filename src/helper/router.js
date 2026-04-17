export const getProjectSlugFromLocation = () => {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project");
  return slug && slug.trim() ? slug : null;
};

export const navigateToProject = (slug) => {
  if (typeof window === "undefined") return;
  const url = `/?project=${encodeURIComponent(slug)}`;
  window.history.pushState({}, "", url);
  window.dispatchEvent(new Event("popstate"));
};

export const navigateHome = (hash = "") => {
  if (typeof window === "undefined") return;
  const normalized =
    typeof hash === "string"
      ? hash.startsWith("/#")
        ? hash.slice(1)
        : hash
      : "";
  const url = normalized ? (normalized.startsWith("#") ? `/${normalized}` : "/") : "/";
  window.history.pushState({}, "", url);
  window.dispatchEvent(new Event("popstate"));
};
