/**
 * Bộ phân tích CSS an toàn & chấm điểm ngữ nghĩa dựa trên getComputedStyle.
 * Không sử dụng eval(), không chèn CSS toàn cục, cô lập hoàn toàn trong Shadow DOM.
 */
window.PropertyValidator = (function () {
  const FORBIDDEN_PATTERNS = [
    /@import/i,
    /@charset/i,
    /expression\s*\(/i,
    /javascript\s*:/i,
    /vbscript\s*:/i,
    /url\s*\(/i
  ];

  /**
   * Tách chuỗi CSS declarations (prop: value;) an toàn, bỏ qua comment và dấu ; nằm trong (...) hoặc chuỗi.
   */
  function parseDeclarations(rawCss) {
    const cleaned = String(rawCss || "").replace(/\/\*[\s\S]*?\*\//g, "");
    const declarations = [];
    const blocked = [];

    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.test(cleaned)) {
        blocked.push("Phát hiện cú pháp không được phép trong sandbox.");
        return { declarations, blocked };
      }
    }

    if (/[{}]/.test(cleaned)) {
      blocked.push("Chỉ nhập các cặp thuộc tính: giá trị; (không cần viết dấu ngoặc nhọn { }).");
      return { declarations, blocked };
    }

    const statements = [];
    let depth = 0;
    let quote = null;
    let buf = "";

    for (let i = 0; i < cleaned.length; i++) {
      const ch = cleaned[i];
      if (quote) {
        buf += ch;
        if (ch === quote && cleaned[i - 1] !== "\\") quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        buf += ch;
      } else if (ch === "(") {
        depth++;
        buf += ch;
      } else if (ch === ")") {
        depth = Math.max(0, depth - 1);
        buf += ch;
      } else if (ch === ";" && depth === 0) {
        if (buf.trim()) statements.push(buf.trim());
        buf = "";
      } else {
        buf += ch;
      }
    }
    if (buf.trim()) statements.push(buf.trim());

    for (const stmt of statements) {
      const colonIdx = stmt.indexOf(":");
      if (colonIdx <= 0) continue;
      const prop = stmt.slice(0, colonIdx).trim().toLowerCase();
      let value = stmt.slice(colonIdx + 1).trim();
      if (!/^[a-z-]+$/.test(prop) || !value) continue;
      // Loại bỏ !important nếu người dùng gõ kèm để setProperty xử lý sạch
      value = value.replace(/\s*!important\s*$/i, "").trim();
      declarations.push({ prop, value });
    }

    return { declarations, blocked };
  }

  /**
   * Chuẩn hóa chuỗi màu CSS (VD: #fff, white, rgb(255, 255, 255)) về dạng computed rgb()/rgba().
   */
  function normalizeColor(colorStr) {
    const probe = document.createElement("span");
    probe.style.display = "none";
    probe.style.color = "";
    probe.style.color = colorStr;
    if (!probe.style.color) return null;
    document.body.appendChild(probe);
    const computed = window.getComputedStyle(probe).color;
    document.body.removeChild(probe);
    return computed;
  }

  /**
   * Render HTML/CSS bài tập vào Shadow DOM cô lập và áp dụng style của người dùng lên phần tử mục tiêu.
   */
  function renderPreview(hostEl, challenge, parsed, showGhost) {
    const shadow = hostEl.shadowRoot || hostEl.attachShadow({ mode: "open" });

    const ghostStyle = showGhost && challenge.ghostCss ? challenge.ghostCss : "";
    const ghostBanner = showGhost && challenge.ghostLabel
      ? `<div class="ghost-note">👁️ Đang bật Khung Mục Tiêu Mẫu: ${challenge.ghostLabel}</div>`
      : "";

    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
          color: #111827;
        }
        *, *::before, *::after {
          box-sizing: border-box;
        }
        .preview-stage {
          position: relative;
          min-height: 210px;
          padding: 16px;
          background: #f8fafc;
          border: 2px dashed #94a3b8;
          border-radius: 8px;
          overflow: hidden;
        }
        .ghost-note {
          font-size: 11.5px;
          font-weight: 700;
          color: #7c3aed;
          background: #ede9fe;
          border: 1px solid #c4b5fd;
          border-radius: 5px;
          padding: 4px 8px;
          margin-bottom: 10px;
        }
        ${challenge.baseCss || ""}
        ${ghostStyle}
      </style>
      <div class="preview-stage">
        ${ghostBanner}
        ${challenge.html}
      </div>
    `;

    const targets = shadow.querySelectorAll(challenge.targetSelector);
    targets.forEach((el) => {
      for (const { prop, value } of parsed.declarations) {
        el.style.setProperty(prop, value);
      }
    });

    return shadow;
  }

  /**
   * Kiểm tra ngữ nghĩa dựa trên getComputedStyle của phần tử mục tiêu trong Shadow DOM.
   */
  function validate(shadow, challenge, parsed) {
    if (parsed.blocked.length > 0) {
      return {
        passed: false,
        results: parsed.blocked.map((msg) => ({ label: msg, ok: false }))
      };
    }

    const targetEl = shadow.querySelector(challenge.targetSelector);
    if (!targetEl) {
      return {
        passed: false,
        results: [{ label: "Không tìm thấy phần tử mục tiêu trong sandbox.", ok: false }]
      };
    }

    const cs = window.getComputedStyle(targetEl);
    const results = [];

    for (const check of challenge.checks) {
      let ok = false;
      const actualRaw = cs[check.computedProp];

      if (check.type === "exact") {
        const expectedList = Array.isArray(check.expected) ? check.expected : [check.expected];
        ok = expectedList.some((exp) => String(actualRaw).toLowerCase() === String(exp).toLowerCase());
      } else if (check.type === "color") {
        const expectedList = Array.isArray(check.expected) ? check.expected : [check.expected];
        ok = expectedList.some((exp) => {
          const normExp = normalizeColor(exp);
          return normExp && actualRaw === normExp;
        });
      } else if (check.type === "px") {
        const actualNum = parseFloat(actualRaw);
        const tol = typeof check.tolerance === "number" ? check.tolerance : 0.6;
        if (typeof check.min === "number" && typeof check.max === "number") {
          ok = !Number.isNaN(actualNum) && actualNum >= check.min && actualNum <= check.max;
        } else {
          const expectedList = Array.isArray(check.expected) ? check.expected : [check.expected];
          ok = expectedList.some((exp) => !Number.isNaN(actualNum) && Math.abs(actualNum - exp) <= tol);
        }
      } else if (check.type === "lineHeightRatio") {
        const lh = parseFloat(cs.lineHeight);
        const fs = parseFloat(cs.fontSize);
        if (!Number.isNaN(lh) && !Number.isNaN(fs) && fs > 0) {
          const ratio = lh / fs;
          ok = ratio >= check.min && ratio <= check.max;
        }
      } else if (check.type === "fontWeight") {
        const w = actualRaw === "bold" ? 700 : actualRaw === "normal" ? 400 : parseInt(actualRaw, 10);
        ok = !Number.isNaN(w) && w >= (check.min || 700);
      } else if (check.type === "contains") {
        const hay = String(actualRaw || "").toLowerCase();
        const needles = Array.isArray(check.expected) ? check.expected : [check.expected];
        ok = needles.every((n) => hay.includes(String(n).toLowerCase()));
      } else if (check.type === "notNone") {
        ok = Boolean(actualRaw) && actualRaw !== "none" && actualRaw !== "normal";
      } else if (check.type === "opacityRange") {
        const op = parseFloat(actualRaw);
        ok = !Number.isNaN(op) && op >= check.min && op <= check.max;
      } else if (check.type === "gridCols") {
        const cols = String(actualRaw || "")
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((v) => parseFloat(v));
        if (cols.length === check.count && cols.every((n) => !Number.isNaN(n) && n > 0)) {
          if (check.equal) {
            const first = cols[0];
            ok = cols.every((c) => Math.abs(c - first) <= 1.5);
          } else {
            ok = true;
          }
        }
      } else if (check.type === "zIndexMin") {
        const z = parseInt(actualRaw, 10);
        ok = !Number.isNaN(z) && z >= check.min;
      }

      results.push({ label: check.label, ok });
    }

    const passed = results.length > 0 && results.every((r) => r.ok);
    return { passed, results };
  }

  return {
    parseDeclarations,
    renderPreview,
    validate
  };
})();
