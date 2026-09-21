/**erots
id: 5e7e05998fe9ac000887b0dc
build: 1
*/
const username = ""
const password = ""

const resp = await $http.post({
  url: "http://wx.jtw.beijing.gov.cn/wx/app/weixin/urban/carIndex/applyStatus/car",
  header: { "Content-Type": "application/x-www-form-urlencoded" },
  body: { "telephone": username, "passwd": password }
})

$ui.render({
  props: { title: "小客车指标" },
  views :[{
    type: "web",
    props: { html: resp.data },
    layout: $layout.fill
  }]
})
