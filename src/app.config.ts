export default defineAppConfig({
  pages: [
    'pages/assetDashboard/index',
    'pages/smartAllocator/index',
    'pages/trade/index',
    'pages/record/index'
  ],
  tabBar: {
    color: '#666666',
    selectedColor: '#1677ff',
    list: [
      { pagePath: 'pages/assetDashboard/index', text: '资产驾驶舱' },
      { pagePath: 'pages/smartAllocator/index', text: '智能配置器' },
      { pagePath: 'pages/trade/index', text: '交易页面' },
      { pagePath: 'pages/record/index', text: '账本视图' }
    ]
  },
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
  }
})
