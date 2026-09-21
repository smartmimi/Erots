/**erots
id: 5e5e2d4273f4b700096483c3
build: 1
*/
/*
 * @Author: chengfu
 * @Date: 2020-03-02 14:07:54
 * @LastEditors: chengfu
 * @LastEditTime: 2020-03-02 15:22:24
 * @Description: file content
 * 
 */
$http.request({
    method: "POST",
    url: "https://v1.alapi.cn/api/mryw/",
    body: {
    },
    handler: function(resp) {
        if(resp.data.code == 200){

            var data = resp.data.data
            var html = `
        每日一文
    ------------------
    《${data.title}》-${data.author}
    ------------------
        ${data.content}
            `
            var html = html.replace(/\<p\>/g,'');
                
            var html = html.replace(/\<\/p\>/g,`
        `)
            console.log(html)
            
            $clipboard.set({
                "type": "public.plain-text",
                "value": html
            })
            $keyboard.insert(html)
            $ui.toast("已复制到剪切板，请在输入框粘贴！")
            var speaker = $text.speech({
                text: html,
                rate: 0.5,
                language: "zh-CN", // optional
            })
        }
    }
  })