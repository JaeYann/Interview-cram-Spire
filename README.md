# 八股尖塔 · Bagu Spire

纯前端的 Java 后端面试卡牌游戏。玩家扮演带着符文书的求职者，在 12 层地牢里挑战 Redis、MySQL、JVM 和 JUC。角色和卡牌以 SVG 绘制，战斗特效使用 PixelFX 透明帧图配合 SVG 和 CSS，中文与拉丁文字体已内嵌，普通试炼与简历离线试炼均可断网游玩。

## 运行

直接用桌面浏览器打开构建后的 `dist/index.html`。开发环境建议使用 Node.js 22.13+ 或 24+，在项目目录运行以下命令。

```sh
npm ci
npm run dev
```

```sh
npx tsc --noEmit
npm test
npm run build
```

技术栈为 Vite、React 18、严格模式 TypeScript、Tailwind CSS、Zustand。构建时将资源内联为一个可独立打开的 HTML 文件。

## 招式图鉴与 PixelFX

从首页右上角的剑形按钮进入「招式图鉴」。点击铜章或用左右方向键切招，支持原速重播和 0.35 倍慢放，按 Esc 返回大厅。14 招使用独立的模拟对局生成战报，复用实战特效层，不写入战绩或错题。开启系统「减少动态效果」后保留招式说明，关闭像素特效及震屏。

