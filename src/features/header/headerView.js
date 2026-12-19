import { APP_EVENTS } from "../../core/eventBus.js";

/**
 * 顶部事项标题与功能工具栏
 */
export class HeaderView {
  /**
   * @param {{
   *   titleEl: HTMLElement,
   *   toolbarEl?: HTMLElement|null,
   *   bus: import("../../core/eventBus.js").EventBus,
   *   handlers: Record<string, () => void>,
   * }} deps
   */
  constructor({ titleEl, toolbarEl = null, bus, handlers }) {
    this.titleEl = titleEl;
    this.toolbarEl = toolbarEl;
    this.handlers = handlers;

    this._bindEvents();

    bus.on(APP_EVENTS.EVENT_ENTERED, ({ event }) => {
      this.setTitle(event.name);
    });
    bus.on(APP_EVENTS.EVENT_UPDATED, ({ event }) => {
      this.setTitle(event.name);
    });
  }

  setTitle(name) {
    if (this.titleEl) this.titleEl.textContent = name || "";
  }

  _bindEvents() {
    this.toolbarEl?.addEventListener("click", (e) => {
      const button = e.target.closest("[data-header-action]");
      if (!button) return;
      e.preventDefault();
      this.handlers[button.dataset.headerAction]?.();
    });
  }
}
