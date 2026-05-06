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
import { MBTI_TYPES, MBTI_INFO, type MBTIType } from "../constants/mbti";
import { COMPATIBILITY } from "../constants/compatibility";
import { BannerAdView } from "../components/BannerAdView";

function MBTIPicker({
  value,
  onSelect,
  label,
}: {
  value: MBTIType | null;
  onSelect: (t: MBTIType) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const info = value ? MBTI_INFO[value] : null;

  return (
    <>
      <TouchableOpacity
        onPress={() => setOpen(true)}
        className="flex-1 bg-purple-600 rounded-2xl p-4 items-center"
      >
        {info ? (
          <>
            <Text className="text-4xl">{info.emoji}</Text>
            <Text className="text-white font-bold text-lg mt-1">{value}</Text>
            <Text className="text-purple-200 text-xs">{info.nickname}</Text>
          </>
        ) : (
          <>
            <Text className="text-4xl">❓</Text>
            <Text className="text-white font-semibold text-sm mt-2">{label}</Text>
          </>
        )}
      </TouchableOpacity>

      <Modal
        visible={open}
        animationType="slide"
        transparent
        onRequestClose={() => setOpen(false)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white rounded-t-3xl pt-6 pb-10">
            <View className="flex-row items-center justify-between px-6 mb-4">
              <Text className="text-xl font-bold text-gray-800">{label}</Text>
              <TouchableOpacity onPress={() => setOpen(false)}>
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
                const isSelected = item === value;
                return (
                  <TouchableOpacity
                    className="flex-1 m-1.5 rounded-xl p-3 items-center"
                    style={{ backgroundColor: isSelected ? "#7C3AED" : "#F3F4F6" }}
                    onPress={() => {
                      onSelect(item);
                      setOpen(false);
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
    </>
  );
}

function ScoreBar({ score }: { score: number }) {
  const color =
    score >= 80 ? "#22C55E" : score >= 60 ? "#A855F7" : score >= 40 ? "#F59E0B" : "#EF4444";

  return (
    <View className="mt-3">
      <View className="flex-row justify-between mb-1">
        <Text className="text-sm text-gray-500">궁합 점수</Text>
        <Text className="font-bold text-base" style={{ color }}>
          {score}점
        </Text>
      </View>
      <View className="h-3 bg-gray-100 rounded-full overflow-hidden">
        <View
          className="h-full rounded-full"
          style={{ width: `${score}%`, backgroundColor: color }}
        />
      </View>
    </View>
  );
}

export function CompatibilityScreen() {
  const [typeA, setTypeA] = useState<MBTIType | null>(null);
  const [typeB, setTypeB] = useState<MBTIType | null>(null);

  const result =
    typeA && typeB ? COMPATIBILITY[typeA]?.[typeB] ?? null : null;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-6 pb-4">
          <Text className="text-2xl font-bold text-center text-purple-700">
            MBTI 궁합
          </Text>
          <Text className="text-sm text-center text-gray-500 mt-1">
            두 MBTI의 궁합을 확인해보세요
          </Text>
        </View>

        <View className="px-4 flex-row gap-3 mb-4">
          <MBTIPicker value={typeA} onSelect={setTypeA} label="나의 MBTI" />

          <View className="items-center justify-center">
            <Text className="text-2xl text-gray-400">♥</Text>
          </View>

          <MBTIPicker value={typeB} onSelect={setTypeB} label="상대 MBTI" />
        </View>

        {result && (
          <View className="px-4 gap-3">
            <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <Text className="text-xl font-bold text-center text-gray-800 mb-1">
                {result.title}
              </Text>
              <ScoreBar score={result.score} />
            </View>

            <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <View className="flex-row items-center gap-2 mb-2">
                <Text className="text-xl">💬</Text>
                <Text className="font-bold text-gray-700">궁합 분석</Text>
              </View>
              <Text className="text-gray-600 leading-6">{result.description}</Text>
            </View>

            <View className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
              <View className="flex-row items-center gap-2 mb-2">
                <Text className="text-xl">💡</Text>
                <Text className="font-bold text-purple-700">관계 팁</Text>
              </View>
              <Text className="text-purple-700 leading-6">{result.tip}</Text>
            </View>
          </View>
        )}

        {!result && (
          <View className="px-4 mt-8 items-center">
            <Text className="text-6xl mb-4">💑</Text>
            <Text className="text-gray-500 text-center text-base leading-6">
              두 MBTI를 선택하면{"\n"}궁합을 분석해 드려요
            </Text>
          </View>
        )}

        <View className="h-4" />
      </ScrollView>

      <BannerAdView />
    </SafeAreaView>
  );
}
