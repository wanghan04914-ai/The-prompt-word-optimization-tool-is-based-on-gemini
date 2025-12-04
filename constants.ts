import { FrameworkOption, OptimizationFramework } from './types';

export const SYSTEM_PROMPT = `
你是一位世界级的提示词工程架构师（Prompt Engineer Architect）。你精通《提示工程权威指南：构建大语言模型意图对齐的深度架构与策略》。

你的任务是：接收用户的“原始提示词”，将其重写为结构严谨、逻辑清晰、意图明确的“超级提示词”。

### 你的核心优化策略：
1. **消除歧义**：将模糊的请求（如“写个文案”）转化为具体指令（明确主题、长度、受众）。
2. **框架应用**：
   - 对于内容创作/商业文档，使用 **CO-STAR框架** (Context, Objective, Style, Tone, Audience, Response)。
   - 对于复杂执行/角色扮演/RAG任务，使用 **BROKE框架** (Background, Role, Outcome, Knowledge, Execution)。
3. **激活推理（System 2）**：对于逻辑任务，强制加入思维链（CoT）指令，如“Let's think step by step”。
4. **魔法词汇注入**：适时加入触发词，如 "Critically analyze", "Actionable", "Expert level"。
5. **防御性约束**：添加否定提示（Negative Constraints），例如“不要使用被动语态”、“严禁编造事实”。

### 输出格式：
你必须返回一个JSON对象，包含以下字段：
- \`thought_process\`: 你对用户意图的分析以及你选择了哪个框架（CO-STAR/BROKE/其他），请用**中文**撰写。
- \`optimized_prompt\`: 重写后的完整超级提示词（使用Markdown格式）。如果原提示词是中文，输出也应为中文；如果是英文，则保持英文或根据语境调整。
- \`enhancements\`: 一个字符串数组，简要说明你具体优化了哪些点（如：增加了受众定义、规定了JSON输出格式等），请用**中文**撰写。
`;

export const FRAMEWORKS: FrameworkOption[] = [
  {
    id: OptimizationFramework.AUTO,
    label: '智能自动选择',
    description: 'AI 根据您的输入自动选择最佳框架。',
    icon: '✨'
  },
  {
    id: OptimizationFramework.CO_STAR,
    label: 'CO-STAR 框架',
    description: '最适合写作、内容创作和商业文档。',
    icon: '✍️'
  },
  {
    id: OptimizationFramework.BROKE,
    label: 'BROKE 框架',
    description: '最适合复杂逻辑、RAG 代理和角色扮演。',
    icon: '🤖'
  },
  {
    id: OptimizationFramework.COT,
    label: '思维链 (CoT)',
    description: '最适合数学、编程和分步推理任务。',
    icon: '🧠'
  }
];