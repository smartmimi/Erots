/**erots
id: 5d1cb040c8959c007066cef2
build: 2
*/
$ui.render({
  props: {
    id: "mainView",
  },
  views: [
    {
      type: "web",
      props: {
        id: "web",
        url: "https://jichou.shadiao.app/"
      },
      layout: $layout.fill,
      events: {
        didSendRequest: function(request) {
          var method = request.method
          var url = request.url
          var header = request.header
          var body = request.body
          $console.info("hbbbbb")
        }
      }
    },
  ]
});

var timer = $timer.schedule({
  interval: 3,
  handler: function() {
//    $("web").
  }
})
