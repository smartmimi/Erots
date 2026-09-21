/**erots
id: 5d7733dd970a690008bdd2fe
build: 1
*/
/*moonzju@twitter
FM电台 by iao423
基于野猪看电视修改感谢原作者付出
感谢LCO LOK网友提供的直接点击播放的方法
version：1.0.0
*/ 
//http://m.shiting5.com/radio/music/
//http://www.radio366.com/
//需要其他电台的可以自行在上面的网站中提取地址，alook浏览器 复制播放器内的地址即可
var channelName=["中央音乐之声","北京音乐广播","陕西音乐广播","cri劲曲调频","广东音乐之声","济南音乐广播","江苏音乐广播","楚天音乐广播","河北音乐广播","湖北音乐广播","中央娱乐广播","无锡都市生活","长春都市音乐","贵州音乐广播"]
//没增加一个"",就会在列表中生成一个选项和下面的地址互相对应位置
var channelAddr=[
    "http://rtmpcnr003.cnr.cn/live/yyzs/playlist.m3u8",
    "http://cnlive.cnr.cn/hls/bjyygb.m3u8",
    "http://radio.sxtvs.com/radio/music.mp3",
    "http://sk.cri.cn/887.m3u8",
//5
    "http://satellitepull.cnr.cn/live/wxgdyyzs/playlist.m3u8",
    "http://ts2.ijntv.cn/jnyypl/sd/live.m3u8?_upt=f0483fbc1568097346",

    "http://lzlive.vojs.cn/jAmO6Ng/92/live.m3u8",
    "http://live7.hbtv.com.cn/masvod/ctyygb_q1/index.m3u8",
     "http://ls.qingting.fm/live/1208.m3u8",
     "http://ls.qingting.fm/live/1296.m3u8",
     "http://ls.qingting.fm/live/398.m3u8",
     "http://ls.qingting.fm/live/2783.m3u8",
     "http://ls.qingting.fm/live/4984.m3u8",
      "http://ls.qingting.fm/live/4874.m3u8",

]
//直播地址

const video = {
    type: "video",
    props: {
        id:'video',
      src: "",
      
    },
    layout: function(make, view) {
      make.left.right.equalTo(0)
      make.top.equalTo(0)
      make.height.equalTo(256)
    }
  };


  const menu={
    type: "matrix",
    props: {
      
      columns: 2,
      itemHeight: 58,
      spacing: 10,
      template: [{
        type: "label",
        props: {
          id: "tile",
          radius:8,
          bgcolor: $color("#474b51"),
          textColor: $color("#abb2bf"),
          align: $align.center,
          font: $font(20)
        },
        layout: $layout.fill
      }],
      data: channelName.map(function(item) {
        return {
          tile: {
            text: "" + item
          }
        }
      })
    },
    layout: function(make) {
      make.left.bottom.right.equalTo(0)
      make.top.equalTo(280)
      make.height.equalTo(446)
    },
    events: {
      didSelect: function(sender, indexPath, data) {
        var token = data.tile.text
        var index = indexPath.item
        var url=channelAddr[index]
        
        
          $("video").src=url
  
          $delay(0.1, function() {
            $("video").play()
        });
                    
        
      }
    }
  }

$ui.render({
    props: {
        title: "FM电台"
    },
    views: [video,menu]
});


