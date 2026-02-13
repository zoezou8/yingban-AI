# 影伴 - AI作品分享平台

## 项目简介

【影伴】是一个基于微信小程序的AI作品分享平台，为AI艺术家和创作者提供展示、分享和交流AI生成作品的空间。平台集成了CloudBase云开发和AI能力，支持用户创作、发布、分享AI生成的视觉作品。

## 核心功能

### 1. AI创作工具
- 文本描述生成图片
- 使用CloudBase AI模型（Hunyuan）
- 创作历史记录
- 支持重新生成和使用

### 2. 作品分享
- 上传AI生成的作品
- 多分类标签系统（人像、风景、抽象、3D、二次元、概念设计等）
- 作品详情展示
- 支持添加标签和描述

### 3. 社区互动
- 点赞/取消点赞功能
- 评论系统
- 关注/粉丝系统
- 作品分享转发

### 4. 个人中心
- 个人作品管理
- 收藏和喜欢的内容
- 用户信息编辑
- 数据统计（作品数、点赞数、粉丝数）

### 5. 发现与探索
- 热门作品推荐
- 分类浏览
- 搜索功能（支持搜索作品、标签、用户）
- 瀑布流布局展示

## 技术架构

### 前端：微信小程序
- **框架**：微信原生小程序
- **基础库版本**：3.7.1+（支持AI能力）
- **UI设计**：艺术画廊风格，深色主题+金色点缀
- **布局策略**：瀑布流布局+非对称排版

### 后端：CloudBase云开发
- **云函数**：Node.js 16.x运行时
- **数据库**：CloudBase文档数据库
- **云存储**：图片文件存储
- **AI能力**：CloudBase AI模型（Hunyuan）
- **认证**：自然登录，通过OPENID获取用户身份

## 数据库设计

### yingban_users - 用户信息表
```javascript
{
  _id: String,
  openid: String,
  avatarUrl: String,
  nickName: String,
  bio: String,
  works: Number,
  likes: Number,
  followers: Number,
  following: Number,
  createTime: Date
}
```

### yingban_works - 作品表
```javascript
{
  _id: String,
  imageUrl: String,
  title: String,
  description: String,
  category: String,
  tags: Array<String>,
  authorId: String,
  authorAvatar: String,
  authorName: String,
  likes: Number,
  comments: Number,
  shares: Number,
  createTime: Date
}
```

### yingban_comments - 评论表
```javascript
{
  _id: String,
  openid: String,
  workId: String,
  content: String,
  avatarUrl: String,
  username: String,
  createTime: Date
}
```

### yingban_likes - 点赞表
```javascript
{
  _id: String,
  openid: String,
  workId: String,
  createTime: Date
}
```

### yingban_ai_history - AI创作历史表
```javascript
{
  _id: String,
  openid: String,
  prompt: String,
  imageUrl: String,
  createTime: Date
}
```

## 项目结构

```
D:\codebuddy\影伴 AI 作品分享平台\
├── miniprogram/              # 小程序前端代码
│   ├── pages/               # 页面
│   │   ├── index/          # 首页（作品推荐流）
│   │   ├── create/         # AI创作页面
│   │   ├── publish/        # 作品上传页面
│   │   ├── detail/         # 作品详情页
│   │   ├── discover/       # 发现页
│   │   └── profile/        # 个人中心
│   ├── components/         # 自定义组件
│   ├── utils/             # 工具函数
│   ├── assets/            # 静态资源
│   │   └── icons/         # 图标文件
│   ├── app.js             # 小程序入口
│   ├── app.json           # 小程序配置
│   ├── app.wxss           # 全局样式
│   └── sitemap.json       # 搜索配置
├── cloudfunctions/         # 云函数
│   ├── ai-image-generate/ # AI图片生成
│   ├── work-publish/      # 发布作品
│   ├── work-list/         # 作品列表
│   ├── work-detail/       # 作品详情
│   ├── like-toggle/       # 点赞操作
│   ├── comment-add/       # 添加评论
│   ├── comment-list/      # 评论列表
│   ├── follow-toggle/     # 关注操作
│   ├── user-init/         # 用户初始化
│   ├── user-works/        # 用户作品
│   └── search-works/      # 搜索作品
├── project.config.json    # 项目配置
└── README.md              # 项目说明
```

## UI设计规范

