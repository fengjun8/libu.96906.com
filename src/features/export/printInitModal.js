import { getPdfTemplatesForTheme, resolvePdfTemplate } from "../../config/pdfTemplates.js";
import { mergePrintOptions } from "../../domain/event.js";
import { escapeHtml } from "../../shared/escape.js";

/**
 * 首次打印初始化弹窗（确认记账人、PDF 模板及附页开关）
 * @returns {Promise<boolean>}
 */
export function openPrintInitModal({ store, exportService, modal, notify }) {
  const event = store.get("currentEvent");
  if (!event) return Promise.resolve(false);

  const currentOptions = mergePrintOptions(event.printOptions);
  const templates = getPdfTemplatesForTheme(event.theme);
  const currentTemplate = resolvePdfTemplate(event);

  const templateOptions = templates
    .map(
      (t) =>
        `<option value="${escapeHtml(t.id)}" data-builtin-title="${t.hasBuiltInCoverTitle ? "1" : "0"}" ${
          t.id === currentTemplate.id ? "selected" : ""
        }>${escapeHtml(t.label)} — ${escapeHtml(t.desc)}</option>`
    )
    .join("");

  const content = `
    <div class="space-y-5 text-left">
      <p class="text-sm text-gray-600">首次导出 PDF 前建议确认以下设置，后续可在“设置事项 → 礼簿样式设置”中继续调整。</p>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">记账人 <span class="text-xs text-red-400">(建议填写，非必填)</span></label>
        <input id="print-first-recorder" type="text" class="w-full p-2 border rounded themed-ring" maxlength="30" value="${escapeHtml(event.recorder || "")}" placeholder="示例：王五">
      </div>
      <div>
        <label for="print-init-template" class="block text-sm font-medium text-gray-700 mb-1">PDF 模板</label>
        <select id="print-init-template" class="w-full p-2 border rounded themed-ring text-sm">
          ${templateOptions}
        </select>
        <p class="text-xs text-gray-500 mt-1">模板决定 PDF 封面与封底样式；已自带标题的封面会自动取消叠加事项标题，可手动勾选恢复。</p>
      </div>
      <div>
        <span class="block text-sm font-medium text-gray-700 mb-1">礼簿附页选项</span>
        <div class="flex gap-2 text-sm flex-wrap text-gray-700">
          <label class="flex items-center gap-2"><input id="print-init-cover" type="checkbox" class="w-4 h-4 themed-ring rounded" ${currentOptions.printCover ? "checked" : ""}><span>封面</span></label>
          <label class="flex items-center gap-2"><input id="print-init-show-cover-title" type="checkbox" class="w-4 h-4 themed-ring rounded" ${currentOptions.showCoverTitle ? "checked" : ""}><span>封面标题</span></label>
          <label class="flex items-center gap-2"><input id="print-init-appendix" type="checkbox" class="w-4 h-4 themed-ring rounded" ${currentOptions.printAppendix ? "checked" : ""}><span>备注附录</span></label>
          <label class="flex items-center gap-2"><input id="print-init-summary" type="checkbox" class="w-4 h-4 themed-ring rounded" ${currentOptions.printSummary ? "checked" : ""}><span>总计页</span></label>
          <label class="flex items-center gap-2"><input id="print-init-end-page" type="checkbox" class="w-4 h-4 themed-ring rounded" ${currentOptions.printEndPage ? "checked" : ""}><span>封底</span></label>
        </div>
        <p class="text-xs text-gray-400 mt-2">PDF 由内置 PDF-LIB 引擎生成，兼容电脑与移动端。</p>
      </div>
    </div>`;

  return new Promise((resolve) => {
    let settled = false;
    const finish = (val) => {
      if (settled) return;
      settled = true;
      resolve(val);
    };

    const { contentEl } = modal.open({
      title: "打印初始化",
      content,
      size: "sm",
      onDismiss: () => finish(false),
      actions: [
        { text: "取消", className: "themed-button-secondary border px-4 py-2 rounded", role: "secondary", handler: () => finish(false) },
        {
          text: "确认并继续",
          className: "themed-button-primary px-4 py-2 rounded",
          role: "primary",
          keepOpen: true,
          handler: async () => {
            const res = await exportService.savePrintSetup({
              recorder: contentEl.querySelector("#print-first-recorder")?.value || "",
              pdfTemplate: contentEl.querySelector("#print-init-template")?.value || "",
              printOptions: {
                printCover: contentEl.querySelector("#print-init-cover").checked,
                showCoverTitle: contentEl.querySelector("#print-init-show-cover-title").checked,
                printAppendix: contentEl.querySelector("#print-init-appendix").checked,
                printSummary: contentEl.querySelector("#print-init-summary").checked,
                printEndPage: contentEl.querySelector("#print-init-end-page").checked,
              },
            });
            if (res.ok) {
              modal.close();
              finish(true);
            } else {
              notify(res.error || "保存打印配置失败，请重试。", "error");
              finish(false);
            }
          },
        },
      ],
    });

    const templateSelect = contentEl.querySelector("#print-init-template");
    const showTitleCheckbox = contentEl.querySelector("#print-init-show-cover-title");
    templateSelect?.addEventListener("change", () => {
      const opt = templateSelect.selectedOptions[0];
      if (opt?.dataset.builtinTitle === "1") {
        showTitleCheckbox.checked = false;
      }
    });
  });
}
