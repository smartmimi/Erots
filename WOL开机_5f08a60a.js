/**erots
id: 5f08a60a6326ee0008ae744f
build: 2
*/
var mac="MAC地址"
var ip_fqdn="IP地址或域名"
var subnet_mask="255.255.255.255"
var port="端口"
var secureon=null//需要密码时设置
var get_url="https://www.depicus.com/wake-on-lan/woli?m="+mac.split('-').join('')+"&i="+ip_fqdn+"&s="+subnet_mask+"&p="+port

console.log(get_url)
//可视
//$ui.render({
//  views: [
//  {
//  type: "web",
//  props: {
//    url: get_url
//  },
//  layout: $layout.fill
//}]}
//)


$http.post({
    url: "https://www.depicus.com/wake-on-lan/woli-ajax.php",
    header: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/83.0.4103.116 Safari/537.36",
        "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
        "referer": "https://www.depicus.com/wake-on-lan/woli"
    },
    body: {
        "macaddress": mac,
        "ip": ip_fqdn,
        "subnet": subnet_mask,
        "port": port,
        "secureon": secureon
    },
    handler: function (resp) {
        var data = resp.data
        console.log(data)
        var t=data["line0"]
        var v=null
        if(t.search("error")==-1){
            t="发送成功"
            v=data["line0"]
        }else{
            t="错误"
            v=data["line0"]
        }
        $push.schedule({
            title:t,
            body: v
        })
    }
})

