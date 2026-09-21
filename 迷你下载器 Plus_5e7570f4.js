/**erots
id: 5e7570f426218b0008609918
build: 3
*/
/*
by Azite

随便写的还不完善以后再说
*/

//https://www.iqiyi.com/v_19rwwsr3o0.html
//分享DREAMCATCHER的单曲《데자부 (Deja Vu)》http://music.163.com/song/1391653445?userid=1512686830 (@网易云音乐)

$app.keyboardToolbarEnabled = true;

$cache.set("isdownloading", []);

var path = "shared://downloads/";

if ($file.exists(path) == false) {
  $file.mkdir(path);
}

if (typeof $cache.get("clp") == "undefined") {
  $cache.set("clp", true);
}
if (typeof $cache.get("kw") == "undefined") {
  $cache.set("kw", "");
}

var clipLink = [""];

var his = [],
  images = [],
  resource = [];

$ui.render({
  props: {
    title: "迷你下载器 Plus",
    clipsToSafeArea: true,
    navButtons: [
      {
        title: "Title",
        icon: "104",
        handler: sender => {
          newTask();
        }
      }
    ]
  },
  views: [
    {
      type: "view",
      props: {
        id: "view[0]"
      },
      layout: $layout.fill,
      views: [
        {
          type: "button",
          props: {
            id: "button[0]",
            title: "资源嗅探"
          },
          layout: function(make) {
            make.right.top.inset(10);
            make.size.equalTo($size(100, 32));
          },
          events: {
            tapped: function(sender) {
              $ui.menu({
                items: ["图片", "其他"],
                handler: function(title, idx) {
                  viewer(title);
                }
              });
            }
          }
        },
        {
          type: "input",
          props: {
            id: "input[0]",
            text: "",
            placeholder: "输入网页链接"
          },
          layout: function(make) {
            make.top.left.inset(10);
            make.right.equalTo($("button[0]").left).offset(-10);
            make.height.equalTo($("button[0]"));
          },
          events: {
            returned: function(sender) {
              $("web[0]").url = sender.text;
              (his = []), (images = []), (resource = []);
            }
          }
        },
        {
          type: "web",
          props: {
            id: "web[0]",
            ua: $cache.get("ua"),
            script: function() {
              function getResource(type) {
                var objs = document.getElementsByTagName(type);
                for (var i = 0; i < objs.length; i++) {
                  var s = objs[i].src;
                  $notify("check", {
                    type: type,
                    data: s
                  });
                }
              }
              var timer = setInterval(function() {
                getResource("img");
                getResource("video");
                getResource("audio");
                getResource("source");
              }, 1000);
            }
          },
          layout: function(make) {
            make.left.bottom.right.equalTo(0);
            make.top.equalTo($("input[0]").bottom).offset(10);
          },
          events: {
            check: function(obj) {
              if (checkHis(obj)) {
                if (obj.type == "img") {
                  images.push(obj.data);
                } else resource.push(obj.data);
              }
            },
            didSendRequest: function(request) {
              var method = request.method;

              var url =
                request.url.indexOf("http") == -1
                  ? "http://" + $("input[0]").text.split("/")[2] + request.url
                  : request.url;
              var header = request.header;
              var body = request.body;
              //              console.log(url)
              $http.request({
                method: method,
                url: url,
                header: header,
                body: body,
                handler: function(resp) {
                  //                  console.log(request,resp.data)
                  var data = JSON.stringify(resp.data);
                  var links = $detector.link(data);
                  $delay(0.3, function() {
                    for (i in links) {
                      var type;
                      if (
                        links[i].indexOf("png") != -1 ||
                        links[i].indexOf("jpg") != -1
                      ) {
                        type = "img";
                      } else type = "source";
                      var obj = {
                        type: type,
                        data: links[i]
                      };
                      if (checkHis(obj)) {
                        if (obj.type == "img") {
                          images.push(obj.data);
                        } else resource.push(obj.data);
                      }
                    }
                  });
                }
              });
            }
          }
        }
      ]
    },
    {
      type: "view",
      props: {
        id: "view[1]",
        hidden: true
      },
      layout: $layout.fill,
      views: [
        {
          type: "tab",
          props: {
            id: "menu",
            items: ["下载中", "已完成"],
            index: 1
          },
          layout: function(make, view) {
            make.top.inset(5);
            make.height.equalTo(30);
            make.width.equalTo(110);
            make.centerX.equalTo(view.super);
          },
          events: {
            changed: function(sender) {
              if (sender.index == 0) {
                $("downloading").hidden = false;
                $("finished").hidden = true;
              } else {
                $("downloading").hidden = true;
                $("finished").hidden = false;
              }
            }
          }
        },
        {
          type: "list",
          props: {
            id: "downloading",
            hidden: true,
            rowHeight: 70,
            template: [
              {
                type: "label",
                props: {
                  id: "title",
                  font: $font(16)
                },
                layout: function(make, view) {
                  make.left.right.inset(15);
                  make.top.inset(10);
                }
              },
              {
                type: "progress",
                props: {
                  value: 0.5
                },
                layout: function(make, view) {
                  make.right.left.inset(15);
                  make.top.equalTo($("title").bottom).inset(5);
                }
              },
              {
                type: "label",
                props: {
                  id: "filetj",
                  font: $font(16)
                },
                layout: function(make, view) {
                  make.left.inset(15);
                  make.top.equalTo($("progress").bottom).inset(5);
                }
              },
              {
                type: "label",
                props: {
                  id: "jindu",
                  font: $font(16)
                },
                layout: function(make, view) {
                  make.right.inset(15);
                  make.top.equalTo($("progress").bottom).inset(5);
                }
              }
            ],
            footer: {
              type: "label",
              props: {
                height: 50,
                lines: 0,
                text: "",
                textColor: $color("#AAAAAA"),
                align: $align.center,
                font: $font(12)
              }
            }
          },
          layout: function(make, view) {
            make.top.equalTo($("menu").bottom).offset(5);
            make.bottom.right.left.inset(0);
          }
        },
        {
          type: "list",
          props: {
            id: "finished",
            data: $file.list(path),
            actions: [
              {
                title: "删除",
                color: $color("red"),
                handler: function(sender, indexPath) {
                  $file.delete(path + sender.data[indexPath.row]);
                  sender.delete(indexPath);
                }
              },
              {
                title: "共享",
                color: $color("gray"),
                handler: function(sender, indexPath) {
                  $share.sheet($file.read(path + sender.data[indexPath.row]));
                }
              }
            ],
            footer: {
              type: "label",
              props: {
                height: 50,
                lines: 0,
                text: "",
                textColor: $color("#AAAAAA"),
                align: $align.center,
                font: $font(12)
              }
            }
          },
          layout: function(make, view) {
            make.top.equalTo($("menu").bottom).offset(5);
            make.bottom.right.left.inset(0);
          },
          events: {
            didSelect: function(sender, indexPath, data) {
              $quicklook.open({
                type: sender.data[indexPath.row].split(".").pop(),
                data: $file.read(path + sender.data[indexPath.row])
              });
            }
          }
        }
      ]
    },
    {
      type: "view",
      props: {
        id: "view[2]",
        hidden: true
      },
      layout: $layout.fill
    }
  ]
});