### 设计理念
- **Aesthetic Direction**: Art Gallery / Editorial（艺术画廊风格）
- **色彩方案**: 深色主题+金色点缀
  - 主背景: #1A1A1A
  - 次级背景: #252525
  - 金色点缀: #D4AF37
  - 橙色强调: #E8A849
  - 主文字: #FFFFFF
  - 次级文字: #B3B3B3

### 字体选择
- 标题字体: Playfair Display（衬线体，优雅精致）
- 正文字体: Noto Sans SC（无衬线体，清晰易读）

### 布局策略
- 大图瀑布流布局
- 非对称排版
- 重叠层次
- 对角线视觉流
- 打破网格设计

## 快速开始

### 1. 配置环境
1. 在微信开发者工具中打开项目
2. 在 `project.config.json` 中填入你的 `appid`
3. 在 `app.js` 中配置CloudBase环境ID：
   ```javascript
   wx.cloud.init({
     env: 'your-env-id', // 替换为实际环境ID
     traceUser: true
   })
   ```

### 2. 创建数据库集合
在CloudBase控制台创建以下集合：
- yingban_users
- yingban_works
- yingban_comments
- yingban_likes
- yingban_ai_history

### 3. 部署云函数
在微信开发者工具中：
1. 右键点击 `cloudfunctions` 文件夹
2. 选择"上传并部署：云端安装依赖"
3. 等待所有云函数部署完成

### 4. 配置TabBar图标
将TabBar图标文件放置到 `miniprogram/assets/icons/` 目录：
- home.png, home-active.png
- create.png, create-active.png
- publish.png, publish-active.png
- discover.png, discover-active.png
- profile.png, profile-active.png

### 5. 预览和发布
1. 在微信开发者工具中点击"预览"
2. 扫码在手机上预览
3. 确认无误后点击"上传"

## CloudBase资源

### 云函数列表
| 云函数 | 功能 | 入口参数 |
|--------|------|----------|
| ai-image-generate | AI图片生成 | { prompt: String } |
| work-publish | 发布作品 | { imageUrl, title, description, category, tags } |
| work-list | 作品列表 | { category, page, pageSize, sortBy } |
| work-detail | 作品详情 | { workId } |
| like-toggle | 点赞/取消 | { workId } |
| comment-add | 添加评论 | { workId, content } |
| comment-list | 评论列表 | { workId } |
| follow-toggle | 关注/取消 | { targetUserId } |
| user-init | 用户初始化 | {} |
| user-works | 用户作品 | { page, pageSize } |
| search-works | 搜索作品 | { keyword } |

### 数据库访问入口
- **概览**: https://tcb.cloud.tencent.com/dev?envId=${envId}#/overview
- **文档数据库**: https://tcb.cloud.tencent.com/dev?envId=${envId}#/db/doc
- **云函数**: https://tcb.cloud.tencent.com/dev?envId=${envId}#/scf
- **云存储**: https://tcb.cloud.tencent.com/dev?envId=${envId}#/storage

## 开发规范

### 代码规范
1. 使用ES6+语法
2. 遵循小程序官方命名规范
3. 云函数使用async/await处理异步
4. 数据库操作使用command和_.inc等原子操作

### UI规范
1. 严格遵循UI设计规范
2. 使用设计变量（CSS变量）
3. 保持视觉一致性
4. 优先使用Flex和Grid布局

### 安全规范
1. 云函数中验证OPENID
2. 敏感操作后端处理
3. 防止SQL注入
4. 数据库权限控制

## 注意事项

1. **AI模型调用**：需要确保CloudBase环境已开通AI服务
2. **云存储权限**：配置正确的云存储读写权限
3. **数据库索引**：为常用查询字段创建索引
4. **性能优化**：合理使用分页和缓存
5. **错误处理**：完善的错误捕获和用户提示

## 后续规划

- [ ] 添加视频生成功能
- [ ] 实现作品收藏功能
- [ ] 添加用户主页
- [ ] 实现消息通知系统
- [ ] 添加排行榜功能
- [ ] 优化AI生成效果
- [ ] 添加创作挑战活动

## 贡献指南

欢迎提交Issue和Pull Request来改进项目！

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎通过以下方式联系：
- 提交Issue
- 发送邮件

---

**让每个创意都能被发现** | 影伴 - AI作品分享平台
