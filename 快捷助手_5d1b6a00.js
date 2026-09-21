/**erots
id: 5d1b6a00a91c930074d6f214
build: 3
*/
var data = {
  titles: [
    "Apple  Pay",
    "公交乘车码",
    "支付宝扫码",
    "微信扫一扫",
    "小火箭开关"
  ],
  urls: [
    "shoebox://",
    "alipayqr://platformapi/startapp?saId=200011235",
    "alipayqr://platformapi/startapp?saId=10000007",
    "weixin://scanqrcode",
    "shadowrocket://toggle?autoclose=true"
  ]
}

$ui.menu({
  items: data.titles,
  handler: function(title, idx) {
    $app.openURL(data.urls[idx])
  }
})
