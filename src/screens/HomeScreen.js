import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { openKakaoMap, openNaverMap } from '../utils/linking';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const [courseData, setCourseData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCourseData();
    }, []);

    const fetchCourseData = async () => {
        try {
            // PRD 요구사항에 따른 GitHub Raw URL Fetch 대응 (임시 URL 사용 테스트)
            const GITHUB_RAW_URL = 'https://raw.githubusercontent.com/parkhyunseok/dummy-repo/main/course.json';
            const response = await fetch(GITHUB_RAW_URL);
            const data = await response.json();
            setCourseData(data);
        } catch (error) {
            console.log('GitHub 패치 실패, 로컬 Mock 데이터 폴백 사용', error);
            // Fetch 실패 시 로컬로 저장된 Mock JSON 사용
            const mockData = require('../data/mockCourse.json');
            setCourseData(mockData);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item, index }) => {
        const isLast = index === courseData.length - 1;

        return (
            <View style={styles.timelineItem}>
                {/* Timeline Line */}
                <View style={styles.timelineConnectorContainer}>
                    <View style={styles.timelineDot} />
                    {!isLast && <View style={styles.timelineLine} />}
                </View>

                {/* Content */}
                <View style={styles.contentContainer}>
                    <Text style={styles.stopName}>{item.stopName}</Text>
                    <View style={styles.busBadgeContainer}>
                        {item.busNumbers.map((bus, idx) => (
                            <View key={idx} style={styles.busBadge}>
                                <Text style={styles.busBadgeText}>{bus}</Text>
                            </View>
                        ))}
                    </View>
                    <Text style={styles.tipsText}>{item.tips}</Text>

                    <View style={styles.mapButtonContainer}>
                        <TouchableOpacity
                            style={[styles.mapButton, { backgroundColor: '#FEE500' }]}
                            onPress={() => openKakaoMap(item.lat, item.lng)}
                        >
                            <Text style={[styles.mapButtonText, { color: '#000000' }]}>카카오맵</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.mapButton, { backgroundColor: '#03C75A' }]}
                            onPress={() => openNaverMap(item.lat, item.lng, item.stopName)}
                        >
                            <Text style={[styles.mapButtonText, { color: '#FFFFFF' }]}>네이버 지도</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
            <FlatList
                data={courseData}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FC',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        paddingVertical: 20,
        paddingHorizontal: 16,
    },
    timelineItem: {
        flexDirection: 'row',
        marginBottom: 0,
    },
    timelineConnectorContainer: {
        alignItems: 'center',
        width: 30,
        marginRight: 12,
    },
    timelineDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: '#3B82F6',
        zIndex: 1,
        marginTop: 6,
    },
    timelineLine: {
        width: 2,
        flex: 1,
        backgroundColor: '#D1D5DB',
    },
    contentContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    stopName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 8,
    },
    busBadgeContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 8,
    },
    busBadge: {
        backgroundColor: '#EFF6FF',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
        marginRight: 6,
        marginBottom: 4,
        borderWidth: 1,
        borderColor: '#BFDBFE',
    },
    busBadgeText: {
        color: '#2563EB',
        fontWeight: '600',
        fontSize: 14,
    },
    tipsText: {
        fontSize: 14,
        color: '#4B5563',
        lineHeight: 20,
        marginBottom: 12,
    },
    mapButtonContainer: {
        flexDirection: 'row',
        gap: 10,
    },
    mapButton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mapButtonText: {
        fontWeight: 'bold',
        fontSize: 14,
    },
});
