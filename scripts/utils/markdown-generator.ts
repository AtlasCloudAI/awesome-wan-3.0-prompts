import { type PromptRecord, type SortedPromptData } from "./cms-client.js";
import { SUPPORTED_LANGUAGES, t } from "./i18n.js";

const REPO = "awesome-wan-3.0-prompts";
const REPO_URL = "https://github.com/AtlasCloudAI/awesome-wan-3.0-prompts";
const UTM = `?utm_source=github&utm_campaign=${REPO}`;
const PROMPT_SUBMISSION_URL = `${REPO_URL}/issues/new?template=prompt.yml`;

function buildCategoryAnchor(index: number): string {
  return `category-${index + 1}`;
}

function buildLocalePrefix(locale: string): string {
  return locale === "en" ? "" : `/${locale}`;
}

function buildPromptLibraryUrl(locale: string): string {
  // Wan 3.0 目前没有 prompts-hub 页面,浏览入口先指向本仓 All Prompts,避免生成死链
  const file = locale === "en" ? "README.md" : `i18n/README_${locale}.md`;
  return `${REPO_URL}/blob/main/${file}#all-prompts`;
}

function buildAtlasHomepageUrl(): string {
  return `https://www.atlascloud.ai/${UTM}`;
}

function renderBadges(promptCount: number): string {
  return [
    "[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)",
    `[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)`,
    `[![GitHub stars](https://img.shields.io/github/stars/AtlasCloudAI/awesome-wan-3.0-prompts?style=social)](${REPO_URL})`,
    `[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](${REPO_URL}/pulls)`,
    `[![Prompts](https://img.shields.io/badge/prompts-${promptCount}%2B-blue.svg)](${REPO_URL})`,
  ].join("\n");
}

interface HomeCopy {
  languages: string;
  contents: string;
  howToUse: string;
  browse: string;
  adapt: string;
  generate: string;
  execution: string;
  executionIntro: string;
  executionMcp: string;
  executionCliRest: string;
  polling: string;
  modelDefaults: string;
  modelDefaultText: string;
  modelIntro: string;
  modelDescription: string;
  promptGuide: string;
  launchStatus: string;
  capabilityIntro: string;
  availability: string;
  referenceBinding: string;
  observableAction: string;
  spatialRelations: string;
  cameraCuts: string;
  visualStyle: string;
  audio: string;
  constraints: string;
  curation: string;
  curationText: string;
  officialCommunity: string;
  previewMeaning: string;
  faq: string;
  resources: string;
  development: string;
}

