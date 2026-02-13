# 字体文件说明

## 📝 当前状态

项目目前使用系统默认字体，**不需要额外的字体文件**。

## 🎨 字体配置

### 标题字体
- 字体名：Playfair Display
- 风格：衬线体，优雅精致
- 当前：使用系统默认衬线字体

### 正文字体
- 字体名：Noto Sans SC
- 风格：无衬线体，清晰易读
- 当前：使用系统默认无衬线字体

## 🔄 使用自定义字体（可选）

如果需要使用 Google Fonts，可以编辑 `app.wxss`：

### 第1步：取消注释导入
在 `app.wxss` 第一行取消注释：
```css
@import "assets/fonts/font.css";
```

### 第2步：配置字体
编辑 `assets/fonts/font.css`：
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap');
```

### 第3步：刷新项目
在微信开发者工具中按 Ctrl+S 保存

## ⚠️ 注意事项

1. **网络字体**：需要网络连接，首次加载可能有延迟
2. **字体大小**：Google Fonts 文件较大，可能影响加载速度
3. **小程序限制**：微信小程序对网络请求有限制，确保域名已配置
4. **备用方案**：建议保留系统默认字体，加载更快更稳定

## 📦 建议的字体组合

### 方案1：系统默认（推荐）
```css
font-family: 'Noto Sans SC', 'Helvetica Neue', sans-serif;
```
- ✅ 加载快
- ✅ 兼容性好
- ✅ 无需配置

### 方案2：Google Fonts
```css
font-family: 'Playfair Display', serif;
```
- ✅ 样式精美
- ⚠️ 需要网络
- ⚠️ 加载较慢

### 方案3：本地字体（最佳）
```css
@font-face {
  font-family: 'CustomFont';
  src: url('./font.woff2');
}
```
- ✅ 加载快
- ✅ 完全自定义
- ⚠️ 需要准备字体文件

## 💡 快速开始

当前项目已可以正常使用，**无需配置字体文件**。

如需修改字体，参考上述说明进行配置。
