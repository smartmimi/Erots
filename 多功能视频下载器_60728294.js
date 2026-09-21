/**erots
id: 607282940780e87639e3fb01
build: 4
*/
let api = {
  ag:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 13_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 aweme_8.3.1 JsSdk/2.0 NetType/WIFI Channel/App Store ByteLocale/zh Region/CN ByteFullLocale/zh-Hans-CN WKWebView/1",
  dyapi: "http://118.24.49.88/Video/DouYin.php",
biliapi: "http://118.24.49.88/Video/X.php"
};

let link = $clipboard.link || ""

if (link.length != 0){
  if (link.search("douyin.com") != -1){
    $ui.loading("抖音视频下载中")
dy()
  }else if (link.search("weibo.cn") != -1){
$ui.loading("微博视频下载中")
wb()
  }else if (link.search("b23.tv") != -1){
$ui.loading("哔哩哔哩视频下载中")
bili()
  }else if (link.search("youtu.be") != -1){
    $ui.loading("YouTube视频下载中")
yt()
  } else{
    $ui.alert("请复制正确的链接")
  }
}else{
  $ui.alert("请复制正确的链接")
}

function yt(){
  let menulist = [];
  $app.tips("YouTube视频下载速度取决于你的网络质量,建议下载MP4格式视频，并选择 保存到文件，然后在文件App里打开下载的视频")
  $http.get({
    url:
      "https://www.online-downloader.com/DL/dd.php?videourl="+link,
    handler: resp => {
      var data = resp.data;
      let yt = data.replace("({", "{");
      yt = yt.replace("})", "}");
  
      yt = eval("(" + yt + ")");
      console.log(yt);
      for (let i = 1; i < yt["Video_Format_Count"] + 1; i++) {
        let st =
          i +"." +yt["Video_" + i + "_WH"] +"-" + yt["Video_" + i + "_Format_Note"] + "." + yt["Video_" + i + "_Ext"] + "(" + yt["Video_" + i + "_File_Size"] + ")";
        menulist.push(st);
      }
      let videotitle = yt["Video_Title"];
      $ui.menu({
        items: menulist,
        handler: function (title, idx) {
          console.log(yt["Video_" + idx + "_Url"]);
          $http.download({
            url: yt["Video_" + idx + "_Url"],
            showsProgress: true, // Optional, default is true
            backgroundFetch: true, // Optional, default is false
            progress: (bytesWritten, totalBytes) => {
              var percentage = (bytesWritten * 1.0) / totalBytes;
            },
            handler: resp => {
              var file = resp.data;
$ui.loading(false)
              $share.sheet(file);
            }
          });
        },
        finished: function (cancelled) {}
      });
    }
  });
  
  
}

function dy(){
  $http.request({
    method: "POST",
    url: api["dyapi"],
    header: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: {
      url: $clipboard.link
    },
    handler: function (resp) {
      const data = resp.data;
      let url = data["video_url"];
      $http.download({
        url: url,
        showsProgress: true, // Optional, default is true
        backgroundFetch: true, // Optional, default is false
        progress: function (bytesWritten, totalBytes) {
          const percentage = (bytesWritten * 1.0) / totalBytes;
        },
        handler: function (resp) {
          $ui.loading(false)
          $share.sheet(resp.data);
        }
      });
    }
  });
  
  
}


function bili(){
  $http.request({
    method: "POST",
    url: api["biliapi"],
    header: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: {
      url: $clipboard.link
    },
    handler: function (resp) {
      const data = resp.data;
let listindex = []
      for (i in data["list"]){
        listindex.push(i)
      }
let url = data["list"][listindex[1]]["url"]

      $http.download({
        url: url,
        showsProgress: true, // Optional, default is true
        backgroundFetch: true, // Optional, default is false
        progress: function (bytesWritten, totalBytes) {
          const percentage = (bytesWritten * 1.0) / totalBytes;
        },
        handler: function (resp) {
          $ui.loading(false)
          $share.sheet(resp.data);
        }
      });
    }
  });
  
  
}

function wb(){
  let url = $clipboard.link
  const webView = $ui.create({
    views: [
      {
        type: "web",
        props: { url },
        events: {
          didFinish: didFinishLoading
        }
      }
    ]
  });
  
  function didFinishLoading(sender) {
    const timer = setInterval(async() => {
      const script =
      `
      (() => {
        const html = document.documentElement.innerHTML;
        const regex = new RegExp("(https?:\/\/f\.video\.weibocdn\.com\/.+template=)(.+?)x.+?,video", "g");
        const matches = html.matchAll(regex) || [];
        if (matches.length == 0) {
          return null;
        }
      
        let url = null;
        let res = 0;
        for (const match of matches) {
          const _url = match[0];
          const _res = parseFloat(match[2]);
          if (_res > res) {
            res = _res;
            url = _url;
          }
        }
        return url;
      })();
      `;
      const url = (await sender.eval(script))[0];
      if (url) {
        timer.invalidate();
        webView.remove();
        const unescaped = $text.HTMLUnescape(url);
//        const {index} = await $ui.menu(["视频下载", "画中画播放"]);
         const index = 0
        if (index == 0) {
          download(unescaped);
        } else if (index == 1) {
          pip(unescaped);
        }
      }
    }, 200);
  }
  
  async function download(url) {
    const {data} = await $http.download({
      url, showsProgress: true
    });
$ui.loading(false)
    $share.sheet(data);
  }
  
  function pip(url) {
    $app.openURL(url);
    $app.close();
  }
}



//$ui.menu({
//  items: ["抖音视频下载", "哔哩哔哩视频下载", "微博视频下载"],
//  handler: function (title, idx) {
//    switch (idx) {
//      case 0:
//        dy()
//        break;
//      case 1:
//        bili()
//        break;
//      case 2:
//        wb()
//    }
//  },
//  finished: function (cancelled) {}
//});
