七号球员   /   踢你妈 KYM × 赌你妈 BYM

预览
用浏览器打开 Seven-Preview.html，选择完整转场、一脚踢空或输盘落泪。可以慢放、拖动和点击「体验软件转场」。预览的普通播放比实际切换慢，方便看动作。

接入现有 Tauri 桌面项目
把 seven-motion.js 复制到 Desktop/ui。在 Desktop/ui/index.html 里紧接 hub.js 后增加第三行，保留原来的两行。
<script src="betting.js"></script>
<script src="hub.js"></script>
<script src="seven-motion.js"></script>

按项目原有方式重新构建或启动开发版。脚本沿用 runSceneTransition，仅切换模块时出现。默认进入分析模块播放踢空接落泪（1.88 秒），返回主程序只播放踢空（1.05 秒）。点画面或按 Esc 跳过。减少动态效果开启时保留原有切换。无第三方库，无网络请求。移除新增的 script 标签即可取消接入。
若希望进入分析模块时只播落泪，把脚本末尾的 entering?'both':'kick' 改为 entering?'loss':'kick'，把 1880 改为 1150。

单独调用
await SevenMotion.play('both', {duration: 1880, onCover: () => { /* 切换页面内容 */ }});
SevenMotion.play('kick')   踢空
SevenMotion.play('loss')   落泪
SevenMotion.skip()         跳过
SevenMotion.svg(0.8, 'loss')  返回指定进度的 SVG 字符串
接入现有自动转场后不必再手动调用。onCover 在遮罩盖住屏幕后触发一次。脚本需要浏览器 DOM 和内联样式支持。

文件说明
Seven-Transition.gif 为连续循环演示。kick.gif 和 loss.gif 是单次播放的两段独立动画。kick.svg 和 loss.svg 是动画定格矢量徽标。PNG 横标采用带透明背景的中英文设计稿，KYM 对应主程序，BYM 对应分析模块。桌面 ICO 使用对应动画定格，含 16 至 256 像素十档。动画为独立绘制的矢量动作，细节和横标略有差别。

