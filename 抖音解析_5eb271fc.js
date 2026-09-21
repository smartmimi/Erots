/**erots
id: 5eb271fc92c59b00097c8b09
build: 2
*/
/*
 * @Author: 再见
 * @My contact: QQ1265894132
 * @email: 1265894132@qq.com
 * @Date: 2020-02-28 14:48:36
 * @LastEditTime: 2020-05-06 16:26:37
 * @PS: 转载注明出处
 * 使用方法：在抖音拷贝链接后运行此脚本
 */
let copyText = $clipboard.text;
function httpString(URL) {
  if (
    /(https?|http|ftp|file):\/\/[-A-Za-z0-9+&@#/%?=~_|!:,.;]+[-A-Za-z0-9+&@#/%=~_|]/g.test(
      URL
    )
  ) {
    let regexp = /(https?|http|ftp|file):\/\/[-A-Za-z0-9+&@#/%?=~_|!:,.;]+[-A-Za-z0-9+&@#/%=~_|]/g;
    URL = URL.match(regexp);
    return URL;
  } else {
    return false;
  }
}

if(httpString(copyText)) {
  let resultUrl = httpString(copyText)
  $http.get({
    url: "https://api.aiys.net/dsp/?url=" + httpString(copyText)
    ,
    handler: function (resp) {
      $console.info(resp.data);
      $ui.menu({
        items: ["下载封面", "下载视频"],
        handler: function (title, idx) {
          switch (idx) {
            case 0:
              download(resp.data.data.img);
              break;
            case 1:
              download(resp.data.data.url);
          }
        },
        finished: function (cancelled) {

        },
      });
    },
  });
} else {
  alert("未检测出作品链接");
}

function download(URL) {
  $http.download({
    url: URL,
    showsProgress: true,
    backgroundFetch: true,
    handler: function (resp) {
      $share.sheet(resp.data);
    },
  });
}

httpString(copyText);