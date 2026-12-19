import { ASSETS } from "./constants.js";
import { DEFAULT_THEME_ID } from "./themes.js";

/**
 * 内置 PDF 模板配置
 * - themeId：模板归属的主题，只向对应主题的事项展示
 * - hasBuiltInCoverTitle：封面图自带主题标题文字（如“结婚礼簿”），选择时默认不叠加事项标题
 */
export const PDF_TEMPLATES = Object.freeze([
  {
    id: "classic",
    themeId: "theme-festive",
    label: "经典礼簿",
    desc: "原版喜庆封面与封底",
    coverFront: ASSETS.coverFrontFestive,
    coverBack: ASSETS.coverBackFestive,
    pageBg: ASSETS.pageBgFestive,
    thumb: ASSETS.templateThumbClassic,
    hasBuiltInCoverTitle: false,
  },
  {
    id: "wedding",
    themeId: "theme-festive",
    label: "结婚礼簿",
    desc: "大红囍字，适合婚宴",
    coverFront: ASSETS.coverFrontWedding,
    coverBack: ASSETS.coverBackFestiveV2,
    pageBg: ASSETS.pageBgFestive,
    thumb: ASSETS.templateThumbWedding,
    hasBuiltInCoverTitle: true,
  },
  {
    id: "wedding-love",
    themeId: "theme-festive",
    label: "百年好合",
    desc: "龙凤呈祥，适合婚礼",
    coverFront: ASSETS.coverFrontWeddingLove,
    coverBack: ASSETS.coverBackFestiveV2,
    pageBg: ASSETS.pageBgFestive,
    thumb: ASSETS.templateThumbWeddingLove,
    hasBuiltInCoverTitle: true,
  },
  {
    id: "housewarming",
    themeId: "theme-festive",
    label: "乔迁之喜",
    desc: "红火喜庆，适合乔迁宴",
    coverFront: ASSETS.coverFrontHousewarming,
    coverBack: ASSETS.coverBackFestiveV2,
    pageBg: ASSETS.pageBgFestive,
    thumb: ASSETS.templateThumbHousewarming,
    hasBuiltInCoverTitle: true,
  },
  {
    id: "longevity",
    themeId: "theme-festive",
    label: "寿宴",
    desc: "寿字团花，适合寿宴",
    coverFront: ASSETS.coverFrontLongevity,
    coverBack: ASSETS.coverBackFestiveV2,
    pageBg: ASSETS.pageBgFestive,
    thumb: ASSETS.templateThumbLongevity,
    hasBuiltInCoverTitle: true,
  },
  {
    id: "birthday",
    themeId: "theme-festive",
    label: "生日快乐",
    desc: "生日快乐，适合生日宴",
    coverFront: ASSETS.coverFrontBirthday,
    coverBack: ASSETS.coverBackFestiveV2,
    pageBg: ASSETS.pageBgFestive,
    thumb: ASSETS.templateThumbBirthday,
    hasBuiltInCoverTitle: true,
  },
  {
    id: "solemn",
    themeId: "theme-solemn",
    label: "庄重白事",
    desc: "肃穆灰封面与封底",
    coverFront: ASSETS.coverFrontSolemn,
    coverBack: ASSETS.coverBackSolemn,
    pageBg: ASSETS.pageBgSolemn,
    thumb: ASSETS.templateThumbSolemn,
    hasBuiltInCoverTitle: false,
  },
]);

const TEMPLATE_MAP = new Map(PDF_TEMPLATES.map((t) => [t.id, t]));

/**
 * 获取指定主题可用的 PDF 模板列表
 * @param {string} [themeId]
 */
export function getPdfTemplatesForTheme(themeId) {
  const resolved = themeId || DEFAULT_THEME_ID;
  const list = PDF_TEMPLATES.filter((t) => t.themeId === resolved);
  if (list.length > 0) return list;
  return PDF_TEMPLATES.filter((t) => t.themeId === DEFAULT_THEME_ID);
}

/**
 * 获取指定主题的默认模板
 * @param {string} [themeId]
 */
export function getDefaultPdfTemplate(themeId) {
  return getPdfTemplatesForTheme(themeId)[0];
}

/**
 * 解析事项当前生效的 PDF 模板（无效或跨主题的选择自动回退默认模板）
 * @param {object|null|undefined} event
 */
export function resolvePdfTemplate(event) {
  const themeId = event?.theme || DEFAULT_THEME_ID;
  const allowed = getPdfTemplatesForTheme(themeId);
  const selected = event?.pdfTemplate ? TEMPLATE_MAP.get(event.pdfTemplate) : null;
  if (selected && allowed.some((t) => t.id === selected.id)) {
    return selected;
  }
  return allowed[0];
}
