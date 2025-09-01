// 目标地址（示例：北京市海淀区中关村大街1号）
const targetAddress = "河北省廊坊市文安县新镇镇供销饭店一楼宴会厅";

function openNavigation() {
    // 1. 通用Web链接（备用方案）
    const webUrl = `https://uri.amap.com/marker?position=116.363694,38.998274&name=${encodeURIComponent(targetAddress)}&src=yourAppName`;

    // 2. 根据设备类型尝试打开APP
    if (/android/i.test(navigator.userAgent)) {
        // Android设备
        openAmapAndroid() || openBaiduMapAndroid() || openTencentMap() || openWebUrl(webUrl);
    } else if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
        // iOS设备
        openAmapIOS() || openBaiduMapIOS() || openAppleMap() || openWebUrl(webUrl);
    } else {
        // 其他设备打开Web版
        openWebUrl(webUrl);
    }
}

// === Android 方案 ===
function openAmapAndroid() {
    try {
        location.href = `androidamap://poi?sourceApplication=myApp&keywords=${encodeURIComponent(targetAddress)}`;
        return true;
    } catch (e) {
        return false;
    }
}

function openBaiduMapAndroid() {
    try {
        location.href = `bdapp://map/geocoder?address=${encodeURIComponent(targetAddress)}&src=yourAppName`;
        return true;
    } catch (e) {
        return false;
    }
}

// === iOS 方案 ===
function openAmapIOS() {
    try {
        location.href = `iosamap://poi?sourceApplication=myApp&name=${encodeURIComponent(targetAddress)}`;
        setTimeout(() => {
            if (!document.hidden) location.href = `https://apps.apple.com/cn/app/id461703208`; // 跳转App Store
        }, 500);
        return true;
    } catch (e) {
        return false;
    }
}

function openBaiduMapIOS() {
    try {
        location.href = `baidumap://map/geocoder?address=${encodeURIComponent(targetAddress)}&src=yourAppName`;
        setTimeout(() => {
            if (!document.hidden) location.href = `https://apps.apple.com/cn/app/id452186370`;
        }, 500);
        return true;
    } catch (e) {
        return false;
    }
}

// === 通用方案 ===
function openAppleMap() {
    try {
        location.href = `http://maps.apple.com/?q=${encodeURIComponent(targetAddress)}`;
        return true;
    } catch (e) {
        return false;
    }
}

function openTencentMap() {
    try {
        location.href = `qqmap://map/search?keyword=${encodeURIComponent(targetAddress)}&referer=yourAppKey`;
        return true;
    } catch (e) {
        return false;
    }
}

function openWebUrl(url) {
    window.open(url, '_blank');
}