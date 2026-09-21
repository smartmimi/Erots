/**erots
id: 5e5ef6a640595e0008af093c
build: 1
*/
/**
 * 土豆图床
 * 很久的脚本了，今天拿出来修复一下参赛
 * 支持转换短链接
 * By Dmmi@2020-3-2
 * 联系：https://t.me/secai
 */

$ui.render({
  props: {
    title: "土豆图床"
  },
  views: [{
      type: "button",
      props: {
        id: "button-upload",
        title: "上传本地图片"
      },
      layout: function(make) {
        make.left.top.right.inset(10);
        make.height.equalTo(40);
      },
      events: {
        tapped: function(sender) {
          $photo.pick({
            handler: function(resp) {
              var image = resp.image;
              if (image) {
                upload(image);
              }
            }
          })
        }
      }
    },
    {
      type: "text",
      props: {
        bgcolor: $color("#EEEEEE"),
        radius: 6,
        text: "上传后的图片外链地址将显示在此处哦、下方会同时显示外链地址和预览图。"
      },
      layout: function(make) {
        make.left.right.inset(10);
        make.top.equalTo($("button-upload").bottom).offset(10);
        make.height.equalTo(100);
      }
    },
    {
      type: "button",
      props: {
        id: "button-copy",
        title: "点此复制链接"
      },
      layout: function(make) {
        make.left.inset(10);
        make.top.equalTo($("text").bottom).offset(10);
        make.height.equalTo(40);
      },
      events: {
        tapped: function(sender) {
          $clipboard.text = $cache.get("url");
          $ui.toast("已复制");
        }
      }
    },
    {
      type: "button",
      props: {
        title: "转换短链接"
      },
      layout: function(make) {
        make.top.equalTo($("text").bottom).offset(10);
        make.right.inset(10);
        make.height.equalTo(40);
        make.width.equalTo($("button-copy"));
        make.left.equalTo($("button-copy").right).offset(10);
      },
      events: {
        tapped: function(sender) {
          shorten();
        }
      }
    },
    {
      type: "image",
      props: {
        src: "http://ws3.sinaimg.cn/thumb150/007DFXDhgy1g4gk6d07x8j30ci0gomx1.jpg"
      },
      layout: function(make) {
        make.top.equalTo($("button-copy").bottom).offset(10);
        make.bottom.inset(40);
        make.left.right.inset(72);
      }
    },
    {
      type: "label",
      props: {
        text: "",
        align: $align.center,
        lines: 0
      },
      layout: function(make) {
        make.top.equalTo($("image").bottom).offset(10);
        make.bottom.inset(10);
      }
    }
  ]
})

function upload(image) {
  $("button-upload").title = "上传中…";
  $http.upload({
    url: "https://api.uomg.com/api/image.sogou",
    form: {
      file: "multipart"
    },
    files: [{
      "name": "Filedata",
      "image": image
    }],
    handler: function(resp) {
      var url = resp.data.imgurl;
      $cache.set("url", url);
      $("button-upload").title = "继续上传";
      $("text").text = url;
      $("image").src = url;
      $("label").text = url;
    }
  })
}

function shorten() {
  $http.post({
    url: "https://api.uomg.com/api/long2dwz",
    header: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: {
      url: $cache.get("url")
    },
    handler: function(resp) {
      var ae_url = resp.data.ae_url;
      $clipboard.text = ae_url;
      $ui.toast("已复制：" + ae_url);
    }
  })
}
