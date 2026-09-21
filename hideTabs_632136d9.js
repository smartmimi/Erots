/**erots
id: 632136d9afc96e49751724e7
build: 1
*/
$delay(0.1, () => {
  const application = $objc("UIApplication").$sharedApplication();
  const keyWindow = application.$keyWindow();
  const tabBarVC = keyWindow.$rootViewController();
  const oldVCs = tabBarVC.$viewControllers();
  const newVCs = $objc("NSMutableArray").$array();
  //以下为可调整部分，注释掉的表示隐藏
  //显示本地脚本
  newVCs.$addObject(oldVCs.$objectAtIndex(0));
  //显示iCloud脚本
  newVCs.$addObject(oldVCs.$objectAtIndex(1));
  //显示帮助手册
  //newVCs.$addObject(oldVCs.$objectAtIndex(2));
  //显示固定脚本
  //newVCs.$addObject(oldVCs.$objectAtIndex(3));
  newVCs.$addObject(oldVCs.$lastObject());
  tabBarVC.$setViewControllers(newVCs);
});
