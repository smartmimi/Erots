/**erots
id: 61fded7db7b6217170969793
build: 1
*/
var data = {
  titles: [
    "Apple  Pay",
    "公交乘车码",
    "支付宝扫码",
    "微信扫一扫",
    "小火箭开关",
    "QQ扫一扫",
    "支付宝付款码",
    "支付宝收款码",
    "支付宝乘车码",
    "行程码"
  ],
  urls: [
    "shoebox://",
    "alipayqr://platformapi/startapp?saId=200011235",
    "alipayqr://platformapi/startapp?saId=10000007",
    "weixin://scanqrcode",
    "shadowrocket://toggle?autoclose=true",
    "mqqapi://qrcode/scan_qrcode?version=1&src_type=app",
    "alipay://platformapi/startapp?appId=20000056",
    "alipay://platformapi/startapp?appId=20000123",
    "alipay://platformapi/startapp?appId=200011235",
    "alipay://platformapi/startapp?appId=2021002170600786"
  ]
}

$ui.menu({
  items: data.titles,
  handler: function(title, idx) {
    $app.openURL(data.urls[idx])
  }
})
