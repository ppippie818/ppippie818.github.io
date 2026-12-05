/* ==========================================================================
   삐삐의 일상 — app
   posts.js 의 데이터로 목록·필터·글 상세를 그립니다. 빌드 과정 없음.
   ========================================================================== */

(function () {
  "use strict";

  // 등장 효과는 스크립트가 실제로 돌 때만 켭니다.
  document.documentElement.classList.add("js");

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  var LABELS = (window.SITE && SITE.categories) || {
    cooking: "요리",
    travel: "여행",
    pickle: "피클",
  };

  var POSTS = window.POSTS || [];

  /* ---------- helpers ---------- */

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(iso) {
    var parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    return parts[0] + "년 " + Number(parts[1]) + "월 " + Number(parts[2]) + "일";
  }

  function plainText(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }

  function readingTime(post) {
    var len = plainText(post.body).length;
    return Math.max(1, Math.round(len / 480)) + "분";
  }

  function sorted() {
    return POSTS.slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });
  }

  function postUrl(post) {
    return "post.html?slug=" + encodeURIComponent(post.slug);
  }

  function categoryLabel(post) {
    return LABELS[post.category] || post.category;
  }

  function cardHTML(post, index) {
    var delay = Math.min(index || 0, 5) * 60;
    return (
      '<article class="post-card reveal" style="transition-delay:' +
      delay +
      'ms">' +
      '<a class="card-media" href="' +
      postUrl(post) +
      '" tabindex="-1" aria-hidden="true">' +
      '<img src="' +
      esc(post.cover) +
      '" alt="' +
      esc(post.coverAlt || "") +
      '" loading="lazy" decoding="async">' +
      "</a>" +
      '<div class="card-body">' +
      '<span class="card-cat" data-category="' +
      esc(post.category) +
      '">' +
      esc(categoryLabel(post)) +
      "</span>" +
      '<h3 class="card-title"><a href="' +
      postUrl(post) +
      '">' +
      esc(post.title) +
      "</a></h3>" +
      '<p class="card-excerpt">' +
      esc(post.excerpt) +
      "</p>" +
      '<div class="card-meta"><span>' +
      esc(formatDate(post.date)) +
      '</span><span class="dot"></span><span>' +
      readingTime(post) +
      " 읽기</span></div>" +
      "</div>" +
      "</article>"
    );
  }

  /* ---------- reveal on scroll ---------- */

  var observer = null;

  function observeReveals(root) {
    var items = $$(".reveal:not(.is-in)", root || document);
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
    }
    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- navigation state ---------- */

  function setNavActive(key) {
    $$(".nav-link").forEach(function (link) {
      if (link.dataset.nav === key) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /* ---------- home ---------- */

  function initHome() {
    var grid = $("#post-grid");
    if (!grid) return;

    var chips = $$(".chip[data-filter]");
    var countEl = $("#post-count");
    var list = sorted();

    chips.forEach(function (chip) {
      var key = chip.dataset.filter;
      var n =
        key === "all"
          ? list.length
          : list.filter(function (p) {
              return p.category === key;
            }).length;
      var count = chip.querySelector(".chip-count");
      if (count) count.textContent = n;
      if (n === 0) chip.disabled = true;
    });

    function render(filter, scroll) {
      var items =
        filter === "all"
          ? list
          : list.filter(function (p) {
              return p.category === filter;
            });

      grid.innerHTML = items.length
        ? items.map(cardHTML).join("")
        : '<p class="empty-state">아직 이 카테고리에 글이 없습니다. 곧 채워 볼게요.</p>';

      if (countEl) {
        countEl.textContent = items.length + "편의 글";
      }

      chips.forEach(function (chip) {
        var on = chip.dataset.filter === filter;
        chip.classList.toggle("is-active", on);
        chip.setAttribute("aria-pressed", on ? "true" : "false");
      });

      observeReveals(grid);

      if (scroll) {
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function filterFromHash() {
      var key = (location.hash || "").replace("#", "");
      return key && (key === "all" || LABELS[key]) ? key : "all";
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filter = chip.dataset.filter;
        render(filter, false);
        if (filter === "all") {
          history.replaceState(null, "", location.pathname + location.search);
        } else {
          history.replaceState(null, "", "#" + filter);
        }
        setNavActive(filter === "all" ? "home" : filter);
      });
    });

    window.addEventListener("hashchange", function () {
      render(filterFromHash(), false);
    });

    var initial = filterFromHash();
    render(initial, false);
    setNavActive(initial === "all" ? "home" : initial);

    // hero 의 소개 문구에 글 수 반영
    var statEl = $("#stat-count");
    if (statEl) statEl.textContent = list.length;
  }

  /* ---------- post ---------- */

  function initPost() {
    var root = $("#post-root");
    if (!root) return;

    var slug = new URLSearchParams(location.search).get("slug");
    var list = sorted();
    var index = -1;

    list.forEach(function (p, i) {
      if (p.slug === slug) index = i;
    });

    if (index === -1) {
      root.hidden = true;
      var missing = $("#post-missing");
      if (missing) missing.hidden = false;
      document.title = "글을 찾을 수 없습니다 — " + SITE.name;
      return;
    }

    var post = list[index];

    var catEl = $("#post-cat");
    catEl.textContent = categoryLabel(post);
    catEl.dataset.category = post.category;

    $("#post-title").textContent = post.title;

    var subEl = $("#post-subtitle");
    if (post.subtitle) {
      subEl.textContent = post.subtitle;
    } else {
      subEl.remove();
    }

    $("#post-date").textContent = formatDate(post.date);
    $("#post-read").textContent = readingTime(post) + " 읽기";
    $("#post-cat-link").textContent = categoryLabel(post);
    $("#post-cat-link").href = "index.html#" + post.category;

    var cover = $("#post-cover");
    cover.src = post.cover;
    cover.alt = post.coverAlt || post.title;

    var caption = $("#post-cover-caption");
    if (post.coverCaption) {
      caption.textContent = post.coverCaption;
    } else {
      caption.remove();
    }

    $("#post-body").innerHTML = post.body;

    document.title = post.title + " — " + SITE.name;

    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", post.excerpt || SITE.description);

    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", post.title);
    var ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", post.excerpt || SITE.description);
    var ogImg = $('meta[property="og:image"]');
    if (ogImg) ogImg.setAttribute("content", SITE.url + "/" + post.cover);

    var canonical = $('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        "href",
        SITE.url + "/post.html?slug=" + encodeURIComponent(post.slug)
      );
    }

    // 이전 글 / 다음 글
    var newer = list[index - 1];
    var older = list[index + 1];
    var prevLink = $("#post-prev");
    var nextLink = $("#post-next");

    if (older) {
      prevLink.href = postUrl(older);
      prevLink.classList.remove("is-empty");
      $("#post-prev-title").textContent = older.title;
      $("#post-prev-cat").textContent = "이전 글 · " + categoryLabel(older);
    } else {
      prevLink.classList.add("is-empty");
      prevLink.removeAttribute("href");
    }

    if (newer) {
      nextLink.href = postUrl(newer);
      nextLink.classList.remove("is-empty");
      $("#post-next-title").textContent = newer.title;
      $("#post-next-cat").textContent = "다음 글 · " + categoryLabel(newer);
    } else {
      nextLink.classList.add("is-empty");
      nextLink.removeAttribute("href");
    }

    // 같은 카테고리 다른 글
    var related = list.filter(function (p) {
      return p.category === post.category && p.slug !== post.slug;
    });
    if (related.length < 2) {
      list.forEach(function (p) {
        if (p.slug !== post.slug && related.indexOf(p) === -1) related.push(p);
      });
    }
    related = related.slice(0, 2);

    var relatedWrap = $("#related");
    var relatedGrid = $("#related-grid");
    if (related.length) {
      relatedGrid.innerHTML = related.map(cardHTML).join("");
      relatedWrap.hidden = false;
      observeReveals(relatedGrid);
    }

    setNavActive(post.category);
    observeReveals(document);
  }

  /* ---------- copy buttons ---------- */

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  function initCopy() {
    // 글 본문은 나중에 그려지므로 문서 전체에서 클릭을 받습니다.
    document.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-copy-target]");
      if (!btn) return;
      var target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;

      var original = btn.textContent;
      copyText(target.textContent.trim())
        .then(function () {
          btn.textContent = "복사됨";
          btn.classList.add("is-copied");
        })
        .catch(function () {
          btn.textContent = "직접 선택해 주세요";
        })
        .finally(function () {
          setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove("is-copied");
          }, 2000);
        });
    });

    var share = $("#share-copy");
    if (share) {
      var label = share.querySelector("span") || share;
      var text = label.textContent;
      share.addEventListener("click", function () {
        copyText(location.href).then(function () {
          label.textContent = "링크를 복사했어요";
          setTimeout(function () {
            label.textContent = text;
          }, 2000);
        });
      });
    }
  }

  /* ---------- boot ---------- */

  function boot() {
    var page = document.body.dataset.page || "home";
    var yearEls = $$("[data-year]");
    yearEls.forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    initCopy();

    if (page === "home") initHome();
    else if (page === "post") initPost();
    else if (page === "about") setNavActive("about");

    observeReveals(document);

    // 스크롤과 무관하게, 잠시 뒤에는 모든 내용이 보이도록 안전장치를 둡니다.
    setTimeout(function () {
      $$(".reveal:not(.is-in)").forEach(function (el) {
        el.classList.add("is-in");
      });
    }, 2500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
