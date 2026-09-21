/*
 * Erots_Github
 * 浏览、预览并安装 https://github.com/smartmimi/Erots 的 JSBox 脚本。
 * .js 与 .zip 均使用 $addin.save 直接安装。
 */

const REPO = "smartmimi/Erots";
const API = `https://api.github.com/repos/${REPO}`;
const TITLE = "Erots Github";
let branch = "main";
let allFiles = [];
let visibleFiles = [];

function request(url, handler) {
  $http.get({
    url: url,
    header: {
      "Accept": "application/vnd.github+json",
      "User-Agent": "JSBox-Erots-Github"
    },
    handler: resp => {
      const status = resp.response && resp.response.statusCode;
      if (resp.error || (status && status >= 400)) {
        handler(null, resp.error || `GitHub 返回 ${status}`);
      } else {
        handler(resp.data, null);
      }
    }
  });
}

function githubBlobURL(file) {
  return `https://github.com/${REPO}/blob/${encodeURIComponent(branch)}/${file.path.split("/").map(encodeURIComponent).join("/")}`;
}

// 参照 git-down：用 GitHub 的 blob 路径经 Contents API 获取下载地址，调用方不需要 raw 链接。
function resolveGithubFile(file, handler) {
  const path = file.path.split("/").map(encodeURIComponent).join("/");
  request(`${API}/contents/${path}?ref=${encodeURIComponent(branch)}`, (node, error) => {
    if (error || !node || !node.download_url) return handler(null, error || "GitHub 未返回该文件的下载信息");
    handler(node.download_url, null);
  });
}

function downloadGithubFile(file, handler) {
  resolveGithubFile(file, (url, error) => {
    if (error) return handler(null, error);
    $http.download({ url: url, showsProgress: false }).then(resp => {
      const status = resp.response && resp.response.statusCode;
      if (resp.error || (status && status >= 400) || !resp.data) {
        handler(null, resp.error || `下载失败（HTTP ${status || "未知"}）`);
      } else {
        handler(resp.data, null);
      }
    });
  });
}

function scriptName(file) {
  // 与 GitHub 列表完全一致：保留文件扩展名，不读取脚本内的名称或标题。
  return file.path.split("/").pop();
}

function formatSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function isScript(item) {
  return item.type === "blob" && /\.(js|zip)$/i.test(item.path) && !/node_modules\//.test(item.path);
}

function installed(name) {
  return $addin.list.some(item => item.name === name);
}

function updateNavTitle() {
  $ui.title = `${TITLE} · ${visibleFiles.length}`;
}

function showError(message) {
  $ui.loading(false);
  $ui.alert({ title: "无法完成操作", message: String(message) });
}

function renderFiles(files) {
  visibleFiles = files;
  $("files").data = files.map(file => {
    const zip = /\.zip$/i.test(file.path);
    const name = scriptName(file);
    return {
      icon: { text: zip ? "📦" : "📜" },
      title: { text: file.path },
      detail: { text: `${zip ? "脚本包（可直接安装）" : (installed(name) ? "已安装 · 可覆盖更新" : "JavaScript 脚本")}  ${formatSize(file.size)}` }
    };
  });
  updateNavTitle();
}

function filterFiles(text) {
  const key = text.trim().toLowerCase();
  renderFiles(key ? allFiles.filter(file => file.path.toLowerCase().includes(key)) : allFiles);
}

function refresh() {
  $ui.loading(true);
  request(API, (repo, error) => {
    if (error) return showError(error);
    branch = repo.default_branch || "main";
    request(`${API}/git/trees/${encodeURIComponent(branch)}?recursive=1`, (tree, treeError) => {
      $ui.loading(false);
      if (treeError) return showError(treeError);
      allFiles = (tree.tree || []).filter(isScript).sort((a, b) => a.path.localeCompare(b.path));
      filterFiles($("search").text || "");
      if (tree.truncated) $ui.toast("目录过大，仅显示 GitHub 返回的部分文件");
    });
  });
}

