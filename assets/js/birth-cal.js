/* ============================================================
   알아볼괘 - 생년월일 양력/음력 입력 (birth-cal.js)
   ------------------------------------------------------------
   사주·사주 궁합 입력 화면에서 씁니다.
   · 양력: 기존 날짜 입력 칸을 그대로 씁니다.
   · 음력: 년/월/일을 고르고, 윤달이면 체크합니다.
   계산은 늘 양력으로 합니다. 음력으로 받은 날짜는 여기서 양력으로 바꿔서 넘깁니다.
   음력 변환 자료: assets/js/vendor/korean-lunar-calendar.min.js (한국천문연구원 기준, MIT)

   쓰는 법
     var cal = BirthCal.mount("birthDate");     // 날짜 입력 칸의 id
     var r = cal.read();                         // { ok, y, m, d, cal: "solar"|"lunar", error }
   결과 화면에서 음력 날짜를 같이 보여 줄 때
     BirthCal.lunarLabel(y, m, d)                // "음력 1987년 1월 1일" (윤달이면 "윤1월")
   ============================================================ */
(function () {
  "use strict";
  var MIN_YEAR = 1900, MAX_YEAR = 2050;

  function lib() {
    return typeof KoreanLunarCalendar === "function" ? new KoreanLunarCalendar() : null;
  }

  /* 음력 → 양력. 없는 날짜면 { error } */
  function lunarToSolar(y, m, d, leap) {
    var c = lib();
    if (!c) return { error: "음력 변환 자료를 불러오지 못했어요. 새로고침 후 다시 시도해 주세요." };
    if (c.setLunarDate(y, m, d, !!leap)) {
      var s = c.getSolarCalendar();
      return { y: s.year, m: s.month, d: s.day };
    }
    // 왜 안 되는지 알려 주기
    if (leap) {
      if (!c.setLunarDate(y, m, 1, true)) return { error: "음력 " + y + "년에는 윤" + m + "월이 없어요. 윤달 체크를 풀어 주세요." };
      return { error: "음력 " + y + "년 윤" + m + "월은 29일까지 있어요. 날짜를 다시 확인해 주세요." };
    }
    if (d === 30 && c.setLunarDate(y, m, 29, false)) return { error: "음력 " + y + "년 " + m + "월은 29일까지 있어요. 날짜를 다시 확인해 주세요." };
    return { error: "없는 음력 날짜예요. 다시 확인해 주세요." };
  }

  /* 양력 → 음력 */
  function solarToLunar(y, m, d) {
    var c = lib();
    if (!c || !c.setSolarDate(y, m, d)) return null;
    var l = c.getLunarCalendar();
    return { y: l.year, m: l.month, d: l.day, leap: !!l.intercalation };
  }

  function lunarLabel(y, m, d) {
    var l = solarToLunar(y, m, d);
    if (!l) return "";
    return "음력 " + l.y + "년 " + (l.leap ? "윤" : "") + l.m + "월 " + l.d + "일";
  }

  var seq = 0;
  function mount(dateInputId) {
    var dateInput = document.getElementById(dateInputId);
    var group = dateInput.closest(".saju-form-group") || dateInput.parentNode;
    var label = group.querySelector("label");
    if (label) label.textContent = "생년월일";
    var uid = "bc" + (++seq);

    // 양력 / 음력 고르기
    var seg = document.createElement("div");
    seg.className = "saju-seg";
    seg.style.marginBottom = "8px";
    seg.innerHTML =
      '<label><input type="radio" name="' + uid + '" value="solar" checked /><span>양력</span></label>' +
      '<label><input type="radio" name="' + uid + '" value="lunar" /><span>음력</span></label>';
    group.insertBefore(seg, dateInput);

    // 음력 입력 칸
    var box = document.createElement("div");
    box.hidden = true;
    var opts = function (from, to, unit, placeholder, desc) {
      var h = '<option value="">' + placeholder + "</option>";
      if (desc) { for (var i = to; i >= from; i--) h += '<option value="' + i + '">' + i + unit + "</option>"; }
      else { for (var j = from; j <= to; j++) h += '<option value="' + j + '">' + j + unit + "</option>"; }
      return h;
    };
    box.innerHTML =
      '<div class="saju-time-row">' +
      '<select class="saju-input saju-select-sm" aria-label="음력 년도">' + opts(MIN_YEAR, Math.min(MAX_YEAR, new Date().getFullYear()), "년", "년도", true) + "</select>" +
      '<select class="saju-input saju-select-sm" aria-label="음력 월">' + opts(1, 12, "월", "월") + "</select>" +
      '<select class="saju-input saju-select-sm" aria-label="음력 일">' + opts(1, 30, "일", "일") + "</select>" +
      "</div>" +
      '<label class="saju-checkbox-row"><input type="checkbox" /> 윤달에 태어났어요</label>' +
      '<p style="margin:6px 0 0;font-size:12px;color:var(--text-sub);">윤달인지 모르면 체크하지 않아도 돼요. 대부분은 윤달이 아니에요.</p>';
    group.insertBefore(box, dateInput.nextSibling);
    var sels = box.querySelectorAll("select");
    var ySel = sels[0], mSel = sels[1], dSel = sels[2];
    var leapChk = box.querySelector('input[type="checkbox"]');

    // 바뀐 날짜 미리 보여 주기
    var preview = document.createElement("p");
    preview.style.cssText = "margin:8px 0 0;font-size:13px;font-weight:700;color:var(--text-sub);min-height:1.2em;";
    preview.setAttribute("aria-live", "polite");
    group.appendChild(preview);

    function mode() { return seg.querySelector("input:checked").value; }

    function readLunarSelects() {
      var y = parseInt(ySel.value, 10), m = parseInt(mSel.value, 10), d = parseInt(dSel.value, 10);
      if (!y || !m || !d) return null;
      return { y: y, m: m, d: d, leap: leapChk.checked };
    }
    function readSolarInput() {
      if (!dateInput.value) return null;
      var p = dateInput.value.split("-");
      var y = parseInt(p[0], 10), m = parseInt(p[1], 10), d = parseInt(p[2], 10);
      if (!y || !m || !d) return null;
      return { y: y, m: m, d: d };
    }

    function updatePreview() {
      preview.style.color = "var(--text-sub)";
      if (mode() === "lunar") {
        var l = readLunarSelects();
        if (!l) { preview.textContent = ""; return; }
        var s = lunarToSolar(l.y, l.m, l.d, l.leap);
        if (s.error) { preview.textContent = s.error; preview.style.color = "#dc2626"; }
        else preview.textContent = "양력으로는 " + s.y + "년 " + s.m + "월 " + s.d + "일이에요";
      } else {
        var so = readSolarInput();
        var t = so ? lunarLabel(so.y, so.m, so.d) : "";
        preview.textContent = t ? t.replace("음력 ", "음력으로는 ") + "이에요" : "";
      }
    }

    function switchMode() {
      var lunar = mode() === "lunar";
      if (lunar) {
        // 양력 칸에 적어 둔 날짜가 있으면 음력으로 바꿔서 채워 줌
        var so = readSolarInput();
        if (so && !readLunarSelects()) {
          var l = solarToLunar(so.y, so.m, so.d);
          if (l && l.y >= MIN_YEAR && l.y <= MAX_YEAR) { ySel.value = l.y; mSel.value = l.m; dSel.value = l.d; leapChk.checked = l.leap; }
        }
      } else {
        var lu = readLunarSelects();
        if (lu) {
          var s = lunarToSolar(lu.y, lu.m, lu.d, lu.leap);
          if (!s.error) dateInput.value = s.y + "-" + ("0" + s.m).slice(-2) + "-" + ("0" + s.d).slice(-2);
        }
      }
      dateInput.hidden = lunar;
      box.hidden = !lunar;
      updatePreview();
    }

    seg.addEventListener("change", switchMode);
    [ySel, mSel, dSel, leapChk].forEach(function (el) { el.addEventListener("change", updatePreview); });
    dateInput.addEventListener("change", updatePreview);
    dateInput.addEventListener("input", updatePreview);

    return {
      /* { ok:true, y, m, d, cal } 는 항상 양력 날짜. 문제가 있으면 { ok:false, error } */
      read: function () {
        if (mode() === "lunar") {
          var l = readLunarSelects();
          if (!l) return { ok: false, error: "생년월일을 입력해주세요." };
          var s = lunarToSolar(l.y, l.m, l.d, l.leap);
          if (s.error) return { ok: false, error: s.error };
          return { ok: true, y: s.y, m: s.m, d: s.d, cal: "lunar" };
        }
        var so = readSolarInput();
        if (!so) return { ok: false, error: "생년월일을 입력해주세요." };
        return { ok: true, y: so.y, m: so.m, d: so.d, cal: "solar" };
      },
    };
  }

  window.BirthCal = { mount: mount, lunarToSolar: lunarToSolar, solarToLunar: solarToLunar, lunarLabel: lunarLabel };
})();
