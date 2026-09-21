/**erots
id: 5ea9b4098e370900080bad21
build: 3
*/
// https://github.com/CodedArtist/JSBox/tree/master/斗图

const imgCount = 16;  // 可选值 4、8、12、16

if($app.env!=$env.keyboard){
  $ui.alert("本脚本只能运行在键盘扩展中");
  $app.close();
}

$keyboard.barHidden = true;

var query = '';
var start = 0;

// 当前页码
var page=1;
// 是否还有下一页
var pageNext = true

/// 表情大小限制 单位 kb
var maximumFileSize = 100000000


if ($app.env == $env.keyboard) {
  maximumFileSize = 1000
}


$ui.render({
  props: {
    statusBarStyle: 1,
    navButtons: [
      {  
         title: "下一页",
         handler: sender => {
  	        if (pageNext == false){
			  return;
			}
			page=page+1;
            $('spinner').loading = true;
			search1();
         }
      },
      {  
        title: "上一页",
        handler: sender => {
  	        if (page == 1){
			  return;
			}
			page=page-1;
            $('spinner').loading = true;
			search1();
        }
      },

    ]
  },
  views: [{
    type: "matrix",
    props: {
      id: "imgs",
      square: true,
      columns: 4,
      spacing: 1,
      template: [{
        type: "image",
        layout: (make) => make.top.bottom.right.left.inset(0),
          events: {
            longPressed: function (sender) {
let t = setInterval(() => {
          $keyboard.moveCursor(1);
          if ($keyboard.hasText) $keyboard.delete()
          else clearInterval(t)
        }, 10);                        $http.get(sender.sender.src,)
                  .then(rsp => {
                    // 选择其中一个，注释另外两个。
          $share.wechat(rsp.rawData); // 分享至 微信
 $keyboard.next();
                  });
            }
          }
      }]
    },
    layout: (make) => make.top.bottom.left.right.inset(0),
    events: {
      didSelect: (sender, indexPath, data) => {
          
        let t = setInterval(() => {
          $keyboard.moveCursor(1);
          if ($keyboard.hasText) $keyboard.delete()
          else clearInterval(t)
        }, 10);
        $device.taptic(0);
        $('spinner').loading = true;
        $http.get(data.image.src,)
          .then(rsp => {
            // 选择其中一个，注释另外两个。
            // $share.qq(rsp.rawData);  // 分享至 QQ
            // $share.tim(rsp.rawData); // 分享至 TIM
            
            $clipboard.image = rsp.rawData
            $ui.toast('已经复制到剪贴板')
            $keyboard.next();
          });
      },
      didLongPress: () => {
        $device.taptic(0);
        $('spinner').loading = true;
        search1();
      },
      ready: () => {
        // 必须要有此延迟
        $delay(0.1, () => {
          if($keyboard.hasText){
            $keyboard.getAllText( (text) => {
              // modify by wangy
			  // query = text + '表情'; 
			  query = text; 
              search1();
            })
          }
          else{
            $keyboard.next()
          }
        });
      }
    }
  }, {
    type: "spinner",
    props: {
      loading: true
    },
    layout: (make, view) => make.center.equalTo(view.super)
    }]
});
 
function search() {
  $http.get(`https://pic.sogou.com/pics/json.jsp?query=${$text.URLEncode(query)}&st=5&start=${start}&xml_len=${imgCount}`)
    .then(rsp => {
      start+=imgCount;
      $('spinner').loading = false;
      let items = rsp.data.items;
      let data = [];
      for (let i in items) data.push({ image: { src: items[i].picUrl } });
      $('imgs').data = data;
    })
}

function search1() {
  var url = 'https://srv-ios.shouji.sogou.com/app/doutu/doutu_keyboard_search.php?word=' + encodeURI(query) + '&page=' + page
  $console.info(url)

  $http.request({
    method: "POST",
    url: url,
    timeout: 10,
    header: {
      "Content-Type": "application/x-www-form-urlencoded",
      "Cookie": "IPLOC=CN1100; SUV=002A2C8EDE8012235D76130CCBD08113"
    },
    body: {
      "S-COOKIE": "0XN6TEpCcd+02B9ozViWHJ/JU0FlR49mQppBHtSGE7HYd0y5g6cTTvZplQ8oSnUE/r2UINpvpvnWNDU8lyhCw3AavjTTiW/avrcrewikPPJig7VckhAwZkn+AXweElThTtpYEsQQlw9AfYLvnKxY6qLU7eL7agLZqXpTO7U2HDh904EYX8KGT11r8yI0p2Uq7eAcs1rAdJ8m/E6xIj22uO6oOEQeBOwLAMeSEIHXBGRrwiNssn/Fso9uc3XGn0wO5bRDeShk7+QhFIHaRH6a1jMrFlFKpnHYq9LWhkAreifUX3GlRS26WknNiyLDN4rdfI1TjUafdcu82IqI5V1Wt1CZOgzey15+FPU13U9lskCUjUnvY2Kt1lJRH/X/GR0+fJvzCNXLg8hsEY1jMRjQbR3ydNLUGu/jkuJK3mcgeJkxiKF4dGjaHwSxHG9PmrnKxNU1N3hsnLj+pxtlymMZPA=="
    },
    showsProgress: false,
    handler: function (resp) {
      $console.info(resp);
      if (resp.error) {
		// TODO: wangy 异常处理
        return
      }
      var data = resp.data.data.list
      pageNext = resp.data.data.is_ending == 0
      $('spinner').loading = false;
      setPicData(data)
    }
  })

}


function setPicData(data) {
  if (data.length == 0) {
    return
  }
  let dataTuple = data.filter(function (item) {
    let fileSize = item.fileSize
    return (fileSize / 1000) < maximumFileSize
  })
  $console.info(dataTuple);
  let dataTupleUrl = dataTuple.map(function (item) {
    var imageUrl = item.imageUrl
    return imageUrl
  })
	  
  var sdfs = dataTupleUrl.map(function (item) {
    return { image: { src: item } }
  })

  $('imgs').data = sdfs

  // $('matrix').scrollTo({
  //   indexPath: $indexPath(0, 0),
  //   animated: false
  // })
}


function save(resp, tag, url) {
  if (tag == 0) {
    $clipboard.image = resp.image
    $ui.toast('已经复制到剪贴板')
  } else {
    		let t = setInterval(() => {
              $keyboard.moveCursor(1);
              if ($keyboard.hasText) $keyboard.delete()
              else clearInterval(t)
            }, 10);
    $ui.menu({
      items: ['分享', '保存到相册', '收藏'],
      handler: function (title, idx) {
        switch (idx) {
          case 0: // 分享
            {
              $share.sheet(resp.image)
            }
            break
          case 1: // 保存到相册
            {
              $photo.save({
                data: resp,
                handler: function (success) {
                  $ui.toast('已经保存到相册')
                }
              })
            }
            break
          case 2: // 收藏
            {
              tool.setFavorites(url, resp)
            }
            break
        }
      }
    })
  }
}