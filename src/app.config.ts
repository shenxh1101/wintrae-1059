export default defineAppConfig({
  pages: [
    'pages/dashboard/index',
    'pages/inventory/index',
    'pages/promotion/index',
    'pages/tasks/index',
    'pages/report/index',
    'pages/replenishment/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: '智慧零售',
    navigationBarTextStyle: 'black',
    backgroundColor: '#f7f8fa'
  },
  tabBar: {
    color: '#86909c',
    selectedColor: '#ff7d00',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/dashboard/index',
        text: '今日看板'
      },
      {
        pagePath: 'pages/inventory/index',
        text: '商品盘点'
      },
      {
        pagePath: 'pages/promotion/index',
        text: '促销执行'
      },
      {
        pagePath: 'pages/tasks/index',
        text: '员工任务'
      },
      {
        pagePath: 'pages/report/index',
        text: '门店报表'
      }
    ]
  }
})
