/**erots
id: 5e5e7a3c73f4b7000964b57d
build: 1
*/
/*
 * @Author: chengfu
 * @Date: 2020-03-03 23:21:54
 * @LastEditors: chengfu
 * @LastEditTime: 2020-03-03 23:22:24
 * @Description: file content
 * 
 */


async function meiriyiju(params) {
    var data = await $http.get({
        url: "https://api.ooopn.com/ciba/api.php"
    })
    return data.data
}


meiriyiju().then(function(yijudata){
  console.log(yijudata)
    var html =`
        ${yijudata["ciba-en"]}
        ${yijudata.ciba}
                     
            `;
            console.log(html)
    $clipboard.set({
                    "type": "public.plain-text",
                    "value": html
                })
                $keyboard.insert(html)
                $ui.toast("已复制到剪切板，请在输入框粘贴！")
                
               
})
