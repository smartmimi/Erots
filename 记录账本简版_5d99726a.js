/**erots
id: 5d99726a2c4b040008075a27
build: 4
*/
//by iao423
//邮箱:vip9987@icloud.com
//http//iao423.com
//2019.10.06
function outtt(){
  
$ui.push({views: [{
      type: "input",
      props: {
        placeholder: $l10n("支出金额")
      },
      layout: function (make) {
make.top.inset(130);
        make.left.inset(10)
        make.right.inset(10)
        make.height.equalTo(32)
      },
      events: {
        ready: function (sender) {
          //sender.focus()
          if ($clipboard.text == undefined) {
  
          } else {
            //sender.text = $clipboard.text
          }
        },
        returned: function (sender) {
          if (sender.text == "") {
            sender.blur()
            return
          }
var tet = $cache.get("sample");
var tat = tet.a;
var tatt= Number(tet.b)+Number(sender.text);
          $cache.set("sample", {
            "a":tat,
            "b": tatt,
          })
          sender.text = ""
 $ui.toast("已记录，即将返回主页面")
$delay(1, function() {
  auu()
})
        }
      }
    },
]
//记录支出金额页面相关
})
}
function newss(){

  
 
$ui.push({views: [{
      type: "input",
      props: {
        placeholder: $l10n("收入金额")
      },
      layout: function (make) {
make.top.inset(130);
        make.left.inset(10)
        make.right.inset(10)
        make.height.equalTo(32)
      },
      events: {
        ready: function (sender) {
          //sender.focus()
          if ($clipboard.text == undefined) {
  
          } else {
            //sender.text = $clipboard.text
          }
        },
        returned: function (sender) {
          if (sender.text == "") {
            sender.blur()
            return
          }
var tet = $cache.get("sample");
var tat = tet.b;
var tata=Number(tet.a)+Number(sender.text);
          $cache.set("sample", {
            "a": tata,
"b":tat,
          })
          sender.text = "" ,$ui.toast("已记录，即将返回主页面")
$delay(1, function() {
  auu()
})
        }
      }
    },
]

})
}
//记录收入页面金额相关
/*make.height.equalTo(40);
make.top.inset(190);
          make.left.right.inset(10);*/

function auu(){


var tet = $cache.get("sample");
//var wu = tet.b;
if (tet == undefined) {
   $cache.set("sample", {
                "a":"0",
                "b": "0",
          })
}
//读取缓存金额数据,失败的话重置数据为0

var tet = $cache.get("sample");
//再次读取缓存金额数据

$ui.render({


views: [{
  layout: $layout.fill,
      views: [{
        type: "label",
        props: {
          id: "wq",
          text: "支出总额"+tet.b,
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
          id: "wq",
          text: "收入总额"+tet.a,
          font: $font('AlNile', 40),
          textColor: $color("#000000"),
  
          lines: 0
        },
        layout: function(make, view) {
        make.centerX.equalTo(view.super)
          make.top.inset(150)
        },
        
         
      }]
    },
    {
      type: "button",
      props: {
        title: "收入"
      },
      layout: function(make, view) {
        make.center.equalTo(view.super)
        make.width.equalTo(164)
make.top.inset(410);
make.height.equalTo(30);
make.left.inset(80);
make.right.inset(210);
      },
      events: {
        tapped: function(sender) {
         newss()


        }
      }

    },{
  type: "button",
  props: {
    title: "支出"
  },
  layout: function(make, view) {
    make.center.equalTo(view.super)
make.top.inset(410);
make.height.equalTo(30);
make.left.inset(210);
make.right.inset(80);
  },
events: {
        tapped: function(sender) {
         outtt()


        }
      }
},
    {
      type: "button",
      props: {
        title: "重置数据"
      },
      layout: function(make, view) {
        make.center.equalTo(view.super)
        make.width.equalTo(164)
make.top.inset(470);
make.height.equalTo(30);
make.left.inset(80);
make.right.inset(80);
      },
      events: {
        tapped: function(sender) {
            $cache.set("sample", {
                         "a":"0",
                         "b": "0",
                   })
$ui.alert("数据已归零！")
auu()

        }
      }

    },
  ]
})

}
auu()