const homeCopyEn: HomeCopy = {
  languages: "Languages",
  contents: "Contents",
  howToUse: "How to use this repository",
  browse: "**Browse:** filter by category, open a real preview when available, and copy the prompt.",
  adapt: "**Adapt:** swap in your own subject, scene and on-screen text, re-point the `@Image N` slots at your own assets, and keep the shot timecodes — they are what makes a 30-second take hold together.",
  generate:
    "**Generate:** run it on the newest Wan generation your provider exposes (Atlas Cloud currently serves Wan 2.7), then iterate shot by shot when a beat lands wrong.",
  execution: "Generation modes in the official handbook",
  executionIntro:
    "Every prompt here is copied verbatim from the official handbook and paired with the official result clip, so you can see what the wording actually produced before you spend a generation.",
  executionMcp: "**Atlas MCP:** used when the user explicitly selects MCP and its generation tools are available.",
  executionCliRest: "**Atlas CLI / REST:** used for explicit terminal, script, CI, or batch workflows.",
  polling:
    "All asynchronous jobs are polled every 2 seconds using the same prediction ID. A timeout or delayed output is not permission to submit a duplicate paid generation.",
  modelDefaults: "Model defaults",
  modelDefaultText:
    "**Prompts:** copied verbatim from the official Wan 3.0 creator handbook (Chinese original kept in the zh README). **Previews:** the handbook's own result clips, re-hosted on Atlas CDN.",
  modelIntro: "What is Wan 3.0?",
  modelDescription:
    "Wan 3.0 is the latest generation of Alibaba's Tongyi Wanxiang (Wan) video model. Its official creator handbook leads with five capabilities: native 30-second generation, omni creation, pixel-level consistency, immersive audio-visual output where picture and sound are generated together, and precise video editing.",
  promptGuide: "Wan 3.0 prompt guide",
  launchStatus:
    "**Availability:** Wan 3.0 endpoints are not on Atlas Cloud yet. The newest Wan generation available there is Wan 2.7 — [text-to-video](https://www.atlascloud.ai/models/alibaba/wan-2.7/text-to-video), [image-to-video](https://www.atlascloud.ai/models/alibaba/wan-2.7/image-to-video), [reference-to-video](https://www.atlascloud.ai/models/alibaba/wan-2.7/reference-to-video) and [video-edit](https://www.atlascloud.ai/models/alibaba/wan-2.7/video-edit). These prompts still transfer, but native 30-second takes and the 20-asset reference mode are 3.0 features: shorten the shot list for 2.7.",
  capabilityIntro:
    "**From the official handbook:** native 30-second duration plus a smart-duration mode; an omni reference mode that accepts up to 20 assets across images, video, audio, documents and webpages; subject reference, temporal video reference, audio reference, file/webpage reference, video editing and video extension as sub-modes; a first/last-frame mode; and pixel-level subject consistency with synchronized dialogue and sound effects. The official cases in this repo run 9 to 30 seconds in 16:9, 9:16 and ultra-wide framings.",
  availability:
    "**Availability note:** duration, reference limits and editing controls differ per provider and per Wan generation — check the model page before a billable run.",
  referenceBinding: "**Reference binding:** state what each image, video, or audio reference controls.",
  observableAction: "**Observable action:** describe visible events in temporal order, including reactions and state changes.",
  spatialRelations: "**Spatial relationships:** say where subjects, objects, and the camera are in relation to each other.",
  cameraCuts: "**Camera and cuts:** specify framing, movement, cut order, match actions, and occlusions only where they matter.",
  visualStyle: "**Visual style:** define lighting, palette, texture, atmosphere, and pace.",
  audio: "**Audio:** define dialogue, ambience, sound effects, or music when the selected model supports them.",
  constraints: "**Constraints:** preserve only the identities, product details, scene traits, and exclusions that are essential.",
  curation: "Curation and provenance",
  curationText:
    "Every prompt record keeps its category, source platform, author, source link, input references, and preview video when available. Prompt text remains unchanged during README generation.",
  officialCommunity:
    "The `official` and `community` labels describe where a prompt came from; they are not a guarantee that every prompt has been independently benchmarked across every provider or model version.",
  previewMeaning:
    "A preview demonstrates one observed output under its original setup. Results can change with model version, provider parameters, references, aspect ratio, seed, and moderation.",
  faq: "Frequently asked questions",
  resources: "Resources",
  development: "Repository development",
};