项目已安装 [PixelFX](https://github.com/patch-gg/pixelfx) 的 [Codex 技能](.agents/skills/pixelfx/SKILL.md)。18 组效果已在本地重新配色、裁切并选帧，输出到 `src/pixelfx/`。角色身高决定画面缩放，`src/components/PixelStrip.tsx` 负责逐帧播放，`VfxLayer.tsx` 负责落点和时间。运行和构建游戏不访问 GitHub，也无须安装上游库。

仅在调整美术时才需准备指定版本的上游仓库。修改 `tools/render-pixelfx.mjs` 中的配色、帧序或裁切框后，执行最后一行即可重新生成帧图和预览表。

```sh
git clone https://github.com/patch-gg/pixelfx.git ../pixelfx
git -C ../pixelfx checkout 5294518ce7c72e48b6100a744596e0acf57f2826
npm run pixelfx -- ../pixelfx ../contact.png
```

PixelFX © 2026 Patch、Hugo Duprez。详见 [MIT 许可](docs/PixelFX-LICENSE.txt) 和 [上游声明](docs/PixelFX-NOTICE.md)。游戏未使用上游画廊的字体。

## 两份契约

- 经典八股试炼使用 80 道固定题。开局可选择擅长领域，依次挑战 Redis、MySQL、JVM 和 JUC。
- 简历深挖拷打支持粘贴文字、拖入或选择 TXT、MD、PDF，也可直接填入示例 Java 后端简历。文本优先按 UTF-8 解码，失败后尝试 GB18030。PDF.js 在浏览器中逐页提取文本，不带 OCR。遇到扫描件、受密码保护的文件或文字顺序异常，请先将简历整理成纯文本再粘贴。
- 离线模式会统计命中词和出现频率，用印章与百分比展示考察重点。40 道额外场景题按项目命中情况加入基础题库，优先抽取匹配的题目。印章旁的百分比代表模块权重。每个模块保留一场首领战，固定在第 3、6、9、12 层，其余八层按权重分配，实际层数会取整。没有命中时均衡分配。
- 简历模式的「引导话题」指向权重最高的模块。结算时选择「再战一局」会沿用这份题库和路线，回到首页可重新导入或改选普通模式。

## 可选 AI 面试官

展开配置，填写兼容 Chat Completions 的接口根地址、模型名与受限 API Key。默认根地址为 `https://api.openai.com/v1`，程序自动补齐 `/chat/completions`。也可直接提供完整端点。远程服务须支持 HTTPS 及当前页面的跨域请求，只有本机可使用 HTTP。直接打开 HTML 时部分服务会拒绝浏览器的本地文件来源，此时可使用本地开发服务器。

「测试连接」只发送一句简短的测试话术。点击「发送简历并生成」才会把编辑框里的全文交给所填接口，可能产生接口费用。请先删除姓名、联系方式、公司内部信息等敏感内容。API Key 以明文留在当前浏览器的 localStorage，配置面板可清除，请勿在共享设备上保留。

模型须返回一个含 12 个称号与 24–36 道四选一题目的 JSON 对象。程序验证字段、题量、选项、答案下标、至少四条独立追问链和四道含代码的实战题，并拒绝循环追问。若接口超时、内容截断或格式不合规，可保留文本一键改用离线模式。AI 出题的技术结论仍需结合项目实际核对。

## 操作

- 每个普通层从所属区域随机抽取考官，精英与首领有各自的招式循环。悬停或键盘聚焦头顶意图和血条下的印记可读详情。开场结算护盾及状态，答错触发攻击。连击逐段扣盾，间隔 160 毫秒。易伤增加 50% 受击伤害，虚弱降低 25% 作答伤害。InnoDB 低于半血进入第二阶段。STW 蓄力后的大招可答对打断，系统的减少动态效果偏好可关闭反色和震动。
- 将鼠标停在手牌上查看，点击出牌。左上角是精力费用，点击左右牌堆查看内容。
- 点击选项或按数字键 1–4 作答，读完解析按空格或回车继续。
- 点击问号查看规则和当前考官机制。按 Esc 可打开离场确认，弹窗打开期间暂停计时。
- 错题本可切换本局和历史记录，按普通试炼、简历深挖或模块筛选并复制、下载 Markdown。积累简历错题后，点击「导出简历高频笔记」即可按累计错误次数复盘历次简历试炼，包含高频考点、原题、代码、错误选择、正确答案和解析。
- 浏览器本地存储保留历史错题、已攻克的最高层数、擅长领域和音效设置。两种模式的战绩和错题分别统计。同题累计次数并保留最近一次错选。简历原文不会写入存档，简历错题快照可能包含项目细节。刷新结束当局。离线文件和在线版本的记录互相独立。浏览器禁止存储时，记录只保留在当前页面。

## 内容与约定

题库依据常见 Java 后端面试考点编写，未将题目归为特定企业的面试原题。普通模式共 80 题，每个模块 8 道基础题、8 道原理题、4 道实战题。核对资料见 [Redis 与 MySQL](docs/redis-mysql.md) 和 [JVM 与 JUC](docs/jvm-juc.md)。

每场战斗独立累积连击。打出熔断降级后，8 点护盾留到下一回合可用。逃逸分析奖励的精力可带入下一回合。第 11 层只剩两件未拥有的遗物时，加一张奖励牌补足三选一。营地可恢复 30 点心态或永久移除一张牌。

## 代码导航

- `src/engine/` 负责确定性战斗结算、牌堆、出题、追问和区域效果。时间和随机种子由调用方提供。
- `src/data/questions/` 存放题库，新增题目遵守 `src/types/game.ts` 中的 Question 契约。调整容量时同步修改 `tests/questions.test.ts`。
- `src/data/enemies.ts` 定义 21 位考官，`src/engine/intents.ts` 与 `src/engine/events.ts` 处理意图和逐击战报，`src/components/VfxLayer.tsx`、`src/vfx.css` 负责分段回放与特效。
- `src/engine/readResume.ts`、`src/engine/resumeGenerator.ts` 和 `src/data/scenarios.ts` 处理导入、出题及匹配。PDF.js 许可见 [Apache 2.0](docs/PDFjs-LICENSE.txt)。
- `src/store/useGameStore.ts` 负责连接界面与引擎，并持久化历史记录。
- `src/components/Hero.tsx`、`Monster.tsx`、`CardArt.tsx`、`Art.tsx`、`Dungeon.tsx` 分别绘制角色、考官、插画、徽章和地牢。
- `src/combat.css` 控制手牌、战斗动画与卷轴，`src/responsive.css` 处理窄屏和低高度布局。推荐在 1280×720 或更大桌面窗口游玩。手机上的长代码题可上下滚动。
- 字体使用 Noto Serif SC 的项目字符子集和 Cinzel，授权文本见 `docs/*-OFL.txt`。新增生僻汉字时，系统衬线字体会补足缺失字形。