function viewer(title) {
  var list = [
    {
      type: "list",
      props: {
        id: "resourceList",
        data: resource,
        autoRowHeight: true,
        estimatedRowHeight: 44
      },
      layout: $layout.fill,
      events: {
        didSelect: function(sender, indexPath, data) {
          $ui.menu({
            items: ["下载", "复制链接", "浏览器打开"],
            handler: function(title, idx) {
              if (idx == 1) {
                $clipboard.text = data;
              } else if (idx == 2) {
                $app.openURL(data);
              } else download(data);
            }
          });
        }
      }
    }
  ];
  var matrix = [
    {
      type: "matrix",
      props: {
        id: "imageList",
        columns: 4,
        itemHeight: ($device.info.screen.width - 25) / 4,
        spacing: 5,
        template: [
          {
            type: "image",
            props: {
              id: "image"
            },
            layout: $layout.fill
          }
        ],
        data: images.map(url => {
          return {
            image: {
              src: url
            }
          };
        })
      },
      layout: $layout.fill,
      events: {
        didSelect: function(sender, indexPath, data) {
          $quicklook.open({
            url: data.image.src
          });
        }
      }
    }
  ];
  $ui.push({
    props: {
      title: title
    },
    views: title == "图片" ? matrix : list
  });
}

function newTask(text) {
  $input.text({
    text: text,
    placeholder: "输入链接以下载...",
    handler: function(text) {
      var url = text.match(/^https?:\/\/[^\s]+/i);
      if (url) {
        download(url[0]);
        $ui.loading(true);
      } else {
        $ui.toast("请输入正确的链接");
      }
    }
  });
}

