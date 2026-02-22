import { Linking, Platform, Alert } from 'react-native';

export const openKakaoMap = async (lat, lng) => {
    const url = `kakaomap://route?ep=${lat},${lng}&by=PUBLICTRANSIT`;
    const supported = await Linking.canOpenURL(url);
    if (supported) {
        await Linking.openURL(url);
    } else {
        Alert.alert('오류', '카카오맵 앱이 설치되어 있지 않습니다.');
        // 마켓으로 이동하는 로직을 추가할 수도 있습니다.
        const storeUrl = Platform.OS === 'ios'
            ? 'https://apps.apple.com/app/id304608425'
            : 'market://details?id=net.daum.android.map';
        Linking.openURL(storeUrl);
    }
};

export const openNaverMap = async (lat, lng, name) => {
    const url = `nmap://route/public?dlat=${lat}&dlng=${lng}&dname=${encodeURIComponent(name)}`;
    const supported = await Linking.canOpenURL(url);
    if (supported) {
        await Linking.openURL(url);
    } else {
        Alert.alert('오류', '네이버 지도 앱이 설치되어 있지 않습니다.');
        const storeUrl = Platform.OS === 'ios'
            ? 'https://apps.apple.com/app/id311867728'
            : 'market://details?id=com.nhn.android.nmap';
        Linking.openURL(storeUrl);
    }
};
