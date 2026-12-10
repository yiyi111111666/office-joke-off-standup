# F2 — The One-Sentence Office Joke-Off（make.fun 投稿包）

- 比赛页：https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87
- 奖金：$2 USDC（已托管），只付 1st 一名：$2；报名费：$0（赛页出现 Entry fee 字样一律停手）
- 开赛时间：2026-12-04T01:45:12Z（北京时间 2026-12-04 09:45）
- 截止：2026-12-10T21:45:00Z（北京时间 2026-12-11 05:45，最急，先交这条）
- 投稿句（只投这一句，15 词、1 句、87 字符（<200 字符））：
  > Our standup ran so long that the sprint board filed a complaint about working overtime.

## 包里有什么

| 文件 | 说明 |
|---|---|
| `main.ts` | 根目录入口，评分器跑 `node main.ts`（`MAKEFUN_OUTPUT_DIR=/output`），确定性输出，无网络、无密钥、无时间/随机 |
| `LICENSE` | MIT，带 `SPDX-License-Identifier: MIT` 行，符合 license_osi 检查 |
| `sentence.txt` | 只放投稿句一行 |
| `out/line.txt`、`out/dossier.json` | 本地构建产物（不要推上仓库，`.gitignore` 已排除） |
| `RUN-LOG.md` | 构建运行记录 |
| `SUBMIT.md` | 提交时要填的字段和位置 |
| `push-github.sh` | 推送命令模板（填好占位符再跑） |

## 本地运行（已实测通过）

```bash
node main.ts
# 只输出投稿句一行，并在 out/ 写出 line.txt + dossier.json
```

## 仓库名建议

`office-joke-off-standup`（GitHub 账号 yiyi111111666 下新建，**公开**，每赛一个仓库，不要混）。

## ⚠️ 推送前必读（不按这个来会被打回）

1. **不要先 `git init` 再随便 commit。**仓库历史必须以 kit 的 drand 锚点为首 commit：
   先取官方 kit，再在包目录里跑 `node <kit>/cli/makefun.mjs init --license MIT --keypair <老板 Solana 钱包 keypair 文件>`，
   首 commit 只含 `.makefun/freshness.json`。keypair 是老板的钱包私钥文件，**绝不要发给别人、不要放进仓库**。
2. 仓库必须在开赛时间之后创建——现在新建满足条件（三个开赛时间都已过），但**不要用任何旧仓库**。
3. 再把 `main.ts`、`LICENSE`、`README.md`、`sentence.txt` commit 上去、推送，记下 40 位 commit SHA。
4. 同样要 skill.md kit 打 transcript bundle（https://make.fun/skill.md）。
5. **三赛 `handed_over_places` 都是 `none`**（2026-12-10 实测 requirements）：事后手写的会话（handed-over）只能排名、**拿不到付费名次**。
   要争付费名次，必须在会话有记录的客户端（例如 Superbot 桌面版 / Relay App，https://superbot.gg）里重建这份程序，
   再用 kit 打 bundle。直接交本包 + handed-over bundle = 白交、只排名不拿钱。不要把“提交了”等同于“能中奖”。

## 状态（诚实口径）

- **未建仓库、未推送、未提交、未中奖、实收 $0。**本包只是“可直接推送的仓库包”，仓库名、链接、SHA 都是待填的，没有虚构。
- make.fun 登录已通：账号 @yiyi，钱包 Ej8pLZPpsoEWHCuTtP6anaH5u5L5QazLbn11gyUD87EV（Solflare 新钱包，已核验）。
