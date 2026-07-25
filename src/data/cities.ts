export interface CityInfo {
  name: string;
  imageUrl: string;
}

export const citiesData = {
  "East China": {
    "Shanghai": [
      { name: "Shanghai", imageUrl: "https://images.pexels.com/photos/2412609/pexels-photo-2412609.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Jiangsu": [
      { name: "Nanjing", imageUrl: "https://images.pexels.com/photos/5619088/pexels-photo-5619088.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Suzhou", imageUrl: "https://images.pexels.com/photos/5619089/pexels-photo-5619089.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Wuxi", imageUrl: "https://images.pexels.com/photos/5619090/pexels-photo-5619090.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Yangzhou", imageUrl: "https://images.pexels.com/photos/5619091/pexels-photo-5619091.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Changzhou", imageUrl: "https://images.pexels.com/photos/5619092/pexels-photo-5619092.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Nantong", imageUrl: "https://images.pexels.com/photos/5619093/pexels-photo-5619093.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Zhejiang": [
      { name: "Hangzhou", imageUrl: "https://images.pexels.com/photos/2412610/pexels-photo-2412610.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Ningbo", imageUrl: "https://images.pexels.com/photos/5619094/pexels-photo-5619094.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Wenzhou", imageUrl: "https://images.pexels.com/photos/5619095/pexels-photo-5619095.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Shaoxing", imageUrl: "https://images.pexels.com/photos/5619096/pexels-photo-5619096.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Jiaxing", imageUrl: "https://images.pexels.com/photos/5619097/pexels-photo-5619097.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Huzhou", imageUrl: "https://images.pexels.com/photos/5619098/pexels-photo-5619098.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Anhui": [
      { name: "Huangshan", imageUrl: "https://images.pexels.com/photos/2412611/pexels-photo-2412611.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Hefei", imageUrl: "https://images.pexels.com/photos/5619099/pexels-photo-5619099.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Wuhu", imageUrl: "https://images.pexels.com/photos/5619100/pexels-photo-5619100.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Fujian": [
      { name: "Xiamen", imageUrl: "https://images.pexels.com/photos/2412612/pexels-photo-2412612.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Fuzhou", imageUrl: "https://images.pexels.com/photos/5619101/pexels-photo-5619101.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Quanzhou", imageUrl: "https://images.pexels.com/photos/5619102/pexels-photo-5619102.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Zhangzhou", imageUrl: "https://images.pexels.com/photos/5619103/pexels-photo-5619103.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Jiangxi": [
      { name: "Nanchang", imageUrl: "https://images.pexels.com/photos/5619104/pexels-photo-5619104.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Lushan", imageUrl: "https://images.pexels.com/photos/2412613/pexels-photo-2412613.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Jingdezhen", imageUrl: "https://images.pexels.com/photos/5619105/pexels-photo-5619105.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ]
  },
  "North China": {
    "Beijing": [
      { name: "Beijing", imageUrl: "https://images.pexels.com/photos/2412614/pexels-photo-2412614.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Tianjin": [
      { name: "Tianjin", imageUrl: "https://images.pexels.com/photos/5619106/pexels-photo-5619106.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Hebei": [
      { name: "Shijiazhuang", imageUrl: "https://images.pexels.com/photos/5619107/pexels-photo-5619107.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Chengde", imageUrl: "https://images.pexels.com/photos/2412615/pexels-photo-2412615.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Qinhuangdao", imageUrl: "https://images.pexels.com/photos/5619108/pexels-photo-5619108.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Zhangjiakou", imageUrl: "https://images.pexels.com/photos/2412616/pexels-photo-2412616.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Shanxi": [
      { name: "Taiyuan", imageUrl: "https://images.pexels.com/photos/5619109/pexels-photo-5619109.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Datong", imageUrl: "https://images.pexels.com/photos/5619110/pexels-photo-5619110.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Pingyao", imageUrl: "https://images.pexels.com/photos/2412617/pexels-photo-2412617.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Inner Mongolia": [
      { name: "Hohhot", imageUrl: "https://images.pexels.com/photos/2412618/pexels-photo-2412618.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Hulunbuir", imageUrl: "https://images.pexels.com/photos/2412619/pexels-photo-2412619.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Ordos", imageUrl: "https://images.pexels.com/photos/5619111/pexels-photo-5619111.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ]
  },
  "Northeast China": {
    "Liaoning": [
      { name: "Shenyang", imageUrl: "https://images.pexels.com/photos/5619112/pexels-photo-5619112.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Dalian", imageUrl: "https://images.pexels.com/photos/2412620/pexels-photo-2412620.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Jilin": [
      { name: "Changchun", imageUrl: "https://images.pexels.com/photos/5619113/pexels-photo-5619113.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Jilin City", imageUrl: "https://images.pexels.com/photos/5619114/pexels-photo-5619114.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Heilongjiang": [
      { name: "Harbin", imageUrl: "https://images.pexels.com/photos/2412621/pexels-photo-2412621.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Mudanjiang", imageUrl: "https://images.pexels.com/photos/5619115/pexels-photo-5619115.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ]
  },
  "South China": {
    "Guangdong": [
      { name: "Guangzhou", imageUrl: "https://images.pexels.com/photos/2412622/pexels-photo-2412622.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Shenzhen", imageUrl: "https://images.pexels.com/photos/2412623/pexels-photo-2412623.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Zhuhai", imageUrl: "https://images.pexels.com/photos/5619116/pexels-photo-5619116.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Foshan", imageUrl: "https://images.pexels.com/photos/5619117/pexels-photo-5619117.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Shantou", imageUrl: "https://images.pexels.com/photos/5619118/pexels-photo-5619118.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Guangxi": [
      { name: "Guilin", imageUrl: "https://images.pexels.com/photos/2412624/pexels-photo-2412624.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Yangshuo", imageUrl: "https://images.pexels.com/photos/2412625/pexels-photo-2412625.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Nanning", imageUrl: "https://images.pexels.com/photos/5619119/pexels-photo-5619119.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Beihai", imageUrl: "https://images.pexels.com/photos/5619120/pexels-photo-5619120.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Hainan": [
      { name: "Sanya", imageUrl: "https://images.pexels.com/photos/2412626/pexels-photo-2412626.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Haikou", imageUrl: "https://images.pexels.com/photos/5619121/pexels-photo-5619121.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ]
  },
  "Central China": {
    "Hubei": [
      { name: "Wuhan", imageUrl: "https://images.pexels.com/photos/2412627/pexels-photo-2412627.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Yichang", imageUrl: "https://images.pexels.com/photos/5619122/pexels-photo-5619122.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Shennongjia", imageUrl: "https://images.pexels.com/photos/2412628/pexels-photo-2412628.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Hunan": [
      { name: "Changsha", imageUrl: "https://images.pexels.com/photos/5619123/pexels-photo-5619123.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Zhangjiajie", imageUrl: "https://images.pexels.com/photos/2412629/pexels-photo-2412629.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Fenghuang Ancient Town", imageUrl: "https://images.pexels.com/photos/2412630/pexels-photo-2412630.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Henan": [
      { name: "Zhengzhou", imageUrl: "https://images.pexels.com/photos/5619124/pexels-photo-5619124.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Luoyang", imageUrl: "https://images.pexels.com/photos/2412631/pexels-photo-2412631.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Kaifeng", imageUrl: "https://images.pexels.com/photos/5619125/pexels-photo-5619125.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Shaolin Temple", imageUrl: "https://images.pexels.com/photos/2412632/pexels-photo-2412632.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ]
  },
  "Southwest China": {
    "Chongqing": [
      { name: "Chongqing", imageUrl: "https://images.pexels.com/photos/2412633/pexels-photo-2412633.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Sichuan": [
      { name: "Chengdu", imageUrl: "https://images.pexels.com/photos/2412634/pexels-photo-2412634.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Leshan", imageUrl: "https://images.pexels.com/photos/2412635/pexels-photo-2412635.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Emei Mountain", imageUrl: "https://images.pexels.com/photos/2412636/pexels-photo-2412636.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Jiuzhaigou", imageUrl: "https://images.pexels.com/photos/2412637/pexels-photo-2412637.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Mianyang", imageUrl: "https://images.pexels.com/photos/5619126/pexels-photo-5619126.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Yunnan": [
      { name: "Kunming", imageUrl: "https://images.pexels.com/photos/5619127/pexels-photo-5619127.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Dali", imageUrl: "https://images.pexels.com/photos/2412638/pexels-photo-2412638.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Lijiang", imageUrl: "https://images.pexels.com/photos/2412639/pexels-photo-2412639.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Shangri-La", imageUrl: "https://images.pexels.com/photos/2412640/pexels-photo-2412640.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Xishuangbanna", imageUrl: "https://images.pexels.com/photos/2412641/pexels-photo-2412641.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Guizhou": [
      { name: "Guiyang", imageUrl: "https://images.pexels.com/photos/5619128/pexels-photo-5619128.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Anshun", imageUrl: "https://images.pexels.com/photos/5619129/pexels-photo-5619129.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Zunyi", imageUrl: "https://images.pexels.com/photos/5619130/pexels-photo-5619130.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Tibet": [
      { name: "Lhasa", imageUrl: "https://images.pexels.com/photos/2412642/pexels-photo-2412642.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Shigatse", imageUrl: "https://images.pexels.com/photos/2412643/pexels-photo-2412643.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Nyingchi", imageUrl: "https://images.pexels.com/photos/2412644/pexels-photo-2412644.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ]
  },
  "Northwest China": {
    "Shaanxi": [
      { name: "Xi'an", imageUrl: "https://images.pexels.com/photos/2412645/pexels-photo-2412645.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Yan'an", imageUrl: "https://images.pexels.com/photos/5619131/pexels-photo-5619131.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Hanzhong", imageUrl: "https://images.pexels.com/photos/5619132/pexels-photo-5619132.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Gansu": [
      { name: "Lanzhou", imageUrl: "https://images.pexels.com/photos/5619133/pexels-photo-5619133.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Dunhuang", imageUrl: "https://images.pexels.com/photos/2412646/pexels-photo-2412646.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Zhangye", imageUrl: "https://images.pexels.com/photos/2412647/pexels-photo-2412647.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Qinghai": [
      { name: "Xining", imageUrl: "https://images.pexels.com/photos/5619134/pexels-photo-5619134.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Qinghai Lake", imageUrl: "https://images.pexels.com/photos/2412648/pexels-photo-2412648.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Ningxia": [
      { name: "Yinchuan", imageUrl: "https://images.pexels.com/photos/5619135/pexels-photo-5619135.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Xinjiang": [
      { name: "Urumqi", imageUrl: "https://images.pexels.com/photos/5619136/pexels-photo-5619136.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Kashgar", imageUrl: "https://images.pexels.com/photos/5619137/pexels-photo-5619137.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Turpan", imageUrl: "https://images.pexels.com/photos/5619138/pexels-photo-5619138.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Kanas", imageUrl: "https://images.pexels.com/photos/2412649/pexels-photo-2412649.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ]
  },
  "SAR / Taiwan": {
    "Hong Kong": [
      { name: "Hong Kong", imageUrl: "https://images.pexels.com/photos/2412650/pexels-photo-2412650.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Macau": [
      { name: "Macau", imageUrl: "https://images.pexels.com/photos/2412651/pexels-photo-2412651.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ],
    "Taiwan": [
      { name: "Taipei", imageUrl: "https://images.pexels.com/photos/2412652/pexels-photo-2412652.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Taichung", imageUrl: "https://images.pexels.com/photos/5619139/pexels-photo-5619139.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Tainan", imageUrl: "https://images.pexels.com/photos/5619140/pexels-photo-5619140.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Kaohsiung", imageUrl: "https://images.pexels.com/photos/5619141/pexels-photo-5619141.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" },
      { name: "Hualien", imageUrl: "https://images.pexels.com/photos/2412653/pexels-photo-2412653.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" }
    ]
  }
};

export type CitiesData = typeof citiesData;
