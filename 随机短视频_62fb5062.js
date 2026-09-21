/**erots
id: 62fb5062bcce5a6dbb005b6d
build: 2
*/
// 安全获取设备信息，兼容旧版 JSBox
const screen = $device.info.screen || {};
const screenW = Number(screen.width) || 375;
const screenH = Number(screen.height) || 812;
const statusBarH = Number($device.info.statusBarHeight) || 20;

// 不依赖 safeArea，直接用屏幕高度减状态栏高度
const itemHeight = screenH - statusBarH;
const itemWidth = screenW;

var channelAddr = [
  "http://api.yujn.cn/api/zzxjj.php",
];

// 先渲染 UI
$ui.render({
  props: {
    navBarHidden: true,
    statusBarHidden: false, // 保留状态栏
    homeIndicatorHidden: true,
  },
  views: [
    {
      type: "matrix",
      props: {
        itemHeight: itemHeight,
        itemWidth: itemWidth,
        autoRowHeight: false,
        columns: 1,
        spacing: 0,
        bgcolor: $color("black"),
        template: [{
          type: "video",
          props: {
            id: "video",
            scalingMode: 2, // 等比铺满，无黑边
            autoplay: false,
            loop: true
          },
          layout: $layout.fill
        }],
        data: channelAddr.map(item => ({ tile: { text: item } }))
      },
      layout: function(make) {
        // 顶部避开状态栏，其他边贴死屏幕
        make.top.equalTo(statusBarH);
        make.bottom.left.right.equalTo(0);
      },
      events: {
        didReachBottom: function(sender) {
          sender.endFetchingMore();
          const url = channelAddr[0];
          if (url && /^https?:\/\//.test(url)) {
            let freshUrl = url + "?t=" + Date.now();
            $("video").src = freshUrl;
            $delay(0.1, () => {
              $("video").play();
            });
          }
        }
      }
    },
    // 改成：右下角刷新按钮
    {
      type: "button",
      props: {
        id: "refreshBtn",
        title: "🔄 刷新",
        bgcolor: $color("rgba(0,0,0,0.4)"), // 半透明背景，不挡视频
        titleColor: $color("white"),
        cornerRadius: 16,
        borderWidth: 1,
        borderColor: $color("white"),
        font: $font(12)
      },
      layout: function(make) {
        make.right.inset(16);
        make.bottom.inset(50);
        make.width.equalTo(70);
        make.height.equalTo(32);
      },
      events: {
        tapped: function() {
          $ui.toast("正在刷新视频...", 0.8);
          const url = channelAddr[0];
          if (url && /^https?:\/\//.test(url)) {
            // 加时间戳强制绕过缓存刷新
            let freshUrl = url + "?t=" + Date.now();
            $("video").pause();
            $delay(0.05, () => {
              $("video").src = "";
              $delay(0.05, () => {
                $("video").src = freshUrl;
                $("video").play();
              });
            });
          }
        }
      }
    }
  ]
});

// 检查是否需要显示弹窗（读取本地缓存）
const showTutorial = $cache.get("tutorial_shown") !== true;

if (showTutorial) {
  // 渲染完成后，弹出使用说明弹窗
  $delay(0.3, function() {
    $ui.alert({
      title: "📱 短视频播放器使用说明",
      message: `✅ 【基础操作】
上下滑动可以切换视频

🔄 【刷新视频】
点击右下角【刷新】按钮可重新加载视频

⚠️ 【重要提示】
视频链接有有效期限制，
如果视频无法播放，说明链接已过期，
请更新新的视频链接后再使用。

祝你使用愉快！`,
      actions: [
        {
          title: "不再提示",
          handler: function() {
            // 写入缓存，标记为已显示
            $cache.set("tutorial_shown", true);
            // 加载并播放视频
            const url = channelAddr[0];
            if (url && /^https?:\/\//.test(url)) {
              $("video").src = url;
              $("video").play();
            }
          }
        },
        {
          title: "我知道了",
          handler: function() {
            // 不修改缓存，下次还会提示
            const url = channelAddr[0];
            if (url && /^https?:\/\//.test(url)) {
              $("video").src = url;
              $("video").play();
            }
          }
        }
      ]
    });
  });
} else {
  // 已标记不再提示，直接播放视频
  $delay(0.3, function() {
    const url = channelAddr[0];
    if (url && /^https?:\/\//.test(url)) {
      $("video").src = url;
      $("video").play();
    }
  });
}