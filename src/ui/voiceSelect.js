// 常见中文音色：匹配名（英文标识或中文字）→ 显示名与性别
const VOICE_META = [
  { match: /xiaoxiao|晓晓/, label: "晓晓", gender: "女声" },
  { match: /yunxi|云希/, label: "云希", gender: "男声" },
  { match: /yunjian|云健/, label: "云健", gender: "男声" },
  { match: /xiaoyi|晓伊/, label: "晓伊", gender: "女声" },
  { match: /yunyang|云扬/, label: "云扬", gender: "男声" },
  { match: /yunxia|云夏/, label: "云夏", gender: "男声" },
  { match: /xiaobei|晓北/, label: "晓北", gender: "女声" },
  { match: /xiaoni|晓妮/, label: "晓妮", gender: "女声" },
  { match: /hiumaan|晓曼/, label: "晓曼", gender: "女声" },
  { match: /wanlung|云龙/, label: "云龙", gender: "男声" },
  { match: /hiugaai|晓佳/, label: "晓佳", gender: "女声" },
  { match: /hsiaochen|晓臻/, label: "晓臻", gender: "女声" },
  { match: /yunjhe|云哲/, label: "云哲", gender: "男声" },
  { match: /hsiaoyu|晓雨/, label: "晓雨", gender: "女声" },
  { match: /普通话/, label: "普通话", gender: "女声" },
];

const TRADITIONAL_TO_SIMPLIFIED = {
  曉: "晓",
  雲: "云",
  龍: "龙",
  語: "语",
  國: "国",
  陸: "陆",
  灣: "湾",
  臺: "台",
};

// 常见中文语种/方言：按语音语言标识映射为中文名称
const DIALECT_BY_LANG = {
  "zh-cn": "普通话",
  "zh-hans-cn": "普通话",
  "zh-sg": "普通话",
  "zh-hk": "粤语",
  "zh-hant-hk": "粤语",
  "zh-yue": "粤语",
  "yue": "粤语",
  "zh-tw": "台湾普通话",
  "zh-hant-tw": "台湾普通话",
  "zh-cn-liaoning": "东北话",
  "zh-cn-shaanxi": "陕西话",
  "zh-cn-sichuan": "四川话",
  "zh-cn-henan": "河南话",
  "zh-cn-shandong": "山东话",
};

function normalizeChinese(text) {
  return String(text || "").replace(/[曉雲龍語國陸灣臺]/g, (ch) => TRADITIONAL_TO_SIMPLIFIED[ch] || ch);
}

function resolveDialect(voice) {
  const lang = String(voice?.lang || "").toLowerCase().replace(/_/g, "-");
  if (DIALECT_BY_LANG[lang]) return DIALECT_BY_LANG[lang];
  if (lang.startsWith("zh-cn") || lang.startsWith("zh-hans")) return "普通话";
  if (lang.startsWith("zh-tw") || lang.startsWith("zh-hant")) return "台湾普通话";
  if (lang.startsWith("zh-hk") || lang.includes("yue")) return "粤语";
  return "";
}

/**
 * 生成纯中文的音色显示名（含语种/方言与性别标注）
 * @param {SpeechSynthesisVoice} voice
 * @param {string} fallbackName
 */
export function formatVoiceLabel(voice, fallbackName = "中文音色") {
  const rawName = normalizeChinese(voice?.name || "");
  const lowered = rawName.toLowerCase();
  const dialect = resolveDialect(voice);

  const meta = VOICE_META.find((item) => item.match.test(rawName) || item.match.test(lowered));
  if (meta) {
    const parts = [];
    if (dialect && dialect !== meta.label) parts.push(dialect);
    parts.push(meta.gender);
    const suffix = parts.length ? `（${parts.join("·")}）` : "";
    return `${meta.label}${suffix}`;
  }

  const chineseOnly = rawName.replace(/[^\u4e00-\u9fa5]/g, "");
  if (chineseOnly) {
    return dialect ? `${chineseOnly}（${dialect}）` : chineseOnly;
  }

  return fallbackName;
}

/**
 * 填充中文语音音色下拉框
 * @param {HTMLSelectElement|null} selectEl
 * @param {import("../services/speechService.js").SpeechService} speechService
 * @param {string} [selectedValue]
 */
export function populateVoiceSelect(selectEl, speechService, selectedValue = selectEl?.value || "") {
  if (!selectEl) return;
  if (!speechService.isSupported()) {
    selectEl.innerHTML = '<option value="">设备不支持语音</option>';
    return;
  }

  const voices = speechService.getChineseVoices();
  const fragment = document.createDocumentFragment();

  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = voices.length === 0 ? "默认音色（未检测到中文语音包）" : "默认音色";
  fragment.appendChild(defaultOpt);

  let matched = false;
  voices.forEach((voice, index) => {
    const opt = document.createElement("option");
    opt.value = voice.name;
    opt.textContent = formatVoiceLabel(voice, `中文音色${index + 1}`);
    if (voice.name === selectedValue) {
      opt.selected = true;
      matched = true;
    }
    fragment.appendChild(opt);
  });

  if (!matched) defaultOpt.selected = true;
  selectEl.replaceChildren(fragment);
}