function download(url) {
  var data = $cache.get("isdownloading");
  var isexist = 0;
  for (i in data) {
    if (data[i].title.text == url) {
      $ui.toast("此任务已存在");
      var isexist = 1;
    }
  }
  if (isexist == 0) {
    data.unshift({
      title: {
        text: url
      },
      progress: {
        value: 0
      },
      filetj: {
        text: "0/0MB"
      },
      jindu: {
        text: "0%"
      },
      total: 0
    });
    $cache.set("isdownloading", data);
    //    console.log(url);
    $http.download({
      url: url,
      showsProgress: false,
      progress: function(write, total) {
        //进度条代码@wind
        var precent = ((write / total) * 100).toFixed(1);
        var totalSize =
          total / 1000 < 1000
            ? (total / 1000).toFixed(1) + "KB"
            : (total / 1000 / 1000).toFixed(1) + "MB";
        var writeSize =
          write / 1000 < 1000 ? write / 1000 : write / 1000 / 1000;
        var data = $cache.get("isdownloading");
        var judge = 0;
        for (i in data) {
          if (data[i].total == total) {
            data[i].progress.value = precent / 100;
            data[i].filetj.text = `${writeSize.toFixed(1)}/${totalSize}`;
            data[i].jindu.text = `${precent}%`;
            var judge = 1;
            //console.log(precent % 100);
          }
          $cache.set("isdownloading", data);
        }
        if (judge == 0) $cache.set("nowTotal", total);
      },
      handler: function(resp) {
        var data = $cache.get("isdownloading");
        for (i in data) {
          if (data[i].total == resp.data.info.size) {
            $file.write({
              data: resp.data,
              path: path + resp.data.fileName
            });
            data.splice(i, 1);
            $cache.set("isdownloading", data);
            if ($("finished")) {
              $("finished").data = $file.list(path);
            }
          }
        }
      }
    });
    var ttimer = $timer.schedule({
      interval: 0.1,
      handler: function() {
        if ($cache.get("nowTotal")) {
          var data = $cache.get("isdownloading");
          data[0].total = $cache.get("nowTotal");
          $cache.set("isdownloading", data);
          $cache.remove("nowTotal");
          $ui.toast("已将任务添加至下载管理");
          ttimer.invalidate();
          $("menu").index = 0;
          $("downloading").hidden = false;
          $("finished").hidden = true;
          $ui.loading(false);
        }
      }
    });
  }
}

var timer = $timer.schedule({
  interval: 1,
  handler: function() {
    if (!$clipboard.text || !$cache.get("clp")) return;
    var url = $detector.link($clipboard.text);

    if (url[0]) {
      var url = url[0];
      var a = 0;
      for (i in clipLink) {
        if (clipLink[i] == url) {
          var a = 1;
        }
      }
      if (a == 0) {
        clipLink.push(url);
        //console.log(clipLink);
        $ui.alert({
          title: "监测到剪切板中的链接",
          message: url,
          actions: [
            {
              title: "新建任务",
              handler: function() {
                newTask(url);
              }
            },
            {
              title: "使用浏览器打开",
              handler: function() {
                $("web[0]").url = $("input[0]").text = url;
                (his = []), (images = []), (resource = []);
              }
            },
            {
              title: "取消"
            }
          ]
        });
      }
    }
    $("downloading").data = $cache.get("isdownloading");
  }
});

function checkHis(data) {
  for (i in his) {
    if (his[i] == data.data) return false;
  }
  if (kw != "") {
    var jud = false;
    var kw = $cache.get("kw").split("$");
    for (i in kw) {
      if (data.data.indexOf(kw[i]) != -1 && data.type != "img") jud = true;
    }
    if (!jud) return false;
  }
  if (data.type == "img") {
    if ($("imageList"))
      $("imageList").insert({
        index: 0,
        value: {
          image: {
            src: data.data
          }
        }
      });
  } else {
    if ($("resourceList"))
      $("resourceList").insert({
        index: 0,
        value: data.data
      });
  }
  his.push(data.data);
  return true;
}

