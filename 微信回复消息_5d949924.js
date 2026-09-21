/**erots
id: 5d9499242c4b040008ff4e2d
build: 2
*/
let cli = $clipboard.text
let rep = "\n—————————————\n"
let ref = "⤷ "
if(cli && cli != "" ) {
  if(cli.indexOf(rep) < 0) {
    let res = ref + cli + rep
    $clipboard.text = res
    $ui.toast("生成成功")
    $delay(0.3, function() {
      $app.openURL("wechat://")
    });
    
  } else {
    $ui.alert({
      title: "提示",
      message: "剪切板已经包括了生成消息，是否再次生成？",
      actions: [
        {
          title: "是",
          handler: function() {
    let res = ref + cli + rep
      $clipboard.text = res
      $delay(0.3, function() {
          $app.openURL("wechat://")
        });
          }
        },
        {
          title: "否",
          handler: function() {
            $app.openURL("wechat://")
          }
        }
      ]
    })
  }
  
} else {
  $ui.toast("剪切板无内容")
}
