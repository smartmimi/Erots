/**erots
id: 5e9036a8a5a0f50008a5addf
build: 1
*/
function tt() {
  var tet = $cache.get("sample");
  //var wu = tet.b;
  if (tet == undefined) {
    news()

  }
  //读取不到阿里小号就会跳转重置号码

}
function news1(){
  var tet = $cache.get("sample");
var tat = tet.a;
    $ui.alert(tat)
}

function newss() {

  var tet = $cache.get("sample");
  var tat = tet.a;

  $input.text({
    type: $kbType.number,
    placeholder: "请输入要拨打的号码",
    handler: function(text) {
      $system.call(tat + "," + text + "#")
    }
  })

}
//拨号器页面相关
function ww() {
  var tet = $cache.get("sample");
  var tat = tet.a;

  var text = $clipboard.text

  var str = text.replace(/[^0-9]/ig, "");
  var a1 = Number(str);
  $system.call(tat + "," + a1 + "#")
}


function news() {

  $input.text({
    type: $kbType.number,
    placeholder: "请输入你的阿里小号",
    handler: function(text) {
      $cache.set("sample", { "a": text, })
      $ui.alert("操作完成！")
    }
  })

}

function wu1() {
  var tet = $cache.get("sample");
  var tat = tet.a;
  $contact.pick({
    multi: false,
    handler: function(contact) {
      var numbers = []
      for (var i in contact.phoneNumbers) {
        var numberOrig = contact.phoneNumbers[i].content
        var number = numberOrig.replace(/-/g, "")
        number = number.replace(/\s/g, "")
        numbers.push(number)
      }
      $system.call(tat + "," + numbers + "#")
    }
  })
}
//重置阿里小号页面相关
tt()

$ui.render({
      props: {

        //navBarHidden: 1,
        statusBarHidden: 1,
//bgcolor: $color("#545454"),
      },
      views: [{
          layout: $layout.fill,
          views: [{
            type: "label",
            props: {
              id: "wq",
              text: "",
              font: $font('AlNile', 20),
              textColor: $color("#bbbcbf"),
              lines: 0
            },
            layout: function(make, view) {
              make.centerX.equalTo(view.super)
              make.top.inset(20)
            }
          }]
        },
        {
          type: "button",
          props: {
            title: "输入号码",
            id: "as",
            bgcolor: $color("#FFB6C1"),
          },
          layout: function(make, view) {

            make.top.equalTo($("wq").bottom).inset(0)
            make.centerX.equalTo(view.super)
            make.height.equalTo(50)
            make.width.equalTo(80)
          },
          events: {
            tapped: function(sender) {
              
newss()
            }

          }
        },
        {
            type: "button",
            props: {
                title: "拨剪切板",
                id: "we",
                bgcolor: $color("#C71585"),
             },
           layout: function(make, view) {
    
               make.top.equalTo($("wq").bottom).inset(0)
               make.right.equalTo($("as").left).inset(40)
               make.height.equalTo(50)
                        make.width.equalTo(80)
             },
            events: {
                tapped: function (sender) {
               ww()
                }
            }
        },
                    {
        type: "button",
        props: {
            title: "查看小号",
            id: "ad",
            bgcolor: $color("#0000CD"),
        },
layout: function(make) {

           make.top.equalTo($("wq").bottom).inset(100)
                      make.left.equalTo($("as").right).inset(40)
                      make.height.equalTo(50)
                               make.width.equalTo(80)
         },
        events: {
            tapped: function (sender) {
           news1()
            }
        }
      },
            {
        type: "button",
        props: {
            title: "通讯录",
            id: "ad",
            bgcolor: $color("#0000CD"),
        },
layout: function(make) {

           make.top.equalTo($("wq").bottom).inset(0)
                      make.left.equalTo($("as").right).inset(40)
                      make.height.equalTo(50)
                               make.width.equalTo(80)
         },
        events: {
            tapped: function (sender) {
           wu1()
            }
        }
      },
      {
          type: "button",
          props: {
            title: "重置号码",
            id: "as",
            bgcolor: $color("#6B4226"),
          },
          layout: function(make, view) {

            make.top.equalTo($("wq").bottom).inset(100)
            make.centerX.equalTo(view.super)
            make.height.equalTo(50)
            make.width.equalTo(80)
          },
          events: {
            tapped: function(sender) {
              news()

            }

          }
        },
      {
            type: "button",
            props: {
                title: "AMMM",
                id: "we",
                bgcolor: $color("#C71585"),
             },
           layout: function(make, view) {
    
               make.top.equalTo($("wq").bottom).inset(100)
               make.right.equalTo($("as").left).inset(40)
               make.height.equalTo(50)
                        make.width.equalTo(80)
             },
            events: {
                tapped: function (sender) {
                $app.openURL("facetime://")
                }
            }
        },
        ]
      })