$ui.window.add({
  type: "view",
  props: {
    id: "tab"
  },
  layout: function(make, view) {
    make.bottom.inset(0);
    if ($device.info.screen.width > 500) {
      make.width.equalTo(500);
    } else {
      make.left.right.inset(0);
    }
    make.left.inset(0);
    make.centerX.equalTo(view.super);
    make.height.equalTo(50);
  },
  views: [
    {
      type: "blur",
      props: {
        style: 1
      },
      layout: $layout.fill
    },
    {
      type: "matrix",
      props: {
        columns: 3,
        itemHeight: 60,
        spacing: 0,
        scrollEnabled: false,
        bgcolor: $color("clear"),
        template: [
          {
            type: "image",
            props: {
              id: "menu_image",
              bgcolor: $color("clear")
            },
            layout: function(make, view) {
              make.centerX.equalTo(view.super);
              make.width.height.equalTo(25);
              make.top.inset(7);
            }
          },
          {
            type: "label",
            props: {
              id: "menu_label",
              font: $font(10)
            },
            layout: function(make, view) {
              var preView = view.prev;
              make.centerX.equalTo(preView);
              make.bottom.inset(13);
            }
          }
        ],
        data: [
          {
            menu_image: {
              icon: $icon("053", $color("tint"), $size(50, 50))
            },
            menu_label: {
              text: "浏览器",
              textColor: $color("tint")
            }
          },
          {
            menu_image: {
              icon: $icon("165", $color("gray"), $size(50, 50))
            },
            menu_label: {
              text: "下载",
              textColor: $color("gray")
            }
          },
          {
            menu_image: {
              icon: $icon("002", $color("gray"), $size(50, 50))
            },
            menu_label: {
              text: "设置",
              textColor: $color("gray")
            }
          }
        ]
      },
      layout: $layout.fill,
      events: {
        didSelect(sender, indexPath, data) {
          $("view[0]").hidden = true;
          $("view[1]").hidden = true;
          $("view[2]").hidden = true;
          var data = sender.data;
          data[0].menu_image.icon = $icon("053", $color("gray"), $size(50, 50));
          data[1].menu_image.icon = $icon("165", $color("gray"), $size(50, 50));
          data[2].menu_image.icon = $icon("002", $color("gray"), $size(50, 50));
          data[0].menu_label.textColor = $color("gray");
          data[1].menu_label.textColor = $color("gray");
          data[2].menu_label.textColor = $color("gray");
          switch (indexPath.row) {
            case 0:
              $("view[0]").hidden = false;
              data[0].menu_image.icon = $icon(
                "053",
                $color("tint"),
                $size(50, 50)
              );
              data[0].menu_label.textColor = $color("tint");
              break;
            case 1:
              $("view[1]").hidden = false;
              data[1].menu_image.icon = $icon(
                "165",
                $color("tint"),
                $size(50, 50)
              );
              data[1].menu_label.textColor = $color("tint");
              break;
            case 2:
              $("view[2]").hidden = false;
              data[2].menu_image.icon = $icon(
                "002",
                $color("tint"),
                $size(50, 50)
              );
              data[2].menu_label.textColor = $color("tint");
              break;
          }
          sender.data = data;
        }
      }
    }
  ]
});

$ui.window.add({
  type: "canvas",
  layout: function(make, view) {
    var preView = view.prev;
    make.top.equalTo(preView.top);
    make.height.equalTo(1 / $device.info.screen.scale);
    make.left.right.inset(0);
  },
  events: {
    draw: function(view, ctx) {
      var width = view.frame.width;
      var scale = $device.info.screen.scale;
      ctx.strokeColor = $color("gray");
      ctx.setLineWidth(1 / scale);
      ctx.moveToPoint(0, 0);
      ctx.addLineToPoint(width, 0);
      ctx.strokePath();
    }
  }
});

