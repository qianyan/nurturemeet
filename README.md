# NurtureMeet

> 幼师 AI 助手 - 帮助幼师整理和发送孩童照片、发送孩童观察叮嘱、回答父母问题

## 功能

- **照片整理** - 上传照片，AI 智能识别、分类并生成温馨配文
- **观察叮嘱** - 语音输入观察记录，AI 转录整理成结构化评语
- **家长问答** - FAQ 快捷查询，AI 生成个性化回复建议

## 技术栈

- **前端**: Next.js 14 + React + TypeScript + Tailwind CSS
- **AI**: OpenAI GPT-4.1 (多模态) + Whisper (语音)
- **UI**: 自定义组件 (基于 shadcn/ui 设计)
- **部署**: Vercel / Railway / 自托管

## 开发

```bash
# 安装依赖
bun install

# 复制环境变量
cp .env.example .env.local

# 编辑 .env.local，添加你的 OpenAI API Key
# OPENAI_API_KEY=your_key_here

# 启动开发服务器
bun run dev
```

访问 http://localhost:3000

## 部署

### Vercel

1. Fork 本项目
2. 在 [Vercel](https://vercel.com) 导入项目
3. 添加环境变量 `OPENAI_API_KEY`
4. 部署完成

### 其他平台

支持任何托管 Next.js 的平台，确保设置 `OPENAI_API_KEY` 环境变量。

## 使用建议

1. **照片整理** - 支持批量上传，建议一次上传 5-20 张照片
2. **观察叮嘱** - 使用语音输入更高效，支持最长 60 秒
3. **家长问答** - 将 `/qa` 页面添加到微信收藏，随时快速使用

## License

MIT
