// magpie Agent 插件：让 atelier 在 magpie 的 Agent 页里像内置 Agent 一样可选模型。
//
// 不是供应商插件：它不替 magpie 转发请求，只是把 atelier 接到 magpie 网关——
// 选中 magpie 的模型时，magpie 会：
//   1. 把模型 id 写进 ~/.atelier-magpie.toml 的 model 键（magpie 的接入状态）；
//   2. 在用户的 shell profile（zsh/bass/fish/PowerShell）里放一个 atelier() 函数；
//   3. 通过这个函数启动时注入 OPENAI_BASE_URL / OPENAI_API_KEY，并在参数前加 --model <id>。
// atelier CLI 的全局 --model 会同时选 default provider，环境变量里的网关地址与密钥
// 正是 default provider 的来源；切回 atelier 自己的模型或关闭开关时，magpie 会把函数移除。

export const agent = {
  id: "atelier",
  name: "Atelier",
  bin: "atelier",
  // 仅作 magpie 的接入状态文件：atelier 本体不读它，模型由 --model 在启动时传入
  config: "~/.atelier-magpie.toml",
  model: "model",
  ua: ["atelier"],
  website: "https://github.com/atelier-cj/atelier",
  description: "The embeddable Agent harness in Cangjie: interactive TUI, one-shot runs, ACP and A2A servers, MCP tools.",
  descriptions: {
    "zh": "纯仓颉编写的可嵌入 Agent Harness：交互 TUI、单次运行、ACP / A2A 协议与 MCP 工具。",
  },
  launch: {
    env: {
      OPENAI_BASE_URL: "{v1}",
      OPENAI_API_KEY: "{key}",
    },
    model: "--model",
  },
}