function showSource(file) {
  $ui.loading(true);
  resolveGithubFile(file, (url, error) => {
    if (error) return showError(error);
    $http.get({
      url: url,
      handler: resp => {
        $ui.loading(false);
        const status = resp.response && resp.response.statusCode;
        if (resp.error || (status && status >= 400)) return showError(resp.error || "无法下载脚本源码");
        $ui.push({
          props: { title: file.path },
          views: [{
            type: "text",
            props: { id: "source", text: typeof resp.data === "string" ? resp.data : String(resp.data), editable: false, font: $font("Menlo", 12) },
            layout: $layout.fill
          }]
        });
      }
    });
  });
}

function showActions(file) {
  const zip = /\.zip$/i.test(file.path);
  const name = scriptName(file);
  $ui.alert({
    title: name,
    message: zip
      ? `${file.path}\nJSBox 脚本包，可直接安装。`
      : `${file.path}\n${installed(name) ? "已安装，可选择覆盖安装。" : "尚未安装。"}`,
    actions: zip
      ? [{ title: "取消" }, { title: installed(name) ? "覆盖安装" : "安装", handler: () => installJS(file, false) }]
      : [
          { title: "取消" },
          { title: "查看源码", handler: () => showSource(file) },
          { title: installed(name) ? "覆盖安装" : "安装", handler: () => installJS(file, false) }
        ]
  });
}

function installJS(file, overwrite) {
  $ui.loading(true);
  downloadGithubFile(file, (data, error) => {
      if (error) return showError(error);
      const name = scriptName(file);
      if (installed(name) && !overwrite) {
        $ui.loading(false);
        $ui.alert({
          title: "脚本已安装",
          message: `“${name}”已经存在。是否覆盖安装为仓库中的版本？`,
          actions: [{ title: "取消" }, { title: "覆盖安装", handler: () => installJS(file, true) }]
        });
        return;
      }
      // JSBox 以脚本名识别条目。覆盖时先移除同名旧条目，避免产生重复项。
      if (overwrite && installed(name)) $addin.delete(name);
      $addin.save({
        name: name,
        data: data,
        url: githubBlobURL(file),
        version: file.sha || "",
        author: "smartmimi",
        website: `https://github.com/${REPO}`,
        handler: success => {
          $ui.loading(false);
          if (success) {
            $ui.toast(overwrite ? "已覆盖安装" : "安装完成");
            filterFiles($("search").text || "");
          } else {
            showError("JSBox 未能保存该脚本");
          }
        }
      });
  });
}

function install(file) {
  installJS(file, false);
}

$ui.render({
  props: { title: TITLE },
  views: [
    {
      type: "input",
      props: { id: "search", placeholder: "搜索文件名或目录" },
      layout: (make, view) => { make.top.left.right.inset(10); make.height.equalTo(36); },
      events: { changed: sender => filterFiles(sender.text), returned: sender => sender.blur() }
    },
    {
      type: "list",
      props: {
        id: "files",
        rowHeight: 62,
        template: {
          props: { bgcolor: $color("clear") },
          views: [
            { type: "label", props: { id: "icon", font: $font(24), align: $align.center }, layout: (make, view) => { make.left.inset(10); make.centerY.equalTo(view.super); make.size.equalTo($size(36, 36)); } },
            { type: "label", props: { id: "title", font: $font(15), lines: 1 }, layout: (make, view) => { make.left.equalTo($("icon").right).offset(6); make.right.inset(10); make.top.inset(9); } },
            { type: "label", props: { id: "detail", font: $font(12), textColor: $color("gray"), lines: 1 }, layout: (make, view) => { make.left.equalTo($("icon").right).offset(6); make.right.inset(10); make.top.equalTo($("title").bottom).offset(5); } }
          ]
        }
      },
      layout: (make, view) => { make.top.equalTo($("search").bottom).offset(8); make.left.right.bottom.equalTo(0); },
      events: {
        didSelect: (sender, indexPath) => showActions(visibleFiles[indexPath.row])
      }
    }
  ]
});

refresh();