const homeCopyZh: HomeCopy = {
  ...homeCopyEn,
  languages: "语言",
  contents: "目录",
  howToUse: "如何使用这个仓库",
  browse: "**浏览：** 按分类查找提示词；有真实预览时先看预览，再复制提示词。",
  adapt: "**改写：** 换掉主体、场景和字幕，把 `@图片N` 指向你自己的素材；镜头时间码尽量保留——30 秒长镜头能立住,靠的就是它。",
  generate:
    "**生成：** 用你的服务商所提供的最新一代 Wan 跑（Atlas Cloud 目前提供 Wan 2.7），哪一拍不对就按镜头逐段改。",
  execution: "官方手册里的生成模式",
  executionMcp: "**Atlas MCP：** 只有用户明确选择 MCP，且当前客户端暴露生成工具时才使用。",
  executionCliRest: "**Atlas CLI / REST：** 用于用户明确选择的终端、脚本、CI 或批量任务。",
  polling:
    "所有异步任务都使用同一个 prediction ID 每 2 秒轮询一次。超时或暂时没有输出，不代表可以重复提交付费生成任务。",
  modelDefaults: "默认模型",
  modelDefaultText:
    "**提示词：** 原封不动取自 Wan 3.0 官方创作者手册（中文原文保留在中文 README 里）。**预览：** 手册自带的成片，转存到 Atlas CDN。",
  modelIntro: "Wan 3.0 是什么？",
  modelDescription:
    "Wan 3.0 是阿里通义万相视频模型的最新一代。官方创作者手册把它的能力概括为五条:原生 30 秒时长、全能创作、像素级一致性保持、沉浸式视听体验(画面与声音同生)、精准视频编辑。",
  promptGuide: "Wan 3.0 提示词指南",
  launchStatus:
    "**可用性：** Atlas Cloud 目前还没有 Wan 3.0 端点，可用的最新一代是 Wan 2.7——[文生视频](https://www.atlascloud.ai/models/alibaba/wan-2.7/text-to-video)、[图生视频](https://www.atlascloud.ai/models/alibaba/wan-2.7/image-to-video)、[参考生视频](https://www.atlascloud.ai/models/alibaba/wan-2.7/reference-to-video)、[视频编辑](https://www.atlascloud.ai/models/alibaba/wan-2.7/video-edit)。这些提示词依然可以迁移使用，但原生 30 秒长镜头和 20 个素材的全能参考是 3.0 的能力，在 2.7 上要把镜头表缩短。",
  capabilityIntro:
    "**取自官方手册：** 原生 30 秒时长,另有智能时长;全能参考模式最高支持 20 个素材参考,图片、视频、音频、文档、网页全模态;子模式含图像/视频主体参考、视频时序参考、音频参考、文件/网页参考、视频编辑、视频延长;另有首尾帧模式;像素级一致性保持,台词与音效随画面同生。本仓收录的官方案例时长 9~30 秒,画幅覆盖 16:9、9:16 与超宽银幕。",
  referenceBinding: "**参考绑定：** 明确每张图片、每段视频或音频分别控制什么。",
  observableAction: "**可观察动作：** 按时间顺序写清画面中真正发生的事件、反应和状态变化。",
  spatialRelations: "**空间关系：** 写清主体、物体与镜头之间的位置和相对关系。",
  cameraCuts: "**镜头与剪辑：** 只在必要时指定景别、运镜、切镜顺序、动作匹配和遮挡转场。",
  visualStyle: "**视觉风格：** 定义光线、色彩、材质、氛围和节奏。",
  audio: "**音频：** 当所选模型支持时，定义对白、环境声、音效或音乐。",
  constraints: "**约束：** 只保留真正重要的人物身份、产品细节、场景特征和禁止项。",
  curation: "收录标准与来源说明",
  curationText:
    "每条提示词都会保留分类、来源平台、作者、原始链接、输入参考素材，以及可用时的预览视频。README 生成过程不会改写提示词正文。",
  officialCommunity:
    "`official` 和 `community` 标签表示提示词的来源性质，并不代表每条提示词都已经在所有服务商和模型版本上完成独立测试。",
  previewMeaning:
    "预览视频代表原始配置下的一次真实输出。模型版本、服务商参数、参考素材、画幅、seed 和内容审核变化，都可能导致不同结果。",
  faq: "常见问题",
  resources: "相关资源",
  development: "仓库开发",
};

