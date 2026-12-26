/* Site menu (three-line icon, top right). Edit the list below to add or remove menu items. */
(function () {
  var MENU = [
    { label: "Current Projects", items: [
      { label: "Cousins Island Waterfront Property", href: "/projects/cousins-island/" }
    ]},
    { label: "About", href: "/about/" }
  ];

  var here = location.pathname.replace(/index\.html$/, "");
  function link(item) {
    var a = document.createElement("a");
    a.href = item.href; a.textContent = item.label;
    if (item.href === here) a.setAttribute("aria-current", "page");
    return a;
  }

  var btn = document.createElement("button");
  btn.className = "menu-btn"; btn.type = "button";
  btn.setAttribute("aria-label", "Open menu"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "site-menu");
  btn.innerHTML = "<span></span><span></span><span></span>";

  var backdrop = document.createElement("div");
  backdrop.className = "menu-backdrop";

  var nav = document.createElement("nav");
  nav.id = "site-menu"; nav.className = "menu-panel"; nav.setAttribute("aria-label", "Site menu");
  var close = document.createElement("button");
  close.className = "menu-close"; close.type = "button"; close.setAttribute("aria-label", "Close menu");
  nav.appendChild(close);
  var list = document.createElement("ul");
  MENU.forEach(function (entry) {
    var li = document.createElement("li");
    if (entry.items) {
      var d = document.createElement("details");
      var s = document.createElement("summary"); s.textContent = entry.label;
      var sub = document.createElement("ul");
      entry.items.forEach(function (it) {
        var sli = document.createElement("li"); sli.appendChild(link(it)); sub.appendChild(sli);
        if (it.href === here) d.open = true;
      });
      d.appendChild(s); d.appendChild(sub); li.appendChild(d);
    } else {
      li.appendChild(link(entry));
    }
    list.appendChild(li);
  });
  nav.appendChild(list);

  function setOpen(open) {
    document.documentElement.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    if (open) close.focus(); else btn.focus();
  }
  btn.addEventListener("click", function () { setOpen(true); });
  close.addEventListener("click", function () { setOpen(false); });
  backdrop.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.documentElement.classList.contains("menu-open")) setOpen(false);
  });

  document.body.appendChild(btn);
  document.body.appendChild(backdrop);
  document.body.appendChild(nav);
})();
