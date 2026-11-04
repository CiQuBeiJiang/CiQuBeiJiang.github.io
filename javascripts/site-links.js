document.addEventListener("DOMContentLoaded", function () {
  const homepage = document.documentElement.lang === "en" ? "/en/" : "/";
  const siteLinks = document.querySelectorAll('a[title="此去北疆"], a[title="North from Here"]');

  siteLinks.forEach(function (link) {
    link.setAttribute("href", homepage);
  });
});