const homeCopyZhTw: HomeCopy = {
  ...homeCopyZh,
  languages: "語言",
  contents: "目錄",
  howToUse: "如何使用這個倉庫",
  browse: "**瀏覽：** 按分類尋找提示詞；有真實預覽時先看預覽，再複製提示詞。",
  adapt: "**改寫：** 換掉主體、場景和字幕，把 `@圖片N` 指向你自己的素材；鏡頭時間碼盡量保留——30 秒長鏡頭能立住,靠的就是它。",
  generate:
    "**生成：** 用你的服務商所提供的最新一代 Wan 跑（Atlas Cloud 目前提供 Wan 2.7），哪一拍不對就按鏡頭逐段改。",
  execution: "官方手冊裡的生成模式",
  executionMcp: "**Atlas MCP：** 只有使用者明確選擇 MCP，且目前客戶端提供生成工具時才使用。",
  executionCliRest: "**Atlas CLI / REST：** 用於使用者明確選擇的終端機、腳本、CI 或批次任務。",
  polling:
    "所有非同步任務都使用同一個 prediction ID 每 2 秒輪詢一次。逾時或暫時沒有輸出，不代表可以重複提交付費生成任務。",
  modelDefaults: "預設模型",
  modelDefaultText:
    "**提示詞：** 原封不動取自 Wan 3.0 官方創作者手冊（中文原文保留在中文 README 裡）。**預覽：** 手冊自帶的成片，轉存到 Atlas CDN。",
  modelIntro: "Wan 3.0 是什麼？",
  modelDescription:
    "Wan 3.0 是阿里通義萬相影片模型的最新一代。官方創作者手冊把它的能力概括為五條:原生 30 秒時長、全能創作、像素級一致性保持、沉浸式視聽體驗(畫面與聲音同生)、精準影片編輯。",
  promptGuide: "Wan 3.0 提示詞指南",
  launchStatus:
    "**可用性：** Atlas Cloud 目前還沒有 Wan 3.0 端點，可用的最新一代是 Wan 2.7——[文生影片](https://www.atlascloud.ai/models/alibaba/wan-2.7/text-to-video)、[圖生影片](https://www.atlascloud.ai/models/alibaba/wan-2.7/image-to-video)、[參考生影片](https://www.atlascloud.ai/models/alibaba/wan-2.7/reference-to-video)、[影片編輯](https://www.atlascloud.ai/models/alibaba/wan-2.7/video-edit)。這些提示詞依然可以遷移使用，但原生 30 秒長鏡頭和 20 個素材的全能參考是 3.0 的能力，在 2.7 上要把鏡頭表縮短。",
  capabilityIntro:
    "**取自官方手冊：** 原生 30 秒時長,另有智慧時長;全能參考模式最高支援 20 個素材參考,圖片、影片、音訊、文件、網頁全模態;子模式含圖像/影片主體參考、影片時序參考、音訊參考、文件/網頁參考、影片編輯、影片延長;另有首尾幀模式;像素級一致性保持,台詞與音效隨畫面同生。本倉收錄的官方案例時長 9~30 秒,畫幅涵蓋 16:9、9:16 與超寬銀幕。",
  referenceBinding: "**參考綁定：** 明確每張圖片、每段影片或音訊分別控制什麼。",
  observableAction: "**可觀察動作：** 按時間順序寫清畫面中真正發生的事件、反應和狀態變化。",
  spatialRelations: "**空間關係：** 寫清主體、物體與鏡頭之間的位置和相對關係。",
  cameraCuts: "**鏡頭與剪輯：** 只在必要時指定景別、運鏡、切鏡順序、動作匹配和遮擋轉場。",
  visualStyle: "**視覺風格：** 定義光線、色彩、材質、氛圍和節奏。",
  audio: "**音訊：** 當所選模型支援時，定義對白、環境聲、音效或音樂。",
  constraints: "**約束：** 只保留真正重要的人物身分、產品細節、場景特徵和禁止項。",
  curation: "收錄標準與來源說明",
  curationText:
    "每條提示詞都會保留分類、來源平台、作者、原始連結、輸入參考素材，以及可用時的預覽影片。README 生成過程不會改寫提示詞正文。",
  officialCommunity:
    "`official` 和 `community` 標籤表示提示詞的來源性質，並不代表每條提示詞都已經在所有服務商和模型版本上完成獨立測試。",
  previewMeaning:
    "預覽影片代表原始設定下的一次真實輸出。模型版本、服務商參數、參考素材、畫幅、seed 和內容審核變化，都可能導致不同結果。",
  faq: "常見問題",
  resources: "相關資源",
  development: "倉庫開發",
};

function getHomeCopy(locale: string): HomeCopy {
  if (locale === "zh") return homeCopyZh;
  if (locale === "zh-TW") return homeCopyZhTw;
  return homeCopyEn;
}

function renderHeading(id: string, heading: string): string {
  return [`<a id="${id}"></a>`, "", `## ${heading}`, ""].join("\n");
}

