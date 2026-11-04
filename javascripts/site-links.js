document.addEventListener("DOMContentLoaded", function () {
  const homepage = document.documentElement.lang === "en" ? "/en/" : "/";
  const siteLinks = document.querySelectorAll('a[title="此去北疆"], a[title="North from Here"]');

  siteLinks.forEach(function (link) {
    link.setAttribute("href", homepage);
  });
});

// 记住访客选的语言：首页切换和顶栏语言菜单的链接都带 hreflang
document.addEventListener("click", function (event) {
  const link = event.target.closest && event.target.closest("a[hreflang]");
  if (!link) return;
  try {
    localStorage.setItem("site-lang", link.getAttribute("hreflang"));
  } catch (e) {}
});
