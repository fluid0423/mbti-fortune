import React from "react";
import { View } from "react-native";
import { BannerAd, BannerAdSize, TestIds } from "react-native-google-mobile-ads";

const BANNER_ID = __DEV__
  ? TestIds.ADAPTIVE_BANNER
  : "ca-app-pub-9386782255677460/9772195221";

export function BannerAdView() {
  return (
    <View className="items-center bg-white">
      <BannerAd
        unitId={BANNER_ID}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: false }}
      />
    </View>
  );
}