function renderLanguageNavigation(currentLocale: string): string {
  const badges = SUPPORTED_LANGUAGES.map((lang) => {
    const isCurrent = lang.code === currentLocale;
    const color = isCurrent ? "brightgreen" : "lightgrey";
    const text = isCurrent ? t("current", currentLocale) : t("view", currentLocale);
    return `[![${lang.name}](https://img.shields.io/badge/${encodeURIComponent(lang.name)}-${encodeURIComponent(text)}-${color})](${REPO_URL}/blob/main/${lang.readmeFileName})`;
  }).join(" ");

  return `${badges}\n\n---\n`;
}

function renderQuickLinks(locale: string): string {
  const apiKeyUrl = `https://www.atlascloud.ai/console/api-keys${UTM}`;
  const labels =
    locale === "zh"
      ? ["浏览提示词", "提交提示词", "在 Atlas Cloud 生成", "获取 API Key"]
      : locale === "zh-TW"
        ? ["瀏覽提示詞", "提交提示詞", "在 Atlas Cloud 生成", "取得 API Key"]
        : ["Browse prompts", "Submit your prompt", "Generate with Atlas Cloud", "Get an API key"];

  return [
    `| [${labels[0]}](${buildPromptLibraryUrl(locale)}) | [${labels[1]}](${PROMPT_SUBMISSION_URL}) | [${labels[2]}](${buildAtlasHomepageUrl()}) | [${labels[3]}](${apiKeyUrl}) |`,
    "|---|---|---|---|",
    "",
    renderLanguageNavigation(locale),
  ].join("\n");
}


function renderHowToUse(locale: string): string {
  const copy = getHomeCopy(locale);
  return [
    renderHeading("how-to-use", `🚀 ${copy.howToUse}`),
    `1. ${copy.browse}`,
    `2. ${copy.adapt}`,
    `3. ${copy.generate}`,
    "",
  ].join("\n");
}

function renderExecution(locale: string): string {
  const copy = getHomeCopy(locale);
  const zh = locale === "zh" || locale === "zh-TW";
  const rows = zh
    ? [
        ["文生视频（原生 30 秒）", "1.1", "只给提示词;可在一次生成里写多镜头时间码"],
        ["全能参考模式", "3.1", "最高 20 个素材:图片、视频、音频、文档、网页,在提示词里用 @图片N 指派用途"],
        ["图像/视频主体参考", "3.1.1", "用素材锁定主体身份与外形"],
        ["视频时序参考", "3.1.2", "用参考片段驱动节奏与运动"],
        ["音频参考", "3.1.3", "用音频驱动口型与节奏"],
        ["文件/网页参考", "3.1.4", "文档或网页作为内容来源"],
        ["视频编辑 / 视频延长", "3.1.5 / 3.1.6", "指令式或参考式编辑;在已有片段后续写"],
        ["首尾帧模式", "3.2", "指定首帧和/或尾帧"],
      ]
    : [
        ["Text-to-video (native 30s)", "1.1", "Prompt only; multi-shot timecodes inside one generation"],
        ["Omni reference mode", "3.1", "Up to 20 assets — images, video, audio, documents, webpages — addressed as @Image N"],
        ["Subject reference (image/video)", "3.1.1", "Assets lock subject identity and appearance"],
        ["Temporal video reference", "3.1.2", "A reference clip drives pacing and motion"],
        ["Audio reference", "3.1.3", "Audio drives lip-sync and rhythm"],
        ["File / webpage reference", "3.1.4", "A document or URL as the content source"],
        ["Video editing / extension", "3.1.5 / 3.1.6", "Instruction- or reference-based edits; continue an existing clip"],
        ["First/last frame mode", "3.2", "Pin the first and/or last frame"],
      ];
  return [
    renderHeading("model-and-execution-defaults", `⚙️ ${zh ? "官方手册里的生成模式" : "Generation modes in the official handbook"}`),
    zh
      ? "先按手里的素材选模式,再写提示词——这是官方手册的第一步,也是最容易走错的一步。"
      : "Pick the mode from the assets you have, then write the prompt — that ordering is the first step in the official handbook and the easiest one to get wrong.",
    "",
    `| ${zh ? "模式" : "Mode"} | ${zh ? "手册章节" : "Handbook section"} | ${zh ? "输入" : "Inputs"} |`,
    "|---|---|---|",
    ...rows.map((r) => `| ${r[0]} | ${r[1]} | ${r[2]} |`),
    "",
    zh
      ? "**Atlas Cloud 现状:** 还没有 Wan 3.0 端点,可用的最新一代是 Wan 2.7(文生视频 / 图生视频 / 参考生视频 / 视频编辑)。原生 30 秒和 20 素材参考是 3.0 的能力,迁到 2.7 要相应缩短镜头表。"
      : "**On Atlas Cloud today:** no Wan 3.0 endpoints yet; the newest Wan generation available is Wan 2.7 (text-to-video / image-to-video / reference-to-video / video-edit). Native 30s takes and 20-asset reference are 3.0 features — shorten the shot list when porting to 2.7.",
    "",
    `**[→ ${zh ? "获取 Atlas Cloud API Key" : "Get an Atlas Cloud API key"}](https://www.atlascloud.ai/console/api-keys${UTM})**`,
    "",
  ].join("\n");
}

