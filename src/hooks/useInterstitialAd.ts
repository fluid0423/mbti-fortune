import { useEffect, useRef } from "react";
import { InterstitialAd, AdEventType, TestIds } from "react-native-google-mobile-ads";

const INTERSTITIAL_ID = __DEV__
  ? TestIds.INTERSTITIAL
  : "ca-app-pub-9386782255677460/9964690359";

export function useInterstitialAd() {
  const adRef = useRef<InterstitialAd | null>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const ad = InterstitialAd.createForAdRequest(INTERSTITIAL_ID, {
      requestNonPersonalizedAdsOnly: false,
    });
    adRef.current = ad;

    const unsubLoad = ad.addAdEventListener(AdEventType.LOADED, () => {
      loadedRef.current = true;
    });
    const unsubClose = ad.addAdEventListener(AdEventType.CLOSED, () => {
      loadedRef.current = false;
      ad.load();
    });

    ad.load();

    return () => {
      unsubLoad();
      unsubClose();
    };
  }, []);

  const show = () => {
    if (loadedRef.current && adRef.current) {
      adRef.current.show();
    }
  };

  return { show };
}
