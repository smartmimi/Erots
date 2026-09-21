/**erots
id: 696d04ba4a8d1172087ad1bf
build: 1
*/
const XLSX = require("xlsx");

let state = {
  rawData: [],
  columns: [],
  selectedRows: [],
  selectedVals: [],
  pivotResult: [],
  chartType: "bar"
};

$ui.render({
  props: { title: "数据透视 Pro - 完美版" },
  views: [
    {
      // 列表部分：使用自定义模板确保多行文本显示
      type: "list",
      props: {
        id: "res_list",
        rowHeight: 60,
        bgcolor: $color("white"),
        template: {
          views: [
            {
              type: "label",
              props: {
                id: "main_label",
                lines: 0, // 关键：允许无限换行
                font: $font(".SFUI-Semibold", 11),
                textColor: $color("#333")
              },
              layout: (make, view) => {
                make.left.right.inset(15);
                make.top.inset(10);
              }
            },
            {
              type: "label",
              props: {
                id: "sub_label",
                lines: 0,
                font: $font(".SFUI-Semibold", 9),
                textColor: $color("gray")
              },
              layout: (make, view) => {
                make.left.right.inset(15);
                make.top.equalTo($("main_label").bottom).offset(5);
                make.bottom.inset(10);
              }
            }
          ]
        }
      },
      layout: (make, view) => {
        make.left.top.bottom.inset(0);
        make.width.equalTo(view.super).multipliedBy(0.65);
      }
    },
    {
      type: "web",
      props: { id: "res_chart", hidden: true },
      layout: (make, view) => {
        make.left.top.bottom.inset(0);
        make.width.equalTo(view.super).multipliedBy(0.65);
      }
    },
    {
      type: "view",
      props: { id: "right_panel", bgcolor: $color("#F9F9F9") },
      layout: (make, view) => {
        make.right.top.bottom.inset(0);
        make.left.equalTo($("res_list").right);
      },
      views: [
        {
          type: "button",
          props: {
            title: "📂 导入 Excel",
            font: $font(".SFUI-Semibold", 11),
            bgcolor: $color("#007AFF"),
            radius: 8
          },
          layout: make => {
            make.top.left.right.inset(10);
            make.height.equalTo(36);
          },
          events: { tapped: () => openExcel() }
        },
        {
          type: "button",
          props: {
            id: "btn_rows",
            font: $font(".SFUI-Semibold", 11),
            title: "选择行字段",
            bgcolor: $color("white"),
            titleColor: $color("#333"),
            radius: 5,
            borderWidth: 0.5,
            borderColor: $color("#DDD")
          },
          layout: make => {
            make.top.inset(60);
            make.left.right.inset(10);
            make.height.equalTo(36);
          },
          events: { tapped: () => showFieldPicker("rows") }
        },
        {
          type: "button",
          props: {
            id: "btn_vals",
            font: $font(".SFUI-Semibold", 11),
            title: "选择数值字段",
            bgcolor: $color("white"),
            titleColor: $color("#333"),
            radius: 5,
            borderWidth: 0.5,
            borderColor: $color("#DDD")
          },
          layout: make => {
            make.top.inset(105);
            make.left.right.inset(10);
            make.height.equalTo(36);
          },
          events: { tapped: () => showFieldPicker("vals") }
        },
        {
          type: "button",
          props: {
            title: "🔄 开始计算",
            font: $font(".SFUI-Semibold", 11),
            bgcolor: $color("#34C759"),
            radius: 10
          },
          layout: make => {
            make.top.inset(160);
            make.left.right.inset(10);
            make.height.equalTo(36);
          },
          events: { tapped: () => runPivot() }
        },
        {
          type: "tab",
          props: { items: ["柱图", "饼图", "折线"], index: 0 },
          layout: make => {
            make.top.inset(220);
            make.left.right.inset(10);
            make.height.equalTo(36);
          },
          events: {
            changed: sender => {
              const types = ["bar", "pie", "line"];
              state.chartType = types[sender.index];
              renderECharts();
            }
          }
        },
        {
          type: "button",
          props: {
            title: "📤 分享/保存结果",
            font: $font(".SFUI-Semibold", 11),
            bgcolor: $color("#5856D6"),
            radius: 10
          },
          layout: make => {
            make.top.inset(270);
            make.left.right.inset(10);
            make.height.equalTo(36);
          },
          events: { tapped: () => shareResult() }
        },
        {
          type: "label",
          props: {
            id: "info_label",
            text: "Ready",
            font: $font(10),
            //color: $color("silver"),
            align: $align.center
          },
          layout: make => {
            make.bottom.inset(10);
            make.left.right.inset(10);
          }
        }
      ]
    }
  ]
});

// --- 数据处理逻辑 ---