function renderMoreTools(locale: string): string {
  const copy = getHomeCopy(locale);
  const websiteLabel =
    locale === "zh" ? "Atlas Cloud 官网" : locale === "zh-TW" ? "Atlas Cloud 官方網站" : "Atlas Cloud official website";
  return [
    renderHeading("resources", `🔗 ${copy.resources}`),
    "",
    `- [${websiteLabel}](${buildAtlasHomepageUrl()})`,
    `- [Atlas Cloud Wan 2.7 text-to-video](https://www.atlascloud.ai${buildLocalePrefix(locale)}/models/alibaba/wan-2.7/text-to-video${UTM})`,
    `- [Atlas Cloud Wan 2.7 reference-to-video](https://www.atlascloud.ai${buildLocalePrefix(locale)}/models/alibaba/wan-2.7/reference-to-video${UTM})`,
    "- [Atlas MCP Server](https://github.com/AtlasCloudAI/mcp-server)",
    "- [Atlas CLI](https://github.com/AtlasCloudAI/cli)",
    `- [Atlas Cloud model catalog](https://www.atlascloud.ai/models${UTM})`,
    "- [Discord](https://discord.gg/MWmMr4q9es)",
    "",
  ].join("\n");
}

function renderContents(locale: string): string {
  const copy = getHomeCopy(locale);
  return [
    renderHeading("contents", `📖 ${copy.contents}`),
    `- [🤔 ${copy.modelIntro}](#model-overview)`,
    `- [🧩 ${copy.promptGuide}](#prompt-guide)`,
    `- [🚀 ${copy.howToUse}](#how-to-use)`,
    `- [⚙️ ${copy.execution}](#model-and-execution-defaults)`,
    `- [🔎 ${copy.curation}](#curation-and-provenance)`,
    `- [📊 ${t("stats", locale)}](#statistics)`,
    `- [🏷️ ${t("browseByCategory", locale)}](#browse-by-category)`,
    `- [📋 ${t("allPrompts", locale)}](#all-prompts)`,
    `- [🔥 ${t("featuredPrompts", locale)}](#featured-prompts)`,
    `- [❓ ${copy.faq}](#faq)`,
    `- [🔗 ${copy.resources}](#resources)`,
    `- [📄 ${t("license", locale)}](#license)`,
    "",
  ].join("\n");
}

