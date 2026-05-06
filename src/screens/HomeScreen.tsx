import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
  SafeAreaView,
} from "react-native";
import { useMBTIStore } from "../store/useMBTIStore";
import { MBTI_TYPES, MBTI_INFO, type MBTIType } from "../constants/mbti";
import { getTodayFortune } from "../constants/fortunes";
import { BannerAdView } from "../components/BannerAdView";

const CATEGORY_LABELS = [
  { key: "overall" as const, label: "전체운", emoji: "✨" },
  { key: "love" as const, label: "애정운", emoji: "💕" },
  { key: "work" as const, label: "직장운", emoji: "💼" },
  { key: "lucky" as const, label: "럭키", emoji: "🍀" },
];

export function HomeScreen() {
  const { selectedType, setSelectedType } = useMBTIStore();
  const [modalVisible, setModalVisible] = useState(false);

  const fortune = selectedType ? getTodayFortune(selectedType) : null;
  const info = selectedType ? MBTI_INFO[selectedType] : null;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-6 pb-4">
          <Text className="text-2xl font-bold text-center text-purple-700">
            오늘의 MBTI 운세
          </Text>
          <Text className="text-sm text-center text-gray-500 mt-1">
            {new Date().toLocaleDateString("ko-KR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </Text>
        </View>

        <View className="px-4 mb-4">
          <TouchableOpacity
            onPress={() => setModalVisible(true)}
            className="bg-purple-600 rounded-2xl p-4 flex-row items-center justify-between"
          >
            <View className="flex-row items-center gap-3">
              {info ? (
                <>
                  <Text className="text-3xl">{info.emoji}</Text>
                  <View>
                    <Text className="text-white font-bold text-xl">{selectedType}</Text>
                    <Text className="text-purple-200 text-sm">{info.nickname}</Text>
                  </View>
                </>
              ) : (
                <>
                  <Text className="text-3xl">🔮</Text>
                  <Text className="text-white font-semibold text-lg">
                    내 MBTI 선택하기
                  </Text>
                </>
              )}
            </View>
            <Text className="text-white text-xl">›</Text>
          </TouchableOpacity>
        </View>

        {fortune && (
          <View className="px-4 gap-3">
            {CATEGORY_LABELS.map(({ key, label, emoji }) => (
              <View
                key={key}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
              >
                <View className="flex-row items-center gap-2 mb-2">
                  <Text className="text-xl">{emoji}</Text>
                  <Text className="font-bold text-gray-700 text-base">{label}</Text>
                </View>
                <Text className="text-gray-600 leading-6">{fortune[key]}</Text>
              </View>
            ))}
          </View>
        )}

        {!selectedType && (
          <View className="px-4 mt-8 items-center">
            <Text className="text-6xl mb-4">🔮</Text>
            <Text className="text-gray-500 text-center text-base leading-6">
              위에서 내 MBTI를 선택하면{"\n"}오늘의 운세를 볼 수 있어요
            </Text>
          </View>
        )}

        <View className="h-4" />
      </ScrollView>

      <BannerAdView />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white rounded-t-3xl pt-6 pb-10">
            <View className="flex-row items-center justify-between px-6 mb-4">
              <Text className="text-xl font-bold text-gray-800">MBTI 선택</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text className="text-purple-600 font-semibold text-base">닫기</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={MBTI_TYPES as unknown as MBTIType[]}
              keyExtractor={(item) => item}
              numColumns={4}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              renderItem={({ item }) => {
                const typeInfo = MBTI_INFO[item];
                const isSelected = item === selectedType;
                return (
                  <TouchableOpacity
                    className="flex-1 m-1.5 rounded-xl p-3 items-center"
                    style={{
                      backgroundColor: isSelected ? "#7C3AED" : "#F3F4F6",
                    }}
                    onPress={() => {
                      setSelectedType(item);
                      setModalVisible(false);
                    }}
                  >
                    <Text className="text-2xl">{typeInfo.emoji}</Text>
                    <Text
                      className="font-bold text-sm mt-1"
                      style={{ color: isSelected ? "#FFFFFF" : "#374151" }}
                    >
                      {item}
                    </Text>
                    <Text
                      className="text-xs mt-0.5"
                      style={{ color: isSelected ? "#DDD6FE" : "#9CA3AF" }}
                    >
                      {typeInfo.nickname}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
