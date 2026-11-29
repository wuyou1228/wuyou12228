export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/booking/index',
    'pages/activity/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    backgroundColor: '#f6f7fb',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: '故障任务实验室',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#8b91a5',
    selectedColor: '#5b5bd6',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '商城下单',
        iconPath: 'assets/tabbar/mall.svg',
        selectedIconPath: 'assets/tabbar/mall-selected.svg'
      },
      {
        pagePath: 'pages/booking/index',
        text: '门店预约',
        iconPath: 'assets/tabbar/booking.svg',
        selectedIconPath: 'assets/tabbar/booking-selected.svg'
      },
      {
        pagePath: 'pages/activity/index',
        text: '活动报名',
        iconPath: 'assets/tabbar/activity.svg',
        selectedIconPath: 'assets/tabbar/activity-selected.svg'
      }
    ]
  }
})
