/**
 * Quản lý lưu trữ tiến độ học tập (localStorage) cho cả CSS Selector và CSS Properties.
 * An toàn khi chạy offline qua file:// hoặc khi trình duyệt chặn storage.
 */
window.AppStorage = (function () {
  const STORAGE_KEY = "shounen_css_academy_v1";

  function readState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writeState(next) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      // Bỏ qua nếu trình duyệt chặn localStorage ở chế độ private/file://
    }
  }

  return {
    getSelectorCleared() {
      const s = readState();
      return Array.isArray(s.selectorCleared) ? s.selectorCleared : [];
    },
    saveSelectorCleared(indices) {
      const s = readState();
      s.selectorCleared = Array.from(indices);
      writeState(s);
    },
    getPropertyCleared() {
      const s = readState();
      return Array.isArray(s.propertyCleared) ? s.propertyCleared : [];
    },
    savePropertyCleared(ids) {
      const s = readState();
      s.propertyCleared = Array.from(ids);
      writeState(s);
    },
    getPropertyDraft(id) {
      const s = readState();
      if (s.propertyDrafts && typeof s.propertyDrafts[id] === "string") {
        return s.propertyDrafts[id];
      }
      return null;
    },
    savePropertyDraft(id, cssText) {
      const s = readState();
      if (!s.propertyDrafts || typeof s.propertyDrafts !== "object") {
        s.propertyDrafts = {};
      }
      s.propertyDrafts[id] = cssText;
      writeState(s);
    },
    getLastMode() {
      const s = readState();
      return s.lastMode || "learn";
    },
    saveLastMode(modeName) {
      const s = readState();
      s.lastMode = modeName;
      writeState(s);
    }
  };
})();
