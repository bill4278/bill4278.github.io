# 个人主页维护说明

## 一次性更新 GitHub

此版本依据仓库 main 的提交 `e000fa4` 整理。解压后，在 GitHub 仓库根目录选择 Add file → Upload files，上传本包的 `content.js`、`site.js`、`index.html`、`style.css`、`monochrome.css`，并提交更改。若上传前你又在 GitHub 修改了这些文件，请先比较内容，避免覆盖新修改。通常几分钟后 GitHub Pages 会更新。

## 以后只改 content.js

打开 GitHub 仓库里的 `content.js`，点击铅笔图标编辑，完成后点击 Commit changes。常用字段：

- `headline`、`headlineEmphasis`：首页大标题的第一行和斜体第二行。
- `intro`、`email`、`scholar`、`researchgate`、`github`、`linkedin`：简介和联系方式。
- `figures`：首页论文图片、说明和论文链接。图片由外部网站提供，需要联网。
- `research`：研究方向；`publications`：论文。论文 `doi` 可填 DOI 编号，也可填完整 https://doi.org/ 链接；没有 DOI 时可不填。
- `funding`：研究资助；`awards`：奖项。复制一行，修改 `date`（时间）、`title`（名称）、`place`（说明）。
- `experience` 和 `education`：工作与教育经历。

文字放在英文双引号中；条目之间使用英文逗号，不要用中文逗号。若文字里需要英文双引号，写成 `\"`。可双击本地 `index.html` 预览。

手机布局会根据屏幕宽度自动排列；手机和电脑展示的是同一份内容。更新后如果暂时看到旧版，请等待部署完成并刷新浏览器。