$("view[2]").add({
  type: "list",
  props: {
    //    separatorHidden: true,
    //    bgcolor: $color("white"),
    data: [
      {
        title: "通用",
        rows: [
          {
            type: "view",
            layout: $layout.fill,
            views: [
              {
                type: "label",
                props: {
                  font: $font(16),
                  text: "自动检测剪切板的链接"
                },
                layout: function(make, view) {
                  make.left.inset(15);
                  make.centerY.equalTo(view.super);
                }
              },
              {
                type: "switch",
                props: {
                  on: $cache.get("clp")
                },
                layout: function(make, view) {
                  make.centerY.equalTo(view.super);
                  make.right.inset(10);
                },
                events: {
                  changed: function(sender) {
                    $cache.set("clp", sender.on);
                  }
                }
              }
            ]
          },
          {
            title: {
              text: "浏览器标识"
            }
          },
          {
            title: {
              text: "嗅探关键字"
            }
          }
        ]
      },
      {
        title: "其他",
        rows: [
          {
            title: {
              text: "使用说明"
            }
          },
          {
            title: {
              text: "脚本更新"
            }
          }
        ]
      },
      {
        title: "关于",
        rows: [
          {
            title: {
              text: "问题反馈"
            }
          },
          {
            title: {
              text: "赞赏支持"
            }
          }
        ]
      }
    ],
    template: [
      {
        type: "label",
        props: {
          id: "title",
          font: $font(16)
        },
        layout: function(make, view) {
          make.left.inset(15);
          make.centerY.equalTo(view.super);
        }
      },
      {
        type: "canvas",
        layout: function(make, view) {
          make.right.inset(10);
          make.centerY.equalTo(view.super);
          make.width.equalTo(8);
          make.height.equalTo(13);
        },
        events: {
          draw: function(view, ctx) {
            var X = view.frame.width - 2;
            var Y = view.frame.height;
            ctx.strokeColor = $color("#C7C7CC");
            ctx.moveToPoint(0, 0);
            ctx.setLineWidth(2);
            ctx.addLineToPoint(X, Y * 0.5);
            ctx.addLineToPoint(0, Y);
            ctx.strokePath();
          }
        }
      }
    ],
    footer: {
      type: "label",
      props: {
        height: 50,
        lines: 0,
        text: "Version 1.0.2\n\nby Azite",
        textColor: $color("#AAAAAA"),
        align: $align.center,
        font: $font(12)
      }
    }
  },
  layout: $layout.fill,
  events: {
    didSelect: function(sender, indexPath, data) {
      if (indexPath.section == 1) {
        if (indexPath.row == 0) {
          alert(
            "浏览器中输入链接，按回车进入网址\n点资源嗅探获取网页中的图片/音频/视频，若获取不到等一会儿就🉑️\n界面右上角的按钮可以新建下载任务\n脚本内部的下载器功能有限，有些可能下不了"
          );
        } else if (indexPath.row == 1) {
          $app.openURL(
            "https://liuguogy.github.io/JSBox-addins/?q=show&objectId=5e7570f426218b0008609918"
          );
        }
      } else if (indexPath.section == 2) {
        if (indexPath.row == 0) {
          $ui.push({
            props: {
              title: "联系作者 / 反馈问题"
            },
            views: [
              {
                type: "markdown",
                props: {
                  content: `## 邮箱
>hehedahhd@qq.com

## QQ
>1709798527

## Telegram
>https://t.me/Aziteee
`
                },
                layout: $layout.fill
              }
            ]
          });
        } else {
          $quicklook.open({
            url: "https://i.loli.net/2020/03/22/3jeiGondY4MDVcI.jpg"
          });
        }
      } else {
        if (indexPath.row == 1) {
          $input.text({
            placeholder: "输入浏览器标识",
            text:$cache.get("ua"),
            handler: function(text) {
              $cache.set("ua", text);
              $addin.restart();
            }
          });
        } else if (indexPath.row == 2) {
          $input.text({
            text:$cache.get("kw"),
            placeholder:
              "嗅探的链接会匹配关键字,多个关键字用$隔开,图片不支持关键字",
            handler: function(text) {
              $cache.set("kw", text);
            }
          });
        }
      }
    },
    rowHeight: function(sender, indexPath) {
      return 44.0;
    }
  }
});