function renderPrompt(prompt: PromptRecord, index: number, locale: string): string {
  const lines = [
    `### No. ${index + 1}: ${prompt.title}`,
    "",
    `- **${t("category", locale)}:** \`${prompt.category}\``,
    `- **${t("source", locale)}:** \`${prompt.source_platform}\``,
    `- **${t("author", locale)}:** ${prompt.author_name}`,
    `- **${t("language", locale)}:** \`${prompt.language}\``,
  ];

  if (prompt.video_url) {
    lines.push(`- **${t("video", locale)}:** [${t("view", locale)}](${prompt.video_url})`);
    lines.push("");
    lines.push(`<video src="${prompt.video_url}" controls muted playsinline width="720"></video>`);
  }

  const referenceImages = prompt.reference_images ?? [];
  const referenceVideos = prompt.reference_videos ?? [];
  if (referenceImages.length > 0 || prompt.reference_video || referenceVideos.length > 0) {
    // 官方手册常给同一条提示词多个成片。没有参考图时,这一块里全是"额外成片"而不是输入素材,
    // 沿用 Inputs 标签会把结果当成输入,标错来源。
    const onlyExtraResults = referenceImages.length === 0 && !prompt.reference_video;
    const zh = locale === "zh" || locale === "zh-TW";
    const label = onlyExtraResults
      ? zh
        ? locale === "zh-TW" ? "官方其他成片" : "官方其他成片"
        : "More official results"
      : zh
        ? locale === "zh-TW" ? "輸入素材" : "输入素材"
        : "Inputs";
    lines.push("");
    lines.push(`- **${label}:**`);
    lines.push("");
    if (referenceImages.length > 0) {
      lines.push("<p>");
      for (const image of referenceImages) {
        lines.push(`  <img src="${image}" width="180" referrerpolicy="no-referrer">`);
      }
      lines.push("</p>");
    }
    if (prompt.reference_video) {
      lines.push(`<video src="${prompt.reference_video}" controls muted width="360"></video>`);
    }
    for (const video of referenceVideos) {
      lines.push(`<video src="${video}" controls muted width="360"></video>`);
    }
  }

  lines.push(
    "",
    `#### ${t("description", locale)}`,
    "",
    prompt.description,
    "",
    `#### ${t("prompt", locale)}`,
    "",
    "```text",
    prompt.prompt,
    "```",
    ""
  );

  return lines.join("\n");
}

function renderModelOverview(locale: string): string {
  const copy = getHomeCopy(locale);
  return [
    renderHeading("model-overview", `🤔 ${copy.modelIntro}`),
    copy.modelDescription,
    "",
    copy.launchStatus,
    "",
    copy.capabilityIntro,
    "",
    copy.availability,
    "",
  ].join("\n");
}

function renderPromptGuide(locale: string): string {
  const copy = getHomeCopy(locale);
  return [
    renderHeading("prompt-guide", `🧩 ${copy.promptGuide}`),
    "",
    "1. " + copy.referenceBinding,
    "2. " + copy.observableAction,
    "3. " + copy.spatialRelations,
    "4. " + copy.cameraCuts,
    "5. " + copy.visualStyle,
    "6. " + copy.audio,
    "7. " + copy.constraints,
    "",
  ].join("\n");
}

function renderCuration(locale: string): string {
  const copy = getHomeCopy(locale);
  return [
    renderHeading("curation-and-provenance", `🔎 ${copy.curation}`),
    copy.curationText,
    "",
    "- " + copy.officialCommunity,
    "- " + copy.previewMeaning,
    "",
  ].join("\n");
}

function renderFaq(locale: string): string {
  const copy = getHomeCopy(locale);
  const zh = locale === "zh" || locale === "zh-TW";
  const items = zh
    ? [
        ["这些提示词能直接用吗?", "可以。中文是官方手册原文(照录未改),英文是译文;复制后按需替换主体、场景和字幕即可。每条旁边就是官方成片。"],
        ["需要上传参考素材吗?", "看模式:纯文生视频不需要;带 `@图片N` 的条目要按提示词里写明的用途上传对应素材。手册里的参考图原件没有随档发布,这类条目要自备素材。"],
        ["在哪里运行?", "Atlas Cloud 目前还没有 Wan 3.0 端点,可用的最新一代是 Wan 2.7(text-to-video / image-to-video / reference-to-video / video-edit)。30 秒长镜头和 20 素材参考属于 3.0,在 2.7 上要缩短镜头表。"],
        ["为什么有的条目挂了多个视频?", "官方手册里同一条提示词给了多个成片示例,本仓如实保留,第一个作为主预览。"],
      ]
    : [
        ["Can I use these prompts as-is?", "Yes. The Chinese text is the official handbook wording, unmodified; English is a translation. Copy it and swap the subject, scene and on-screen text — the official result clip sits right next to it."],
        ["Do I need to upload reference assets?", "Depends on the mode: pure text-to-video needs none. Entries containing `@Image N` expect the assets described in the prompt. The handbook's own reference stills were not published with it, so bring your own for those."],
        ["Where do I run them?", "Atlas Cloud has no Wan 3.0 endpoints yet; the newest Wan generation there is Wan 2.7 (text-to-video / image-to-video / reference-to-video / video-edit). 30-second takes and 20-asset reference are 3.0 features — shorten the shot list on 2.7."],
        ["Why do some entries have several clips?", "The handbook shows more than one result for the same prompt. This repo keeps them all and uses the first as the main preview."],
      ];
  const lines = [renderHeading("faq", `❓ ${copy.faq}`)];
  for (const [question, answer] of items) {
    lines.push(`### ${question}`, "", answer, "");
  }
  return lines.join("\n");
}

