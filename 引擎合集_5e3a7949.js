/**erots
id: 5e3a79496c073d0009beccbb
build: 2
*/
//功能简陋，不喜勿喷，照瓜画瓢
//有问题请联系我邮箱：520@iao423.com
//网站：http://iao423.com
//2020.2.5
function uiapp() {
  $ui.render({
    views: [{

        layout: $layout.fill,
        views: [{
          type: "label",
          props: {
            id: "biaoti",
            text: "聚合搜索",
            font: $font('AlNile', 40),
            textColor: $color("#000000"),

            lines: 0
          },
          layout: function(make, view) {
            make.centerX.equalTo(view.super)
            make.top.inset(80)
          },

        }]
      },
      {

        layout: $layout.fill,
        views: [{
          type: "label",
          props: {
            id: "biaoti",
            text: "by:iao423",
            font: $font('AlNile', 20),
            textColor: $color("#000000"),

            lines: 0
          },
          layout: function(make, view) {
            make.centerX.equalTo(view.super)
            make.top.inset(140)
          },

        }]
      },
      {

        type: "input",
        props: {
          type: $kbType.search,

          darkKeyboard: true,
        },
        layout: function(make, view) {
          make.height.equalTo(140);
          make.top.inset(190);
          make.left.right.inset(10);
        },
        events: {
          returned: function(sender) {
            guanjianzi = sender.text
            webyemian()
          },

        },

      },
      {
        type: "button",
        props: {
          id: "shezhi",
          title: "默认引擎"
        },
        layout: function(make, view) {
          make.height.equalTo(50);
          make.top.inset(10);
          make.left.inset(300);
          make.right.inset(5);
        },
        events: {
          tapped: function(sender) {
            yinqing()
          }
        }
      },

    ]

  });
}

function webyemian() {
  var urlssz = $cache.get("urlsz")

  $ui.push({
    views: [{

        type: "web",
        
        props: {
          url: urlssz.a + encodeURIComponent(guanjianzi),
          toolbar: true,
        },
        layout: $layout.fill

      }

    ]
  })
}

function yinqing() {
    const data = [{

      title: {
        text: "百度搜索"
      },
      bgcolor: {
        bgcolor: $color("#157EFB")
      },

      url: "https://m.baidu.com/s?word="
    },
    {
      title: {
        text: "搜狗搜索"
      },
      bgcolor: {
        bgcolor: $color("#5ec0ff")
      },

      url: "https://wap.sogou.com/web/searchList.jsp?keyword="
    }, {
      title: {
        text: "360搜索"
      },
      bgcolor: {
        bgcolor: $color("#9ec0ff")
      },

      url: "https://m.so.com/s?q="
    },
    {
      title: {
        text: "神马搜索"
      },
      bgcolor: {
        bgcolor: $color("#417EFB")
      },

      url: "https://m.sm.cn/s?q="
    }, {
      title: {
        text: "必应搜索",
      },
      bgcolor: {
        bgcolor: $color("#6073FB")
      },

      url: "https://cn.bing.com/search?q="
    },
    {
      title: {
        text: "密迹搜索"
      },
      bgcolor: {
        bgcolor: $color("#1595FB")
      },

      url: "https://m.mijisou.com/?q="
    },
    {
      title: {
        text: "LooKao"
      },
      bgcolor: {
        bgcolor: $color("#5e96ff")
      },

      url: "https://lookao.com/search?q="
    },
    {
      title: {
        text: "联合搜索"
      },
      bgcolor: {
        bgcolor: $color("#951EFB")
      },

      url: "https://www.gobaidugle.com/s?one=baidu&keyword="
    },
  ]

  $ui.push({
    props: {
      title: "Launcher"
    },
    views: [{
      type: "matrix",
      props: {
        columns: 1,
        itemHeight: 77,
        spacing: 5,
        template: [{
            type: "view",
            props: {
              id: "bgcolor",
              radius: 9,
            },
            layout: $layout.fill
          },
          {
            type: "label",
            props: {
              id: "title",
              textColor: $color("white"),
              bgcolor: $color("clear"),
              //font: $font(19)
            },
            layout(make, view) {
              make.bottom.inset(0)
              make.centerX.equalTo(view.super)
              make.height.equalTo(47)
            }
          },
        ],
        data: data
      },
      layout: $layout.fill,
      events: {

        didSelect(sender, indexPath, data) {

          $cache.set("urlsz", {
            "a": [data.url],

          })
          $ui.alert("设置" + data.title.text + "成功")
          uiapp()
        }
      }
    }]
  })

}

function hh() {
  var urlssz = $cache.get("urlsz")
  if (urlssz == undefined) {
    $cache.set("urlsz", {
      "a": "https://m.baidu.com/s?word="

    })
    uiapp()
    $ui.alert("首次使用,默认百度搜索！")
  }
  uiapp()

}
hh()

