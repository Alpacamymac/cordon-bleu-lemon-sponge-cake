# 藍帶檸檬海綿蛋糕挑戰賽 — 法式水彩繪本風 UI 升級設計規格

**日期**：2026-12-18  
**方案**：方案 A（統一畫風法式水彩繪本插圖 + 精裝食譜書紙質 UI + 輕量 HTML5 `<canvas>` 動態粒子氛圍層）

## 1. 視覺語言與設計系統
- **主題調性**：巴黎藍帶精裝甜點食譜書 × 手作水彩繪本烘焙桌（French Patisserie Storybook）。
- **核心色票**：
  - 暖水彩底紙：`#F9F4E8`（背景桌面）、`#FFFDF7`（書頁卡片）、`#F3EBD8`（內嵌筆記紙）
  - 藍帶普魯士深藍：`#14213D` / `#1D3557`（導覽書脊、主廚徽章、強調按鈕）
  - 檸檬香草金：`#E9C44C` / `#D4A537` / `#F6E39C`（雙線燙金邊框、強調標記）
  - 焦糖肉桂棕：`#A65A2E` / `#7C3F1E`（烘烤點綴、細部線條）
- **字體層次**：`Noto Serif TC`（繁中標題）+ `Cormorant Garamond`（優雅法文斜體副標）+ `Nunito`（清晰易讀數據與內文）。
- **材質與裝幀**：輕量內聯 SVG `feTurbulence` 水彩紙肌理、法式雙線燙金邊框（`.storybook-card`）、四角古典飾點、藍帶蠟封章樣式徽章。

## 2. 專屬水彩插圖資源（`public/assets/images/`）
統一美術指導：*Delicate French patisserie watercolor storybook illustration, transparent soft watercolor washes, fine warm sepia colored-pencil linework, pure warm cream white paper background `#FFFDF7`, no text, no watermark, centered isolated subject with airy breathing room.*

- **主視覺**：`hero-lemon-cake.webp`
- **6 大結局**（依 `AGENTS.md` §10 命名）：
  - `ending-perfect.webp`
  - `ending-piggy.webp`
  - `ending-cracked.webp`
  - `ending-darkEdges.webp`
  - `ending-denseDry.webp`
  - `ending-uneven.webp`
- **7 大核心食材**：
  - `ingredient-butter.webp`
  - `ingredient-eggs.webp`
  - `ingredient-sugar.webp`
  - `ingredient-lemonZest.webp`
  - `ingredient-lemonJuice.webp`
  - `ingredient-flour.webp`
  - `ingredient-bakingPowder.webp`

## 3. 新增元件與介面契約
- `src/components/illustrations/IngredientIllustration.tsx`：顯示對應食材水彩圖（採 `mix-blend-multiply` 融入紙面），載入失敗自動降級為既有圖示。
- `src/components/illustrations/EndingIllustration.tsx`：裱框水彩結局畫作，載入失敗自動降級回 `EndingCakeSvg.tsx`，並整合對應結局的 `<StorybookCanvasFx />`。
- `src/components/illustrations/StorybookCanvasFx.tsx`：純原生 HTML5 `<canvas>` 2D 粒子與氛圍元件（支援 `devicePixelRatio`、`ResizeObserver` 與 `requestAnimationFrame` 安全清理），提供 6 種模式：`butter-shimmer`、`batter-swirl`、`flour-sift`、`oven-steam`、`celebration-gold`、`burnt-smoke`。

## 4. 全站元件改造範圍與保護規則
- 更新 `index.html`、`tailwind.config.js`、`src/index.css`、`src/App.tsx`。
- 升級共用元件：`TopNavbar.tsx`、`RecipeModal.tsx`、`ChefTipBox.tsx`。
- 升級四大階段：`RecipeIntroStage.tsx`（維持無劇透原則）、`WeighingStage.tsx`、`MixingBakingStage.tsx`、`ResultStage.tsx`。
- 升級五個小遊戲與碗視覺：`ButterMeltGame.tsx`、`EggWhiskGame.tsx`、`FlourSiftFoldGame.tsx`、`PanLevelingGame.tsx`、`OvenControlGame.tsx`、`BowlVisualSvg.tsx`。
- 嚴格保留：頂部與底部 Demo 輔助選單、所有 `sfx` 音效與容錯機制、繁體中文文案、TypeScript 零錯誤編譯。
