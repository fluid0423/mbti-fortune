import React, { useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import ViewShot from "react-native-view-shot";
import * as Sharing from "expo-sharing";
import * as MediaLibrary from "expo-media-library";
import { useMBTIStore } from "../store/useMBTIStore";
import { MBTI_INFO } from "../constants/mbti";
import { getTodayFortune } from "../constants/fortunes";
import { BannerAdView } from "../components/BannerAdView";
import { useInterstitialAd } from "../hooks/useInterstitialAd";

const CATEGORY_LABELS = [
  { key: "overall" as const, label: "전체운", emoji: "✨" },
  { key: "love" as const, label: "애정운", emoji: "💕" },
  { key: "work" as const, label: "직장운", emoji: "💼" },
  { key: "lucky" as const, label: "럭키", emoji: "🍀" },
];

function FortuneCard({
  mbtiType,
  viewShotRef,
}: {
  mbtiType: string;
  viewShotRef: React.RefObject<ViewShot | null>;
}) {
  const info = MBTI_INFO[mbtiType as keyof typeof MBTI_INFO];
  const fortune = getTodayFortune(mbtiType as keyof typeof MBTI_INFO);
  const dateStr = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <ViewShot ref={viewShotRef} options={{ format: "png", quality: 1 }}>
      <View className="bg-purple-700 rounded-3xl p-6 mx-4">
        <View className="items-center mb-5">
          <Text className="text-5xl mb-2">{info.emoji}</Text>
          <Text className="text-white font-bold text-2xl">{mbtiType}</Text>
          <Text className="text-purple-200 text-sm">{info.nickname}</Text>
          <Text className="text-purple-300 text-xs mt-1">{dateStr}</Text>
        </View>

        <View className="gap-3">
          {CATEGORY_LABELS.map(({ key, label, emoji }) => (
            <View key={key} className="bg-purple-600/60 rounded-2xl p-3">
              <View className="flex-row items-center gap-1.5 mb-1">
                <Text className="text-base">{emoji}</Text>
                <Text className="text-purple-100 font-semibold text-sm">{label}</Text>
              </View>
              <Text className="text-white text-sm leading-5">{fortune[key]}</Text>
            </View>
          ))}
        </View>

        <Text className="text-purple-400 text-xs text-center mt-4">MBTI 오늘의 운세</Text>
      </View>
    </ViewShot>
  );
}

export function ShareScreen() {
  const { selectedType } = useMBTIStore();
  const viewShotRef = useRef<ViewShot | null>(null);
  const [loading, setLoading] = useState(false);
  const { show: showInterstitial } = useInterstitialAd();

  const capture = async (): Promise<string | null> => {
    if (!viewShotRef.current) return null;
    try {
      const uri = await (viewShotRef.current as any).capture();
      return uri;
    } catch {
      return null;
    }
  };

  const handleShare = async () => {
    if (!selectedType) return;
    setLoading(true);
    showInterstitial();
    const uri = await capture();
    setLoading(false);
    if (!uri) {
      Alert.alert("오류", "이미지 생성에 실패했어요.");
      return;
    }
    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(uri, { mimeType: "image/png" });
    } else {
      Alert.alert("공유 불가", "이 기기에서는 공유가 지원되지 않아요.");
    }
  };

  const handleSave = async () => {
    if (!selectedType) return;
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("권한 필요", "갤러리 저장을 위해 권한이 필요해요.");
      return;
    }
    setLoading(true);
    const uri = await capture();
    setLoading(false);
    if (!uri) {
      Alert.alert("오류", "이미지 생성에 실패했어요.");
      return;
    }
    await MediaLibrary.saveToLibraryAsync(uri);
    Alert.alert("저장 완료", "갤러리에 저장되었어요! 📸");
  };

  if (!selectedType) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-1 items-center justify-center px-4">
          <Text className="text-6xl mb-4">🔮</Text>
          <Text className="text-gray-500 text-center text-base leading-6">
            홈 탭에서 MBTI를 선택하면{"\n"}운세 카드를 공유할 수 있어요
          </Text>
        </View>
        <BannerAdView />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-6 pb-4">
          <Text className="text-2xl font-bold text-center text-purple-700">
            운세 카드 공유
          </Text>
          <Text className="text-sm text-center text-gray-500 mt-1">
            오늘의 운세를 친구에게 공유해보세요
          </Text>
        </View>

        <FortuneCard mbtiType={selectedType} viewShotRef={viewShotRef} />

        <View className="px-4 mt-6 gap-3">
          <TouchableOpacity
            onPress={handleShare}
            disabled={loading}
            className="bg-purple-600 rounded-2xl p-4 flex-row items-center justify-center gap-2"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Text className="text-xl">📤</Text>
                <Text className="text-white font-bold text-base">공유하기</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSave}
            disabled={loading}
            className="bg-white border border-purple-300 rounded-2xl p-4 flex-row items-center justify-center gap-2"
          >
            <Text className="text-xl">💾</Text>
            <Text className="text-purple-600 font-bold text-base">갤러리에 저장</Text>
          </TouchableOpacity>
        </View>

        <View className="h-4" />
      </ScrollView>

      <BannerAdView />
    </SafeAreaView>
  );
}
