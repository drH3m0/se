/* جدار الشرف — منطق الصفحة */
(function () {
  "use strict";

  /* ---- شاشة البداية ---- */
  var intro = document.getElementById("intro");
  var dust = intro.querySelector(".dust");
  for (var i = 0; i < 26; i++) {
    var s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.animationDuration = 6 + Math.random() * 9 + "s";
    s.style.animationDelay = -Math.random() * 10 + "s";
    s.style.opacity = 0.25 + Math.random() * 0.5;
    dust.appendChild(s);
  }
  function enterWall() { intro.classList.add("hidden"); }
  document.getElementById("enterBtn").addEventListener("click", enterWall);
  setTimeout(enterWall, 9000); // يدخل تلقائياً بعد 9 ثواني
  if (location.hash === "#wall") enterWall(); // تخطي المقدمة (للعرض المباشر)

  /* ============================================================
     صور رمزية وهمية — ترسم محلياً بـ SVG، بدون أي صور حقيقية
     أو روابط خارجية. الشكل ثابت لكل اسم (نفس الاسم = نفس الصورة).
     ============================================================ */
  var uid = 0;
  var BG_PAIRS = [
    ["#1e2a4a", "#33477a"], ["#2c2044", "#4a3468"], ["#12312a", "#1f5347"],
    ["#3b2621", "#5e3c2d"], ["#1a2d3e", "#2c5069"], ["#33291b", "#4f4229"],
    ["#262038", "#3d3358"], ["#2b1f2e", "#4a3350"]
  ];
  var SKINS = ["#f3cfae", "#eabd97", "#ddaa7d", "#cf9767", "#b47d50", "#9a643d", "#7e4f2e"];
  var HAIRS = ["#1b1410", "#2b1d14", "#3a2a1b", "#4a3624", "#120e0c", "#57432e"];
  var HIJABS = [
    ["#2f4a6b", "#446a94"], ["#4a2f44", "#6d4a66"], ["#1f4a45", "#2f6f66"],
    ["#3a3a54", "#585880"], ["#5a3a2a", "#7f5742"], ["#43263a", "#67395b"]
  ];
  var SHIRTS = ["#243b55", "#3c2f4d", "#1f4d40", "#4a2f2f", "#2d3552"];

  function hashStr(str) {
    var h = 2166136261;
    for (var k = 0; k < str.length; k++) { h ^= str.charCodeAt(k); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function makeRng(seed) {
    var st = seed || 1;
    return function () { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st / 4294967296; };
  }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
  // تغميق/تفتيح لون hex بنسبة بسيطة
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function f(v) { return Math.max(0, Math.min(255, Math.round(v + amt * 255))); }
    return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }

  function portraitSVG(g) {
    var seed = hashStr((g.name || "?") + "|" + (g.gender || "") + "|" + (g.story || "").slice(0, 12));
    var r = makeRng(seed);
    var id = "p" + (++uid);
    var bg = pick(r, BG_PAIRS);
    var skin = pick(r, SKINS);
    var skinDark = shade(skin, -0.09);
    var hair = pick(r, HAIRS);
    var shirt = pick(r, SHIRTS);

    var gen = g.gender;
    if (gen !== "m" && gen !== "f") gen = seed % 2 ? "m" : "f";
    var style = gen === "f"
      ? pick(r, ["long", "long", "bun", "pony", "hijab", "hijab"])
      : pick(r, ["short", "short", "part", "curl"]);
    var faceW = 15.2 + r() * 1.3;
    var glasses = r() < 0.3;
    var steth = r() < 0.35;

    var hij = pick(r, HIJABS);
    var out = [];
    out.push('<svg class="portrait" viewBox="-5 -5 110 110" preserveAspectRatio="xMidYMid slice" role="img" aria-label="صورة رمزية">');
    out.push('<defs>');
    out.push('<linearGradient id="bg' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + bg[0] + '"/><stop offset="1" stop-color="' + bg[1] + '"/></linearGradient>');
    out.push('<linearGradient id="hj' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + hij[0] + '"/><stop offset="1" stop-color="' + hij[1] + '"/></linearGradient>');
    out.push('<radialGradient id="vg' + id + '" cx="50%" cy="32%" r="72%">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".14"/>' +
      '<stop offset="1" stop-color="#000000" stop-opacity=".22"/></radialGradient>');
    out.push('</defs>');

    // الخلفية
    out.push('<rect x="-5" y="-5" width="110" height="110" fill="url(#bg' + id + ')"/>');
    out.push('<circle cx="50" cy="42" r="35" fill="#ffffff" opacity=".05"/>');
    out.push('<circle cx="50" cy="42" r="35" fill="none" stroke="#ffffff" stroke-opacity=".07"/>');

    // الشعر الخلفي (للطويل والكعكة والذيول)
    if (style === "long") {
      out.push('<path d="M50,19 C68,19 77,33 77,51 C77,64 74,73 72,81 L63,81 C66,68 67,58 65,50 C63,39 58,34 50,34 C42,34 37,39 35,50 C33,58 34,68 37,81 L28,81 C26,73 23,64 23,51 C23,33 32,19 50,19 Z" fill="' + hair + '"/>');
    } else if (style === "bun") {
      out.push('<circle cx="50" cy="17.5" r="7.4" fill="' + hair + '"/>');
      out.push('<ellipse cx="50" cy="44" rx="18.4" ry="20.2" fill="' + hair + '"/>');
    } else if (style === "pony") {
      out.push('<ellipse cx="50" cy="44" rx="18" ry="20" fill="' + hair + '"/>');
      out.push('<path d="M66,38 C77,41 82,52 78,65 C76.5,71 72,73 70.5,68 C73.5,58 71,47 63.5,42 Z" fill="' + hair + '"/>');
    } else if (style === "hijab") {
      out.push('<path d="M50,14.5 C71,14.5 81,32 81,54 C81,70 77,82 75,92 L25,92 C23,82 19,70 19,54 C19,32 29,14.5 50,14.5 Z" fill="url(#hj' + id + ')"/>');
    }

    // الرقبة
    out.push('<rect x="44" y="56" width="12" height="22" rx="6" fill="' + skinDark + '"/>');

    // الجسم: بالطو أبيض + قبة القميص
    out.push('<path d="M16,101 C16,84.5 31,74 50,74 C69,74 84,84.5 84,101 Z" fill="#eef1f6"/>');
    out.push('<path d="M43.5,74 L50,89 L56.5,74 Z" fill="' + shirt + '"/>');
    out.push('<path d="M43.5,74 L50,89 L56.5,74" stroke="#d3dae6" stroke-width="1.1" fill="none"/>');
    out.push('<path d="M18,101 C19,90 23,81.5 30,76" stroke="#e2e8f2" stroke-width="1.1" fill="none"/>');
    out.push('<path d="M82,101 C81,90 77,81.5 70,76" stroke="#e2e8f2" stroke-width="1.1" fill="none"/>');
    if (steth) {
      out.push('<path d="M38,75 C38,87 43,94 50,94 C57,94 62,87 62,75" stroke="#2b2f3a" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/>');
      out.push('<circle cx="50" cy="94" r="2.9" fill="#2b2f3a" opacity=".85"/>');
      out.push('<circle cx="50" cy="94" r="1.4" fill="#8a8f9e" opacity=".9"/>');
    }

    // الأذن (مش في حالة الحجاب)
    if (style !== "hijab") {
      out.push('<ellipse cx="34.2" cy="47" rx="3" ry="4.2" fill="' + skin + '"/>');
      out.push('<ellipse cx="65.8" cy="47" rx="3" ry="4.2" fill="' + skin + '"/>');
    }

    // الوجه
    out.push('<ellipse cx="50" cy="45.4" rx="' + faceW + '" ry="19.4" fill="' + skin + '"/>');
    // ظل خفيف على الجانب
    out.push('<path d="M50,26 C56.4,26 62.8,30.8 64.6,40 C65.4,47 64.2,55.4 60.8,60.4 C56.4,62.8 52,63.4 50,63.4 Z" fill="' + shade(skin, -0.05) + '" opacity=".45"/>');

    // الشعر الأمامي
    if (style === "short" || style === "part" || style === "curl") {
      var cap = style === "curl"
        ? 'M32.6,46 C31,30 34,22.6 39.5,21.4 C42.5,18.6 47.5,19.4 49.6,21.2 C53,18.8 57.6,20 59.6,22.4 C65.6,24 69,30.6 67.4,46 C65.8,33.4 59.5,29.6 50,29.6 C40.5,29.6 34.2,33.4 32.6,46 Z'
        : 'M32.6,46.5 C31,27.5 39,20.6 50,20.6 C61,20.6 69,27.5 67.4,46.5 C65.8,33.4 59.5,29.6 50,29.6 C40.5,29.6 34.2,33.4 32.6,46.5 Z';
      out.push('<path d="' + cap + '" fill="' + hair + '"/>');
      if (style === "part") {
        out.push('<path d="M50.5,21.4 C46,23 42.5,26.5 40.6,31.5" stroke="' + shade(hair, 0.18) + '" stroke-width="1.1" fill="none" opacity=".7"/>');
      }
    } else if (style === "long" || style === "bun" || style === "pony") {
      out.push('<path d="M32.6,47.5 C31.4,29 39,21.4 50,21.4 C61,21.4 68.6,29 67.4,47.5 C66,34.4 59.5,30.8 50,30.8 C40.5,30.8 34,34.4 32.6,47.5 Z" fill="' + hair + '"/>');
    } else if (style === "hijab") {
      out.push('<path d="M35.2,45 C34.2,28.6 41,22.2 50,22.2 C59,22.2 65.8,28.6 64.8,45 C63.4,32.4 58,28.6 50,28.6 C42,28.6 36.6,32.4 35.2,45 Z" fill="url(#hj' + id + ')"/>');
      out.push('<path d="M35.2,45 C34.2,28.6 41,22.2 50,22.2 C59,22.2 65.8,28.6 64.8,45" stroke="#000000" stroke-opacity=".16" stroke-width="1.2" fill="none"/>');
    }

    // الحواجب
    out.push('<path d="M39.9,40.2 Q43.3,38.4 46.6,40.1" stroke="' + shade(hair, 0.08) + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>');
    out.push('<path d="M53.4,40.1 Q56.7,38.4 60.1,40.2" stroke="' + shade(hair, 0.08) + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>');
    // العينان
    out.push('<ellipse cx="43.4" cy="45.7" rx="2.2" ry="2.4" fill="#fbfaf7"/>');
    out.push('<ellipse cx="56.6" cy="45.7" rx="2.2" ry="2.4" fill="#fbfaf7"/>');
    out.push('<circle cx="43.5" cy="45.9" r="1.2" fill="#241a12"/>');
    out.push('<circle cx="56.5" cy="45.9" r="1.2" fill="#241a12"/>');
    out.push('<circle cx="44" cy="45.2" r=".4" fill="#ffffff" opacity=".9"/>');
    out.push('<circle cx="57" cy="45.2" r=".4" fill="#ffffff" opacity=".9"/>');
    // جفن علوي
    out.push('<path d="M41.2,44.4 Q43.4,43.1 45.6,44.4" stroke="#3a2a20" stroke-width=".85" fill="none" opacity=".6"/>');
    out.push('<path d="M54.4,44.4 Q56.6,43.1 58.8,44.4" stroke="#3a2a20" stroke-width=".85" fill="none" opacity=".6"/>');
    // الأنف
    out.push('<path d="M50,46.8 Q49.3,50.8 51.2,51.6" stroke="' + skinDark + '" stroke-width="1.05" fill="none" stroke-linecap="round"/>');
    // الفم
    out.push('<path d="M46,56.6 Q50,60 54,56.6" stroke="#a8584a" stroke-width="1.55" fill="none" stroke-linecap="round"/>');
    // خدود
    out.push('<ellipse cx="38.9" cy="51.6" rx="3.1" ry="1.9" fill="#e08a76" opacity=".17"/>');
    out.push('<ellipse cx="61.1" cy="51.6" rx="3.1" ry="1.9" fill="#e08a76" opacity=".17"/>');

    // نظارة (اختياري)
    if (glasses) {
      out.push('<g fill="none" stroke="#22252e" stroke-width="1.25" opacity=".85">' +
        '<rect x="39.2" y="41.8" width="8.4" height="7.4" rx="3.4"/>' +
        '<rect x="52.4" y="41.8" width="8.4" height="7.4" rx="3.4"/>' +
        '<path d="M47.6,44.8 h4.8"/><path d="M39.2,43.6 l-4,-1.1"/><path d="M60.8,43.6 l4,-1.1"/></g>');
    }

    // تظليل الحواف
    out.push('<rect x="-5" y="-5" width="110" height="110" fill="url(#vg' + id + ')"/>');
    out.push("</svg>");
    return out.join("");
  }

  /* ---- بناء الكروت ---- */
  function avatarHTML(g) {
    if (g.photo) {
      return '<div class="photo"><img src="' + g.photo + '" alt="' + g.name + '" loading="lazy"></div>';
    }
    return '<div class="photo">' + portraitSVG(g) + "</div>";
  }
  function cardHTML(g, idx) {
    return (
      '<article class="card" data-idx="' + idx + '">' +
      (g.pinned ? '<span class="pin" title="مثبّت">⭐</span>' : "") +
      avatarHTML(g) +
      "<h3>" + g.name + "</h3>" +
      (g.story ? "<p>" + g.story + "</p>" : "") +
      "</article>"
    );
  }

  var wall = document.getElementById("wall");
  var visible = GRADUATES.slice();

  function columnCount() {
    var w = window.innerWidth;
    if (w < 560) return 1;
    if (w < 900) return 2;
    if (w < 1300) return 3;
    return 4;
  }

  /* ---- السرعة: سريعة بالفطرة، ثابتة في كل المقاسات ----
     بنحسب مدة الدورة من طول العمود نفسه، فالسرعة (بكسل/ثانية)
     تفضل هي هي سواء العمود فيه كروت كتير أو قليلة. */
  var PX_PER_SEC = 120;   // سرعة الحركة الافتراضية (أعلى = أسرع)
  var MIN_DUR = 9;        // أسرع حد مسموح
  var MAX_DUR = 55;       // أبطأ حد مسموح (للشاشات الضيقة الطويلة)

  function applyDurations(tracks) {
    tracks.forEach(function (track) {
      var half = track.scrollHeight / 2;
      if (!half) return;
      var dur = Math.min(MAX_DUR, Math.max(MIN_DUR, half / PX_PER_SEC));
      track.style.animationDuration = dur.toFixed(2) + "s";
    });
  }

  function buildWall() {
    var n = columnCount();
    wall.innerHTML = "";
    if (!visible.length) {
      wall.innerHTML = '<p style="margin:auto;color:var(--muted)">لا توجد نتائج مطابقة</p>';
      return;
    }
    var cols = [];
    for (var c = 0; c < n; c++) {
      var col = document.createElement("div");
      col.className = "column" + (c % 2 ? " reverse" : "");
      var track = document.createElement("div");
      track.className = "track";
      col.appendChild(track);
      wall.appendChild(col);
      cols.push(track);
    }
    // كل عمود ياخد القائمة كلها بترتيب مختلف، عشان كل عمود يبان متنوّع
    var step = Math.max(1, Math.ceil(visible.length / n));
    cols.forEach(function (track, c) {
      var k = visible.length ? (c * step) % visible.length : 0;
      var list = visible.slice(k).concat(visible.slice(0, k));
      list.forEach(function (g) {
        track.insertAdjacentHTML("beforeend", cardHTML(g, GRADUATES.indexOf(g)));
      });
    });
    // كرّر المحتوى حتى يملأ الارتفاع، وبعدها ضاعفه مرة واحدة (شرط حركة اللانهاية)
    cols.forEach(function (track) {
      var single = track.innerHTML;
      var guard = 0;
      while (track.scrollHeight < window.innerHeight * 1.2 && guard < 8) {
        track.innerHTML += single;
        guard++;
      }
      track.innerHTML += track.innerHTML; // النسخة الثانية للالتفاف السلس
    });
    applyDurations(cols);
  }

  buildWall();
  window.addEventListener("resize", function () {
    clearTimeout(window.__wallT);
    window.__wallT = setTimeout(buildWall, 250);
  });

  /* ---- عدّاد الخريجين ---- */
  function updateCount() {
    document.getElementById("count").textContent =
      visible.length + " خريج" + (visible.length > 2 ? "اً" : "");
  }
  updateCount();

  /* ---- الإيقاف المؤقت فقط (السرعة ثابتة) ---- */
  var pauseBtn = document.getElementById("pause");
  pauseBtn.addEventListener("click", function () {
    var paused = wall.classList.toggle("paused");
    pauseBtn.textContent = paused ? "تشغيل" : "إيقاف مؤقت";
  });
  wall.addEventListener("mouseover", function (e) {
    if (e.target.closest(".card")) wall.classList.add("paused");
  });
  wall.addEventListener("mouseout", function (e) {
    if (e.target.closest(".card") && pauseBtn.textContent !== "تشغيل")
      wall.classList.remove("paused");
  });

  /* ---- البحث ---- */
  document.getElementById("search").addEventListener("input", function () {
    var q = this.value.trim();
    visible = !q
      ? GRADUATES.slice()
      : GRADUATES.filter(function (g) {
          return (g.name + " " + (g.story || "")).indexOf(q) !== -1;
        });
    updateCount();
    buildWall();
  });

  /* ---- النافذة ---- */
  var modal = document.getElementById("modal");
  function openModal(g) {
    var box = modal.querySelector(".modal-box");
    var socials = "";
    if (g.facebook) socials += '<a href="' + g.facebook + '" target="_blank" rel="noopener" title="فيسبوك">f</a>';
    if (g.instagram) socials += '<a href="' + g.instagram + '" target="_blank" rel="noopener" title="إنستجرام">◎</a>';
    if (g.whatsapp) socials += '<a href="https://wa.me/' + g.whatsapp + '" target="_blank" rel="noopener" title="واتساب">✆</a>';
    box.innerHTML =
      '<button id="closeModal" aria-label="إغلاق">×</button>' +
      avatarHTML(g) +
      "<h2>" + g.name + "</h2>" +
      (g.story ? '<p class="story">' + g.story + "</p>" : "") +
      (socials ? '<div class="socials">' + socials + "</div>" : "");
    modal.classList.add("open");
    box.querySelector("#closeModal").addEventListener("click", closeModal);
  }
  function closeModal() { modal.classList.remove("open"); }
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  wall.addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (card) openModal(GRADUATES[+card.dataset.idx]);
  });
})();
