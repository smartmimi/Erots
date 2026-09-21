/**erots
id: 5cefef9bd5de2b0070a843c5
build: 1
*/
//使用方法：点击对应电台，跳转播放
//by：那目诗桃
//欢迎大家微博关注下我
//发布时间：2018.2.26
//练手作品，不喜勿喷

$app.strings = {
  "en": {
    "MAIN_TITLE": ""
  },
  "zh-Hans": {
    "MAIN_TITLE": ""
  }
}

function dated() {
  var text = $clipboard.text

  $ui.render({

    views: [{
      type: "web",
      props: {

        url: text,
      },
      layout: $layout.fill
    }]

  })

}
// Prepare data
var data = [{

    name: "蜻蜓FM",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["蜻蜓FM主页", "CNR音乐之声", "CNR中国之声", "CRI环球资讯", "CNR都市之声", "河北音乐广播", "楚天音乐广播", "明星FM广播", "CRI轻松调频", "CNR相声小品", "银河台经典评书", "银河台古典音乐", "CNR娱乐广播", "CNR藏语频率", "CNR维语广播", "CNR哈语广播"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "http://m.qingting.fm/categories/0"
                dated()

                break
              case 1:
                $clipboard.text = "http://m.qingting.fm/channels/388",
                  dated()
                break
              case 2:
                $clipboard.text = "http://m.qingting.fm/channels/386"
                dated()
                break
              case 3:
                $clipboard.text = "http://m.qingting.fm/channels/1005"
                dated()
                break
              case 4:

                $clipboard.text = "http://m.qingting.fm/channels/389"

                dated()

                break
              case 5:
                $clipboard.text = "http://m.qingting.fm/channels/1649"
                dated()

                break
              case 6:
                $clipboard.text = "http://m.qingting.fm/channels/1289"
                dated()

                break
              case 7:
                $clipboard.text = "http://m.qingting.fm/channels/21055"
                dated()

                break
              case 8:
                $clipboard.text = "http://m.qingting.fm/channels/1006"
                dated()

                break
              case 9:
                $clipboard.text = "http://m.qingting.fm/channels/4990"
                dated()

                break
              case 10:
                $clipboard.text = "http://m.qingting.fm/channels/4992"
                dated()

                break
              case 11:
                $clipboard.text = "http://m.qingting.fm/channels/4993"
                dated()

                break
              case 12:
                $safari.open({
                  url: "http://m.qingting.fm/channels/397"
                })

                break
              case 13:
                $clipboard.text = "http://m.qingting.fm/channels/398"
                dated()

                break
              case 14:
                $clipboard.text = "http://m.qingting.fm/channels/4988"
                dated()

                break
              case 15:
                $clipboard.text = "http://m.qingting.fm/channels/5022499"
                dated()

                break
              default:
                break
            }
          }
        }
      }]
    }

  },
  {
    name: "喜马拉雅",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["喜马拉雅FM", "热门频道", "有声小说", "儿童频道", "相声评书", "音乐频道", "历史频道", "情感生活", "人文频道", "娱乐频道", "健康养生", "百家讲坛", "动漫游戏", "时尚生活", "广播剧"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "http://m.ximalaya.com"
                dated()
                break
              case 1:
                $clipboard.text = "http://m.ximalaya.com/album-quan/all/rank"
                dated()
                break
              case 2:
                $clipboard.text = "http://m.ximalaya.com/album-tag/book"
                dated()

                break
              case 3:
                $clipboard.text = "http://m.ximalaya.com/album-tag/kid"
                dated()

                break
              case 4:

                $clipboard.text = "http://m.ximalaya.com/album-tag/comic"
                dated()
                break
              case 5:
                $clipboard.text = "http://m.ximalaya.com/album-tag/music"
                dated()
                break

              case 6:

                $clipboard.text = "http://m.ximalaya.com/album-tag/culture"
                dated()
                break

              case 7:

                $clipboard.text = "http://m.ximalaya.com/album-tag/emotion"
                dated()
                break

              case 8:

                $clipboard.text = "http://m.ximalaya.com/album-tag/renwen"
                dated()
                break

              case 9:

                $clipboard.text = "http://m.ximalaya.com/album-tag/entertainment"
                dated()
                break

              case 10:

                $clipboard.text = "http://m.ximalaya.com/album-tag/health"
                dated()
                break

              case 11:

                $clipboard.text = "http://m.ximalaya.com/album-tag/guoxueshuyuan"
                dated()
                break

              case 12:

                $clipboard.text = "http://m.ximalaya.com/album-tag/youxi"
                dated()
                break

              case 13:

                $clipboard.text = "http://m.ximalaya.com/album-tag/shishangshenghuo"
                dated()
              case 14:
                $clipboard.text = "http://m.ximalaya.com/album-tag/radioplay"
                dated()
                break
                break
              default:
                break
            }
          }
        }
      }]
    }
  },

  {

    name: "考拉FM",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["考拉FM", "精品节目", "搞笑频道", "有声小说", "王牌脱口秀", "相声评书", "经典典藏", "亲子频道", "名人频道", "电影频道", "旅游频道", "综艺娱乐", "恐怖故事", "历史人文", "财经频道", "广播剧", "讲座讲台", "外语频道", "星座风水", "科技频道", "汽车频道", "生活频道", "体育频道", "健康频道", "教育频道", "军事频道", "动漫游戏", "校园频道"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "http://m.kaolafm.com"
                dated()

                break
              case 1:
                $clipboard.text = "http://m.kaolafm.com/category/1339"
                dated()

                break
              case 2:
                $clipboard.text = "http://m.kaolafm.com/category/648"
                dated()

                break
              case 3:
                $clipboard.text = "http://m.kaolafm.com/category/32"
                dated()

                break
              case 4:
                $clipboard.text = "http://m.kaolafm.com/category/1331"
                dated()

                break
              case 5:
                $clipboard.text = "http://m.kaolafm.com/category/114"
                dated()

                break
              case 6:
                $clipboard.text = "http://m.kaolafm.com/category/1393"
                dated()
                break
              case 7:
                $clipboard.text = "http://m.kaolafm.com/category/201"
                dated()
                break
              case 8:
                $clipboard.text = "http://m.kaolafm.com/category/1001"
                dated()
                break
              case 9:
                $clipboard.text = "http://m.kaolafm.com/category/2296"
                dated()
                break
              case 10:
                $clipboard.text = "http://m.kaolafm.com/category/1338"
                dated()
                break
              case 11:
                $clipboard.text = "http://m.kaolafm.com/category/12"
                dated()
                break
              case 12:
                $clipboard.text = "http://m.kaolafm.com/category/664"

                dated()
                break
              case 13:
                $clipboard.text = "http://m.kaolafm.com/category/657"
                dated()
                break
              case 14:
                $clipboard.text = "http://m.kaolafm.com/category/655"
                dated()
                break
              case 15:
                $clipboard.text = "http://m.kaolafm.com/category/819"
                dated()
                break
              case 16:
                $clipboard.text = "http://m.kaolafm.com/category/818"
                dated()
                break
              case 17:
                $clipboard.text = "http://m.kaolafm.com/category/820"
                dated()
                break
              case 18:
                $clipboard.text = "http://m.kaolafm.com/category/195"
                dated()
                break
              case 19:
                $clipboard.text = "http://m.kaolafm.com/category/656"
                dated()
                break
              case 20:
                $clipboard.text = "http://m.kaolafm.com/category/662"
                dated()
                break
              case 21:
                $clipboard.text = "http://m.kaolafm.com/category/21"
                dated()
                break
              case 22:
                $clipboard.text = "http://m.kaolafm.com/category/18"
                dated()
                break
              case 23:
                $clipboard.text = "http://m.kaolafm.com/category/1241"
                dated()
                break
              case 24:
                $clipboard.text = "http://m.kaolafm.com/category/1"
                dated()
                break
              case 25:
                $clipboard.text = "http://m.kaolafm.com/category/1165"
                dated()
                break
              case 26:
                $clipboard.text = "http://m.kaolafm.com/category/1251"
                dated()
                break
              case 27:
                $clipboard.text = "http://m.kaolafm.com/category/1242"
                dated()
                break
              default:
                break
            }
          }
        }
      }]
    }
  },

  {

    name: "凤凰FM",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["凤凰主页", "博客频道", "有声小说", "凤凰独家", "读书计划", "新闻频道", "谈话节目", "娱乐频道", "凤凰汇", "相声小品", "文史军事", "亲子频道", "财经科技", "生活百科", "情感频道", "公开课", "旅游频道"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "http://m.fm.ifeng.com"
                dated()

                break
              case 1:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/329/1.html"
                dated()

                break
              case 2:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/171/1.html"
                dated()

                break
              case 3:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/330/1.html"
                dated()

                break
              case 4:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/799/1.html"
                dated()

                break
              case 5:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/174/1.html"
                dated()
                break
              case 6:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/175/1.html"
                dated()
                break
              case 7:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/176/1.html"
                dated()
                break
              case 8:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/173/1.html"
                dated()
                break
              case 9:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/179/1.html"
                dated()
                break
              case 10:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/182/1.html"
                dated()
                break
              case 11:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/181/1.html"
                dated()
                break
              case 12:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/183/1.html"
                dated()
                break
              case 13:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/186/1.html"
                dated()
                break
              case 14:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/178/1.html"
                dated()
                break
              case 15:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/172/1.html"
                dated()
                break
              case 16:
                $clipboard.text = "http://m.fm.ifeng.com/index.php/List/album/185/1.html"
                dated()
                break

              default:
                break
            }
          }
        }
      }]
    }
  },

  {

    name: "企鹅FM",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["企鹅主页", "有声小说", "搞笑段子", "情感生活", "相声评书", "综艺娱乐", "儿童专区", "知识干货", "音乐电台", "历史人文", "新闻资讯", "广播电台"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "https://fm.qq.com"
                dated()

                break
              case 1:
                $clipboard.text = "https://fm.qq.com/category/39092_39092"
                dated()

                break
              case 2:
                $clipboard.text = "https://fm.qq.com/category/39087_39087"
                dated()

                break
              case 3:
                $clipboard.text = "https://fm.qq.com/category/39104_39104"
                dated()

                break
              case 4:
                $clipboard.text = "https://fm.qq.com/category/4_4"
                dated()
                break

              case 5:
                $clipboard.text = "https://fm.qq.com/category/1_1"
                dated()

                break
              case 6:
                $clipboard.text = "https://fm.qq.com/category/39120_39120"
                dated()
                break
              case 7:
                $clipboard.text = "https://fm.qq.com/category/39126_39126"
                dated()
                break
              case 8:
                $clipboard.text = "https://fm.qq.com/category/39110_39110"
                dated()
                break
              case 9:
                $clipboard.text = "https://fm.qq.com/category/18_18"
                dated()
                break
              case 10:
                $clipboard.text = "https://fm.qq.com/category/5_5"
                dated()

                break
              case 11:
                $clipboard.text = "https://fm.qq.com/category/39137_39137"
                dated()
                break

              default:
                break
            }
          }
        }
      }]
    }
  },

  {

    name: "蓝鲸FM",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["蓝鲸主页", "新闻综合", "新闻广播", "交通广播", "金陵之声", "经典流行", "音乐广播", "故事广播", "文艺广播", "健康广播", "财经广播"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "http://v.vojs.cn"
                dated()

                break
              case 1:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_3.shtml"
                dated()

                break
              case 2:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_11.shtml"
                dated()

                break
              case 3:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_5.shtml"
                dated()

                break
              case 4:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_6.shtml"
                dated()

                break
              case 5:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_2.shtml"
                dated()
                break
              case 6:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_1.shtml"
                dated()
                break
              case 7:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_7.shtml"
                dated()
                break
              case 8:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_8.shtml"
                dated()
                break
              case 9:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_9.shtml"
                dated()
                break
              case 10:
                $clipboard.text = "http://v.vojs.cn/m/a/e/livecnt_10.shtml"
                dated()
                break
              default:
                break
            }
          }
        }
      }]
    }
  },

  {

    name: "荔枝FM",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["荔枝排行", "荔枝分类", "荔枝直播", "搜索节目", ]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "http://m.lizhi.fm"
                dated()

                break
              case 1:
                $clipboard.text = "http://m.lizhi.fm/labels"
                dated()

                break
              case 2:
                $clipboard.text = "https://appweb.lizhi.fm/live/list?from=iosBrowser"
                dated()

                break
              case 3:
                $clipboard.text = "http://m.lizhi.fm/search"
                dated()

                break

              default:
                break
            }
          }
        }
      }]
    }
  },
  {
    name: "懒人听书",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["懒人听书", "书城中心", "听书频道", "热门主播", "懒人活动"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "http://m.lrts.me"
                dated()

                break
              case 1:
                $clipboard.text = "http://m.lrts.me/book/index?"
                dated()

                break
              case 2:
                $clipboard.text = "http://m.lrts.me/explore/album?"
                dated()

                break
              case 3:
                $clipboard.text = "http://m.lrts.me/explore/anchor?"
                dated()

                break
              case 4:
                break
                $clipboard.text = "http://blog.lrts.me/?cat=2&lazyref=wap"
                dated()

              default:
                break
            }
          }
        }
      }]
    }
  },

  {

    name: "小说网站",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["起点小说", "17k小说", "纵横中文", "鲸鱼阅读", "逐浪小说"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $safari.open({ url: "https://m.qidian.com" })

                break
              case 1:
                $safari.open({ url: "http://h5.17k.com" })

                break
              case 2:
                $safari.open({ url: "https://m.zongheng.com" })

                break
              case 3:
                $safari.open({ url: "http://m.jingyu.com/index/nboy" })

                break
              case 4:
                $safari.open({ url: "https://m.zhulang.com" })

                break
              default:
                break
            }
          }
        }
      }]
    }
  },

  {
    name: "HT5音乐",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["百度音乐", "QQ音乐", "虾米音乐", "酷狗音乐", "酷我音乐", "网易云音乐"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $clipboard.text = "http://music.baidu.com"
                dated()

                break
              case 1:
                $clipboard.text = "https://m.y.qq.com"
                dated()

                break
              case 2:
                $clipboard.text = "http://h.xiami.com"
                dated()

                break
              case 3:
                $clipboard.text = "http://m.kugou.com"
                dated()

                break
              case 4:
                $clipboard.text = "http://m.kuwo.cn/?f=srcwap"
                dated()

                break
              case 5:
                $clipboard.text = "http://music.163.com/m/"
                dated()
                break
              default:
                break
            }
          }
        }
      }]
    }
  },

  {
    name: "实用工具",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["剪切板下载", "小良更新器", "QQ刷运动步数", "使用说明"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $ui.toast("正在努力下载中")

                var text = $clipboard.text
                $http.download({
                  url: text,
                  progress: function(bytesWritten, totalBytes) {
                    var percentage = bytesWritten * 1.0 / totalBytes
                  },
                  handler: function(resp) {
                    $share.sheet(resp.data)
                  }
                })

                break
              case 1:
                $http.download({
                  url: "http://ae85.cn/pin/jb/gxq.js",
                  progress: function(bytesWritten, totalBytes) {
                    var percentage = bytesWritten * 1.0 / totalBytes
                  },
                  handler: function(resp) {
                    $share.sheet(resp.data)
                  }
                })
                break
              case 2:
                $http.download({
                  url: "http://ae85.cn/pin/jb/qqsbs.js",
                  progress: function(bytesWritten, totalBytes) {
                    var percentage = bytesWritten * 1.0 / totalBytes
                  },
                  handler: function(resp) {
                    $share.sheet(resp.data)
                  }
                })
                break
              case 3:
                $ui.alert({
                  title: "说明",
                  message: "直接下载剪切板的链接下载，支持大部分文件！不支持后台下载",
                })
                break

            }
          }
        }
      }]
    }
  },
  {
    name: "计算器",
    page: {
      views: [{
          type: "matrix",
          props: {
            columns: 4,
            itemHeight: 88,
            spacing: 1,
            template: [{
              type: "label",
              props: {
                id: "tile",
                bgcolor: $color("#474b51"),
                textColor: $color("#abb2bf"),
                align: $align.center,
                font: $font(32)
              },
              layout: $layout.fill
            }],
            data: ["(", ")", "%", "/", "7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+", "0", "C", ".", "="].map(function(item) {
              return {
                tile: {
                  text: "" + item
                }
              }
            })
          },
          layout: function(make) {
            make.left.bottom.right.equalTo(0)
            make.height.equalTo(446)
          },
          events: {
            didSelect: function(sender, indexPath, data) {
              var token = data.tile.text
              var label = $("input")
              if (token === "C") {
                label.text = ""
              } else if (token === "=") {
                label.text = eval(label.text)
              } else {
                label.text = label.text + token
              }
            }
          }
        },
        {
          type: "label",
          props: {
            id: "input",
            align: $align.right,
            font: $font("bold", 48)
          },
          layout: function(make) {
            make.left.right.inset(15)
            make.top.equalTo(0)
            make.bottom.equalTo($("matrix").top)
          }
        }
      ]
    }
  },

  {
    name: "帮助关于",
    page: {
      views: [{
        type: "list",
        props: {
          data: ["帮助", "微信关注", "新浪微博"]
        },
        layout: $layout.fill,
        events: {
          didSelect: function(tableView, indexPath) {
            switch (indexPath.row) {
              case 0:
                $ui.alert({
                  title: "帮助",
                  message: "功能简陋，不喜勿喷",
                })

                break
              case 1:
                $ui.alert({
                  title: "公众号",
                  message: "微信公众号搜索:艾橙科技。每日推荐限免精品和实用脚本",
                })
                break
              case 2:
                $ui.alert({
                  title: "微博",
                  message: "喜欢的朋友，微博粉一下，那目诗桃。谢谢大家的支持！",
                })
                break

            }
          }
        }
      }]
    }
  },

]
data.forEach(function(item) {
  item.page.props = {
    title: item.name
  }
})

// Prepare view
$ui.render({
  props: {
    title: $l10n("MAIN_TITLE")
  },
  views: [{
    type: "list",
    props: {
      id: "main-list"
    },
    layout: $layout.fill,
    events: {
      didSelect: function(tableView, indexPath) {
        $ui.push(data[indexPath.row].page)
      }
    }
  }]
})

// Render
$("main-list").data = data.map(function(item) {
  return item.name
})
