<template>
    <div class="container">
        <div class="content">
          <header class="top-bar">
        <router-link class="back-btn" to="/home">
            <div class="back-btn"></div>
        </router-link>
        <div class="headline">学习记录</div>
          </header>
       <div class="head-bar">
          <div class="bar"></div>
          <span class="headline-small">学习折线图</span>
      </div>
      <div class="chart">
 <VueECharts :option="chartOption" style="height:100%;width:100%;" />
      </div>

      <div class="head-bar">
          <div class="bar"></div>
          <span class="headline-small">每日记录</span>  
      </div>
      <div class="list">
       <div class="stat-list-date">
        <div
          v-for="item in Statlist"
          :key="item.id"
          class="stat-item">
          {{ item.title }}
        </div>
        <div v-if="Statlist.length === 0" class="empty-hint">
          暂无记录
        </div>
      </div>
      <div class="stat-list-number">
        <div
          v-for="item in Statlist"
          :key="item.id"
          class="stat-item">
          {{ item.number }}题
        </div>
      </div>
      </div>
    </div>
    </div>
</template>



<script setup>
import VueECharts from 'vue-echarts'
import { ref } from 'vue'
// 注册渲染器（canvas，推荐）
import * as echarts from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
// 注册必要的组件
import { LineChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent, LegendComponent } from 'echarts/components'

echarts.use([
  CanvasRenderer,
  LineChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent
])
const Statlist = ref([
    {id:1, title:'2023-08-01', number:'100'},
    {id:2, title:'2023-08-02', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},

{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
{id:1, title:'2023-08-01', number:'100'},
  ])

// 模拟数据：x轴为日期，y轴为每日题数
const dates = ['08-01', '08-02', '08-03', '08-04', '08-07']
const questionCounts = [12, 25, 20, 18, 100]

// Echarts 配置项
const chartOption = ref({
  title: {
    text: '每日学习题数统计',
    left: 'center'
  },
  tooltip: { trigger: 'axis' },
   grid: {
    top: 55,      // 标题到图的距离（可调整为更小）
    bottom: 20,   // 图表底部边距（默认是60，你设20~30会紧凑很多）
     left: '8%',     // 左侧，防止数字被切掉
     right: '3%'    
  },
  xAxis: {
    type: 'category',
    data: dates
  },
  yAxis: {
    type: 'value',
    name: '题数'
  },

  series: [{
    name: '题数',
    type: 'line',
    data: questionCounts,
    smooth: true, // 曲线平滑
    symbol: 'circle', // 数据点样式
    symbolSize: 8,
    lineStyle: {
    // color: '#ff6b81', // 折线颜色
    // width: 4          // 线宽（可选）
  },
  }]
})
</script>

<style scoped>
.container{
    position: fixed;
  inset: 0;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
}
.content{
  width: 100vw;
  height: 100vh;
  max-width: 100vw;
  max-height: 100vh;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  pointer-events: auto;
  box-shadow: none;
}

@media (min-width: 1200px) {
  .content {
    width: 420px;
    max-width: 420px;
    height: 99vh;
    max-height: 99vh;
    border-radius: 22px;
    box-shadow: 0 0 16px 2px rgba(0,0,0,0.08);
  }}

.top-bar {
  position: relative;
  width: 100%;
  height: 4%;
  display: flex;
  align-items: center;
  margin-top: 7%;
  margin-bottom: 0;
  padding: 0 0;
  /* 取消grid，改为flex+absolute定位 */
}
.back-btn {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  background-image: url('../assets/back.png');
  height: 100%;
  width: 36px; /* 控制返回按钮宽度 */
  background-size: contain;
  background-repeat: no-repeat;
}
.headline {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-size: 120%;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
  width: max-content;
}
.head-bar{
    display: flex;
    align-items: center;
    height: 6%;
    margin: 3% 3% 0% 3%;
    gap:6%
}
.bar {
  width: 5%;
  max-width: 13px;
  height: 65%;
  border-radius: 6px;
  background: #bdbdbd;
}
.headline-small{
    font-size: 110%;
    font-weight: 600;
}
.chart{
    width: 90%;
    margin-left: 5%;
    height: 30%;
    display: flex;
    align-items: center;
  justify-content: center;
}
.list{
    width: 84%;
    height: 43%;
    margin-left: 8%;
    margin-right: 8%;
    overflow-y: scroll;
    display: grid;
    grid-template-columns: 1fr 1fr;
    justify-content: space-between;

}
.stat-list-date {
    width: 100%;
    height: 100%;
    text-align: left;

  /* margin: 8% 3% 0 8%; */
  /* overflow-y: scroll; */
}
.stat-list-number {
    width: 100%;
    height: 100%;
    text-align: right;

  /* margin: 8% 3% 0 8%; */
  /* overflow-y: scroll; */
}
.stat-item {
  font-size: 130%;
  font-weight: 600;
  color: #aaa9a9;
  padding: 5% 0 1.5% 0;
  border-bottom: 3px solid #eaeaea;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.empty-hint {
  color: #bbb;
  text-align: left;
  margin: 10% 0 0 0;
    border-bottom: 3px solid #eaeaea;
  font-size: 120%;
}
</style>
