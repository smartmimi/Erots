/**erots
id: 5ced36e043e78c0067271556
build: 1
*/


$ui.menu({
  items: ["扫描二维码", "选取相册"],
  handler: function(title, idx) {
    if(idx == 0) {
      $qrcode.scan(function(text) {
        show(text)
      })
    } else {
      $photo.pick({
        handler: function(resp) {
          var image = resp.image
          var text = $qrcode.decode(image)
          show(text)
        }
      })
    }
  }
})

function show(text) {
  $ui.render({
    props: {
      id: "label",
      title: "二维码解析"
    },
    views: [
      {
        type: "text",
        props: {
          text: text,
        },
        layout: $layout.fill
      }
    ]
  })
}