function openExcel() {
  $drive.open({
    handler: file => {
      if (!file) return;
      const wb = XLSX.read(new Uint8Array(file.byteArray), { type: "array" });
      const json = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
      if (json.length > 0) {
        state.rawData = json;
        state.columns = Object.keys(json[0]);
        $ui.toast("导入成功");
      }
    }
  });
}

function showFieldPicker(type) {
  if (!state.columns.length) return;
  const target = type === "rows" ? state.selectedRows : state.selectedVals;
  const items = state.columns.map(c =>
    target.indexOf(c) > -1 ? "✔️" + c : c
  );
  $ui.menu({
    items: items,
    handler: (title, idx) => {
      const field = state.columns[idx];
      const p = target.indexOf(field);
      if (p > -1) target.splice(p, 1);
      else target.push(field);
      $(type === "rows" ? "btn_rows" : "btn_vals").title =
        target.length > 0 ? target.join("+") : "点击选择";
    }
  });
}

function runPivot() {
  if (!state.selectedRows.length || !state.selectedVals.length)
    return $ui.alert("请选择维度和数值");

  let map = {};
  state.rawData.forEach(item => {
    // --- 核心改动：忽略合计/NA数据 ---
    let rowKeyParts = [];
    let isInvalid = false;
    for (let r of state.selectedRows) {
      let val = String(item[r] || "");
      // 正则匹配：如果是 N/A, 合计, 总计, 或空值，标记为无效
      if (/N\/A|合计|总计|Total|Sum|^$/i.test(val)) {
        isInvalid = true;
        break;
      }
      rowKeyParts.push(val);
    }
    if (isInvalid) return; // 直接跳过

    let key = rowKeyParts.join(" / ");
    if (!map[key]) {
      map[key] = {};
      state.selectedVals.forEach(v => (map[key][v] = 0));
    }
    state.selectedVals.forEach(v => {
      let n = parseFloat(String(item[v]).replace(/,/g, ""));
      map[key][v] += isNaN(n) ? 0 : n;
    });
  });

  state.pivotResult = Object.keys(map).map(k => ({ label: k, values: map[k] }));

  // --- 列表渲染：匹配模板 ID ---
  const listData = state.pivotResult.map(i => {
    let detail = state.selectedVals
      .map(v => v + ": " + i.values[v].toLocaleString())
      .join("\n");
    return {
      main_label: { text: i.label },
      sub_label: { text: detail }
    };
  });

  $("res_chart").hidden = true;
  $("res_list").hidden = false;
  $("res_list").data = listData;
  $("info_label").text = "已生成 " + listData.length + " 条数据";
  $ui.toast("计算完成");
}

function renderECharts() {
  if (!state.pivotResult.length) return;
  const firstV = state.selectedVals[0];
  const names = state.pivotResult.map(i => i.label);
  const vals = state.pivotResult.map(i => i.values[firstV]);
  const objData = state.pivotResult.map(i => ({
    name: i.label,
    value: i.values[firstV]
  }));

  const html = `<html><head><meta name="viewport" content="width=device-width,initial-scale=1"><script src="https://cdn.staticfile.org/echarts/5.4.3/echarts.min.js"></script></head>
    <body style="margin:0;padding:10px;"><div id="m" style="width:100%;height:95vh;"></div>
    <script>
      var c = echarts.init(document.getElementById('m'));
      c.setOption({
        title: { text: '${firstV} 数据分析', left: 'center' },
        tooltip: { trigger: 'item' },
        color: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272'],
        xAxis: ${
          state.chartType === "pie"
            ? "null"
            : JSON.stringify({
                type: "category",
                data: names,
                axisLabel: { rotate: 45, fontSize: 10 }
              })
        },
        yAxis: ${state.chartType === "pie" ? "null" : '{ type: "value" }'},
        series: [{ 
          type: '${state.chartType}', 
          data: ${
            state.chartType === "pie"
              ? JSON.stringify(objData)
              : JSON.stringify(vals)
          },
          radius: '50%', label: { show: true, fontSize: 10 }
        }]
      });
    </script></body></html>`;

  $("res_list").hidden = true;
  $("res_chart").hidden = false;
  $("res_chart").html = html;
}

// --- 分享功能 ---
function shareResult() {
  const isChart = !$("res_chart").hidden;
  const targetView = isChart ? $("res_chart") : $("res_list");

  $ui.loading(true);
  // 延迟一秒给截图留出渲染时间
  $thread.main({
    delay: 0.5,
    handler: () => {
      const img = targetView.snapshot;
      $ui.loading(false);
      if (img) {
        $share.sheet([img]); // 弹出系统分享菜单，可保存、发微信、存相册
      } else {
        $ui.toast("截图失败，请重试");
      }
    }
  });
}
