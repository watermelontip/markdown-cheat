export interface CheatItem {
  syntax: string;
  description: string;
  example?: string;
  category: string;
}

export const categories = [
  { id: 'basic', name: '基础', icon: '📝' },
  { id: 'format', name: '格式', icon: '✨' },
  { id: 'list', name: '列表', icon: '📋' },
  { id: 'link', name: '链接', icon: '🔗' },
  { id: 'code', name: '代码', icon: '💻' },
  { id: 'table', name: '表格', icon: '📊' },
  { id: 'advanced', name: '高级', icon: '🚀' },
];

export const cheats: CheatItem[] = [
  // Basic
  { syntax: '# Heading 1', description: '一级标题', category: 'basic' },
  { syntax: '## Heading 2', description: '二级标题', category: 'basic' },
  { syntax: '### Heading 3', description: '三级标题', category: 'basic' },
  { syntax: '#### Heading 4', description: '四级标题', category: 'basic' },
  { syntax: 'Paragraph text', description: '普通段落', category: 'basic' },
  { syntax: 'Line 1\nLine 2', description: '换行（两个空格+回车）', category: 'basic' },
  { syntax: '---', description: '水平分割线', category: 'basic' },

  // Format
  { syntax: '**bold**', description: '粗体', example: '粗体', category: 'format' },
  { syntax: '*italic*', description: '斜体', example: '斜体', category: 'format' },
  { syntax: '***bold italic***', description: '粗斜体', example: '粗斜体', category: 'format' },
  { syntax: '~~strikethrough~~', description: '删除线', example: '删除线', category: 'format' },
  { syntax: '`inline code`', description: '行内代码', example: 'code', category: 'format' },
  { syntax: '> blockquote', description: '引用块', category: 'format' },

  // List
  { syntax: '- item 1\n- item 2', description: '无序列表', category: 'list' },
  { syntax: '1. item 1\n2. item 2', description: '有序列表', category: 'list' },
  { syntax: '- [ ] unchecked', description: '待办列表（未完成）', category: 'list' },
  { syntax: '- [x] checked', description: '待办列表（已完成）', category: 'list' },
  { syntax: '  - nested', description: '嵌套列表（缩进2空格）', category: 'list' },

  // Link
  { syntax: '[text](url)', description: '超链接', category: 'link' },
  { syntax: '[text](url "title")', description: '带标题的链接', category: 'link' },
  { syntax: '![alt](url)', description: '图片', category: 'link' },
  { syntax: '![alt](url "title")', description: '带标题的图片', category: 'link' },
  { syntax: '[ref]: url', description: '引用式链接', category: 'link' },

  // Code
  { syntax: '`code`', description: '行内代码', category: 'code' },
  { syntax: '```\ncode block\n```', description: '代码块', category: 'code' },
  { syntax: '```javascript\ncode\n```', description: '指定语言的代码块', category: 'code' },
  { syntax: '```python\nprint("hi")\n```', description: 'Python 代码块', category: 'code' },

  // Table
  { syntax: '| H1 | H2 |', description: '表头', category: 'table' },
  { syntax: '| --- | --- |', description: '分隔线', category: 'table' },
  { syntax: '| C1 | C2 |', description: '表格内容', category: 'table' },
  { syntax: '| :-- | :-: | --: |', description: '左/中/右对齐', category: 'table' },

  // Advanced
  { syntax: '\\*escaped\*', description: '转义字符', category: 'advanced' },
  { syntax: '<br>', description: 'HTML 换行', category: 'advanced' },
  { syntax: '<details>...</details>', description: '折叠内容', category: 'advanced' },
  { syntax: '![^1]: url', description: '脚注引用', category: 'advanced' },
  { syntax: ':emoji:', description: 'Emoji 短代码', category: 'advanced' },
];