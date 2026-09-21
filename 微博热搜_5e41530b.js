/**erots
id: 5e41530bf94e0f0008375126
build: 5
*/
//微博热搜1.0  QQ：363302841 欢迎交流
// 2020.2.10 已知bug:首次运行会报错
//ver 1.0.1 首次运行alert初始化，再次运行正常；修复列表更新问题;修复时间显示错误 2020.2.11
//ver 1.0.2 优化程序逻辑；修复bug 2020.2.14

//MAIN
var url = 'http://s.weibo.com/top/summary?'

var jsonfile = $file.exists("wb.json")
if(jsonfile==false){
  var html = await gethtml(url)
  writejson(html)
}
timepd()

await writejson(await gethtml(url))
var wb = JSON.parse(readjson())
var freshtime = getfreshtime()
var data = getdata(wb)
mklist(data, freshtime)


//获取html
async function gethtml(url){
  var resp = await $http.get(url)
  //console.log(resp.data)
  return resp.data
}


//写入wb.json
//正则表达式
async function writejson(html){
  var re = /ranktop">(.*?)<.*?href="(.*?)".*?blank">(.*?)<.*?span>(\d+)</imgs
  var retop = /icon-top.*?href="(.*?)".*?blank">(.*?)</imgs
  var top = retop.exec(html)
  var an = {
   rank: "0",
   title: top[2],
   hot: "",
   link: "http://s.weibo.com/" + top[1]
 }
  var wbs = new Array(an)
  function wrobj(rank, link, title, hot){
    this.rank = rank,
    this.link = 'http://s.weibo.com/' + link,
    this.title = title,
    this.hot = hot
  }
  while (result = re.exec(html)){
    const rank = result[1]
    const link = result[2]
    const title = result[3]
    const hot = result[4]
    wbs.push(new wrobj(rank, link, title, hot))   
      //console.log(wb)
  }
  var wb = JSON.stringify(wbs)
  //console.log(wbs)
  await $file.write({
    data: $data({string: wb}),
    path: "wb.json"
  })
}

//读取json
function readjson(){
  wb = $file.read('wb.json').string
  return wb
}

//获取当前时间
function get_timenow(){
  var date = new Date()
  var time0 = {
    year: date.getFullYear(),
    month: date.getMonth()+1,
    day: date.getDate(),
    hour: date.getHours(),
    minute: date.getMinutes()
  }
  return time0
}

//格式化时间
function formattime(time0){
  var time = time0.minute + time0.hour*60 + time0.day*24*60 + time0.month*30*24*60 + time0.year*10000
  return time
}

//写入时间文件
function writetimelog(){
  var time0 = get_timenow()
  $file.write({
    data: $data({string: JSON.stringify(time0)}),
    path: "time"
  })
}

//读取日志时间
function get_timelog(){
  const log = $file.read('time')
  const time = JSON.parse(log.string)
  return time
}


//更新日志时间
async function timepd(){
  var dir = $file.exists("time")
  if (dir==false){
    $file.write({
      data: $data({string: '{"year":2020,"month":0,"day":10,"hour":0,"minute":0}'}),
      path: "time"
    })
  }
  var timelog = formattime(get_timelog())
  var timenow = formattime(get_timenow())
  if (timenow-timelog>0){
    //console.log("1")
    writetimelog()
    return 1
  } else {
    //console.log("0")
    return 0
    }
  }

//获取更新时间
function getfreshtime(){
  var time0 = get_timelog()
  if (parseInt(time0.minute)<10){
    var min = "0" + String(time0.minute)
  } else {
    min = String(time0.minute)
  }
  var freshtime = String(time0.year + "-" + time0.month + "-" + time0.day + " " + time0.hour + ":" + min)
  return freshtime
}


//生成data
function getdata(wb){
  var arr = new Array()
  var titles = wb.map(function(item){
    return item.title
  })
  var hots = wb.map(function(item){
    return item.hot
  })
  var links = wb.map(function(item){
    return item.link
  })
  for(var i=0;i<50; i++){
    //console.log(i)
    var wbs = {
      rankid:{
        text: String(i) + ".> " + titles[i]
      },
      number: {
        text: hots[i]
      },
      link: links[i]
    }
    arr.push(wbs)
  }
  return arr
}


//生成列表
function mklist(data, freshtime){
  const template2 = [{
    type: "label",
    props: {
      id: "rankid",
      font: $font(18),
      textColor: $color("blue")
    },
    layout: (make, view) => {
      make.left.equalTo(15)
      make.centerY.equalTo(view.super)
      }
    },
    {
      type: "label",
      props: {
        id: "number",
        align: $align.center,
        textColor: $color("gray"),
        font: $font("AvenirNextCondensed-Italic", 12)
      },
      layout: (make, view) => {
        make.centerY.equalTo(view.super)
        make.right.inset(15)
      },
    }
  ]

  $ui.render({
    views: [{
      type: "list",
      props: {
        template: template2,
        data: data,
        header: {
          type: "label",
          props: {
            height: 60,
            text: "  微博热搜",
            align: $align.natural,
            font: $font("bold", 30)
          }
        },
        footer: {
          type: "label",
          props: {
            text: freshtime + "更新",
            align: $align.center,
            font: $font(12),
            textColor: $color("gray")
          }
        },
        rowHeight: 50
      },
      layout: $layout.fill,
      events: {
        didSelect: function(sender, indexPath, data){
           $ui.push({
             props: {
               title: data.title
             },
             views: [{
               type: "web",
               props: {
                 url: data.link
               },
               layout: $layout.fill
             }]
           })
         }
        }
    }]
  })
}
