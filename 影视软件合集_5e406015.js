/**erots
id: 5e4060156c073d0009c3857c
build: 2
*/
var data = {
  titles: [
     "大师兄影视",
     "呲哩呲哩动漫",
     "小小影视",
     "小狐狸视频",
     "香蕉视频",
     "91短视频",
     "91TV",
     "涩蕉视频",
     "撸先生",
     "lutube",
     "欲涩漫",
     "50度灰",
  ],
  urls: [
    "https://dsxys.com/app",
    "https://p3.toutiaoimg.com/obj/ez-data/1656435303192280ef2b802?",
    "http://xxys.yingtouzc.com/?inviteCode=GXDVI3",
    "https://4quh.xyz/881306",
    "https://VLGC6D.jje099.club?inviteCode=VLGC6D",
    "https://dsp.aff005.co/aff-cwU",
    "https://91tv018.com?_share=9DEP2",
    "https://sejiao.tv/ios/?c=IJHIBINCCWI",
    "https://sir.aff005.app/c-1/a-aCjk/",
    "https://a-lulu.fun",
    "https://uilfdv.com/?pc=CS6R3YZ4",
    "https://50.aff005.biz/af/dq4rU",
  ]
}

$ui.menu({
  items: data.titles,
  handler: function(title, idx) {
    $app.openURL(data.urls[idx])
  }
})