export function generateMarkdown(data: SortedPromptData, locale: string): string {
  const now = new Date().toISOString().slice(0, 10);
  const copy = getHomeCopy(locale);
  const lines: string[] = [];
  const promptsByCategory = new Map<string, PromptRecord[]>();

  for (const prompt of data.all) {
    const categoryPrompts = promptsByCategory.get(prompt.category) || [];
    categoryPrompts.push(prompt);
    promptsByCategory.set(prompt.category, categoryPrompts);
  }

  lines.push(`# 🎬 ${t("title", locale)}`);
  lines.push("");
  lines.push(`> ${t("subtitle", locale)}`);
  lines.push("");
  lines.push(renderBadges(data.stats.total));
  lines.push("");
  lines.push(renderQuickLinks(locale));
  lines.push(renderContents(locale));
  lines.push(renderModelOverview(locale));
  lines.push(renderPromptGuide(locale));
  lines.push(renderHowToUse(locale));
  lines.push(renderExecution(locale));
  lines.push(renderCuration(locale));
  lines.push(renderHeading("statistics", `📊 ${t("stats", locale)}`));
  lines.push("");
  lines.push(`| ${t("metric", locale)} | ${t("count", locale)} |`);
  lines.push("|--------|-------|");
  lines.push(`| ${t("totalPrompts", locale)} | **${data.stats.total}** |`);
  lines.push(`| ${t("categories", locale)} | **${data.categoryCounts.length}** |`);
  lines.push(`| ${t("previewVideos", locale)} | **${data.stats.videos}** |`);
  lines.push(`| ${t("lastUpdated", locale)} | **${now}** |`);
  lines.push("");
  lines.push(renderHeading("browse-by-category", `🏷️ ${t("browseByCategory", locale)}`));
  lines.push("");

  data.categoryCounts.forEach((item, index) => {
    const anchor = buildCategoryAnchor(index);
    lines.push(`- [\`${item.category}\`](#${anchor}): **${item.count}**`);
  });

  lines.push("");
  lines.push(renderHeading("all-prompts", `📋 ${t("allPrompts", locale)}`));
  lines.push("");

  data.categoryCounts.forEach((item, index) => {
    const anchor = buildCategoryAnchor(index);
    const prompts = promptsByCategory.get(item.category) || [];
    lines.push(`<a id="${anchor}"></a>`);
    lines.push("");
    lines.push(`### ${item.category} (${prompts.length})`);
    lines.push("");
    prompts.forEach((prompt, promptIndex) => lines.push(renderPrompt(prompt, promptIndex, locale)));
  });

  lines.push(renderHeading("featured-prompts", `🔥 ${t("featuredPrompts", locale)}`));
  data.featured.forEach((prompt, index) => lines.push(renderPrompt(prompt, index, locale)));
  lines.push(renderFaq(locale));
  lines.push(`<details><summary>${copy.development}</summary>`);
  lines.push("");
  lines.push("```bash");
  lines.push("npm ci");
  lines.push("npm run generate");
  lines.push("npx tsc --noEmit");
  lines.push("```");
  lines.push("");
  lines.push("</details>");
  lines.push("");
  lines.push(renderMoreTools(locale));
  lines.push(renderHeading("license", `📄 ${t("license", locale)}`));
  lines.push("");
  lines.push("[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)");
  lines.push("");
  lines.push(`> ${t("copyright", locale)}`);
  lines.push("");
  lines.push(`> ${t("autoGenerated", locale)} ${now}.`);
  lines.push("");

  return lines.join("\n");
}
