/**erots
id: 5d732f30e45a9f00086cc4e4
build: 2
*/


var space = $device.space
var adp=$device.info

$ui.render({
  views: [{
    layout: $layout.fill,
    views: [{
      type: "label",
      props: {
        id: "wq",
        text: "昵称:"+adp.name+"       "+"系统"+adp.version
  ,
        font: $font('AlNile', 20),
        textColor: $color("#000000"),

        lines: 0
      },
      layout: function(make, view) {
      make.centerX.equalTo(view.super)
        make.top.inset(20)
      },
      
       
    }]
  },
{
    layout: $layout.fill,
    views: [{
      type: "label",
      props: {
        id: "wq",
        text: "剩余内存:"+space.disk.free.string+"  "+"全部内存"+space.disk.total.string
 ,
        font: $font('AlNile', 20),
        textColor: $color("#000000"),

        lines: 0
      },
      layout: function(make, view) {
      make.centerX.equalTo(view.super)
        make.top.inset(60)
      },
      
       
    }]
  },
]

})
