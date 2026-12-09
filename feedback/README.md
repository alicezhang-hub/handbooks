# 建议反馈与使用体验

[网页填写并发布](https://alicezhang-hub.github.io/handbooks/feedback/) · [仓库全部反馈](https://github.com/alicezhang-hub/handbooks/issues?q=is%3Aissue+%22%5B%E5%BB%BA%E8%AE%AE%E5%8F%8D%E9%A6%88%5D%22) · [直接使用反馈模板](https://github.com/alicezhang-hub/handbooks/issues/new?template=feedback.md)

网页表单可填写课程、反馈类型、建议或体验、所在章节、页面链接和选填的 1—5 分评分。先预览，再登录 GitHub 确认发布。公开反馈的标题以 `[建议反馈]` 开头，正文保留 `handbooks-feedback:v1` 标记，便于归档。

## 本地怎么查看

在这个仓库目录运行：

```bash
git pull --ff-only
```

然后直接打开 `feedback/records/issue-编号.md`。`feedback/index.json` 是机器可读索引。`git pull --ff-only` 遇到本地与远程分叉时会停下，不会强行覆盖本地提交。

也可以打开本地 `feedback/index.html`：页面会读取 GitHub 的最新公开反馈，不需要先拉取文件。网络不可用时仍可阅读已经同步到本地的 Markdown 归档。

## 保存和讨论

- GitHub Issues 是原始记录；发布者可以编辑自己的反馈，维护者可以回复、关闭或重新打开。
- `Archive handbook feedback` 工作流响应反馈的发布、编辑、关闭、重新打开和删除事件，只更新 `feedback/records/` 和 `feedback/index.json`。
- 归档保存标题、作者、时间、正文和状态；讨论回复在原 Issue 中查看。
- GitHub Actions 完成归档需要一定时间。尚无真实反馈时，归档目录为空。
- 如自动归档失败，可在仓库 Actions 中选择该工作流，手动运行。勾选 `dry_run` 仅核验，不提交文件。
- 页面读取反馈受 GitHub 公共 API 的网络和频率限制影响；无法读取时可直接打开仓库 Issues。
- 这里收集的是主动发布的建议，不会上传个人阅读笔记、划线、草稿或评分前的表单内容。
