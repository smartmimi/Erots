/**erots
id: 5e1c039df94e0f0008226996
build: 4
*/

function outtt(){
  var tet = $cache.get("sample");
var tat = tet.a;


function dated() {


var jk = [
  { name: "中国联通", code: "10010" },
  
   
]

$ui.menu({
  items: jk.map(function(item) { return item.name }),
  handler: function(title, idx) {
    $system.call(jk[idx].code)
  }
})
}
dated()

//预置号码页面相关

}
function wu1(){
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
                numbers.push(number)}
$system.call(tat+","+numbers+"#")
   }
})
}
function ww(){
var tet = $cache.get("sample");
var tat = tet.a;

var text = $clipboard.text

var str=text.replace(/[^0-9]/ig,"");
var a1=Number(str);
$system.call(tat+","+a1+"#")
}

function newss(){

var tet = $cache.get("sample");
var tat = tet.a;

   $input.text({
    type: $kbType.number,
    placeholder: "请输入要拨打的号码",
    handler: function (text) {
    $system.call(tat+","+text+"#")
  }
})

}
//拨号器页面相关

function news(){

  
 


  $input.text({
    type: $kbType.number,
    placeholder: "请输入你的阿里小号",
    handler: function (text) {
    $cache.set("sample", {"a":text,})
    $ui.alert("操作完成！")
    }
  })
  
}


function news1(){
  var tet = $cache.get("sample");
var tat = tet.a;
    $ui.alert(tat)
}



//重置阿里小号页面相关

function tt(){
  var tet = $cache.get("sample");
//var wu = tet.b;
if (tet == undefined) {
   news()
          
}
//读取不到阿里小号就会跳转重置号码

}

function auu(){


$ui.render({


views: [{
  layout: $layout.fill,
      views: [{
        type: "label",
        props: {
          id: "wq",
          text: "阿里小号",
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
          text: "专用拨号器",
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
        title: "拨号器"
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
    title: "预置"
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
        title: "查看阿里小号的号码"
      },
      layout: function(make, view) {
        make.center.equalTo(view.super)
        make.width.equalTo(164)
make.top.inset(530);
make.height.equalTo(30);
make.left.inset(80);
make.right.inset(80);
      },
      events: {
        tapped: function(sender) {
            news1()



        }
      }

    },
    {
      type: "button",
      props: {
        title: "重置阿里小号的号码"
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
            news()



        }
      }

    },{
      type: "button",
      props: {
        title: "打剪切板"
      },
      layout: function(make, view) {
        make.center.equalTo(view.super)
        make.width.equalTo(164)
make.top.inset( 350);
make.height.equalTo (30);
make.left.inset(80);
make.right.inset(210);
      },
      events: {
        tapped: function(sender) {
            ww()



        }
      }

    },{
  type: "button",
  props: {
    title: "通讯录"
  },
  layout: function(make, view) {
    make.center.equalTo(view.super)
make.top.inset(350);
make.height.equalTo(30);
make.left.inset(210);
make.right.inset(80);
  },
events: {
        tapped: function(sender) {
         wu1()


        }
      }
},
  ]
})
//页面生成
tt()
//检测是否存在阿里小号尺寸号码
}
auu()
//运行主页面
