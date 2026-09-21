/**erots
id: 5ced35e6c8959c0069efc6cc
build: 1
*/
$ui.render({
  props: {
    title: "GPS"
  },
  views: [
    {
      type: "label",
      props: {
        id: "gps",
        lines: 0,
      },
      layout: function(make, view) {
        make.center.equalTo(view.super)
      }
    }
  ]
})

$location.startUpdates({
  handler: function(resp) {
    var lat = resp.lat
    var lng = resp.lng
    var alt = resp.alt
    $("gps").text = "纬度: " + lat + "\n经度: " + lng
  }
})
