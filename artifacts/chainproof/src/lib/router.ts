export function navigate(href: string): void {
  const doNavigate = () => {
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if ("startViewTransition" in document) {
    (document as any).startViewTransition(doNavigate);
  } else {
    doNavigate();
  }
}

export function handleLink(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string
): void {
  if (!href || href.startsWith("mailto:") || href.startsWith("http")) return;
  e.preventDefault();
  navigate(href);
}
