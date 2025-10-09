import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from "react-native-vision-camera";

const PlaySolo = () => {
  const device = useCameraDevice("back");
  const { hasPermission, requestPermission } = useCameraPermission();

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);
  if (!hasPermission) return console.log("no permission");
  if (device == null) return console.log("no device");
  return (
    <View className="h-full">
      <Camera device={device} isActive={true} style={StyleSheet.absoluteFill} />
    </View>
  );
};

export default PlaySolo;
