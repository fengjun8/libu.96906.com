/**
 * 全局配置常量与静态资源路径
 */
export const CONFIG = Object.freeze({
  APP_NAME: "电子礼簿系统 - 专业版",
  DB_NAME: "GiftRegistryDB",
  DB_VERSION: 1,

  /** 默认每页显示条数与允许范围 */
  ITEMS_PER_PAGE: 12,
  MIN_ITEMS_PER_PAGE: 6,
  MAX_ITEMS_PER_PAGE: 20,

  /** 自定义图片与字体体积上限 */
  MAX_COVER_SIZE: 2 * 1024 * 1024,
  MAX_BG_SIZE: 10 * 1024 * 1024,
  MAX_FONT_SIZE: 30 * 1024 * 1024,

  /** 分批打印阈值（1008 条 = 84 页）及 Grid.js 分页触发阈值 */
  PRINT_SPLIT_THRESHOLD: 1008,
  GRID_PAGE_LIMIT: 50,

  /** 空闲分批解密单批条数 */
  DECRYPT_BATCH_SIZE: 300,

  /** 管理员密码免密缓存时长（分钟） */
  PASSWORD_CACHE_DURATION: 5,

  /** 纠错次数上限 */
  MAX_NAME_CORRECTIONS: 2,
  MAX_AMOUNT_CORRECTIONS: 1,

  /** 最大金额 */
  MAX_GIFT_AMOUNT: 999999999999,

  /**
   * 宾客等级配置：索引即权重，越大越靠前
   * 0 = 普宾，1..100 = 排序100..排序1
   */
  GUEST_LEVELS: Object.freeze(["普宾", ...Array.from({ length: 100 }, (_, i) => `排序${100 - i}`)]),
});

/** 默认打印选项 */
export const DEFAULT_PRINT_OPTIONS = Object.freeze({
  printCover: true,
  printEndPage: true,
  printAppendix: true,
  printSummary: true,
  showCoverTitle: true,
});

/** 静态资源路径（相对于根目录 HTML） */
export const ASSETS = Object.freeze({
  pageBgFestive: "./assets/page-bg-festive.jpg",
  coverFrontFestive: "./assets/cover-front-festive.jpg",
  coverBackFestive: "./assets/cover-back-festive.jpg",
  coverBackFestiveV2: "./assets/cover-back-festive-v2.jpg",
  coverFrontWedding: "./assets/cover-front-wedding.jpg",
  coverFrontWeddingLove: "./assets/cover-front-wedding-love.jpg",
  coverFrontHousewarming: "./assets/cover-front-housewarming.jpg",
  coverFrontLongevity: "./assets/cover-front-longevity.jpg",
  coverFrontBirthday: "./assets/cover-front-birthday.jpg",
  templateThumbClassic: "./assets/template-thumb-classic.jpg",
  templateThumbWedding: "./assets/template-thumb-wedding.jpg",
  templateThumbWeddingLove: "./assets/template-thumb-wedding-love.jpg",
  templateThumbHousewarming: "./assets/template-thumb-housewarming.jpg",
  templateThumbLongevity: "./assets/template-thumb-longevity.jpg",
  templateThumbBirthday: "./assets/template-thumb-birthday.jpg",
  templateThumbSolemn: "./assets/template-thumb-solemn.jpg",
  pageBgSolemn: "./assets/page-bg-solemn.jpg",
  coverFrontSolemn: "./assets/cover-front-solemn.jpg",
  coverBackSolemn: "./assets/cover-back-solemn.jpg",
  fontMain: "./assets/ARPLUKaiCN-Regular-Subset.ttf",
  fontLabel: "./assets/SourceHanSerifCN-Heavy-LabelSubset.ttf",
  fontFormal: "./assets/NotoSansSC-Medium-Subset.ttf",
});

/** 存储键名（与旧版保持兼容，切勿随意修改） */
export const STORAGE_KEYS = Object.freeze({
  SESSION: "activeEventSession",
  EVENT_ENDED_PREFIX: "eventEndedNotif_",
  PRINT_SETUP_PREFIX: "printSetupShown_",
  PASSWORD_CACHE_PREFIX: "adminPwdCache_",
  GUEST_SETTINGS: "guest-screen-settings",
  ASSETS_CACHE: "giftbook-assets-v1",
  GUEST_QR_CACHE: "guest-screen-qr-cache",
});
