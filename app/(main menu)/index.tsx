import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const Home = () => {
  return (
    <View className="flex-1 bg-white justify-center">
      <Text className="text-center p-4 border-0 rounded-lg bg-orange-300 text-2xl">
        Wedgemaster
      </Text>
      <View className="w-full bg-slate-200 px-10 py-4 gap-y-2">
        <Link
          href="/play-solo"
          className="bg-white p-4 border-0 rounded-lg text-xl text-center"
        >
          Play Solo
        </Link>
        <Link
          href="/play-pvp"
          className="bg-white p-4 border-0 rounded-lg text-xl text-center"
        >
          Play PvP
        </Link>
        <Link
          href="/leaderboard"
          className="bg-white p-4 border-0 rounded-lg text-xl text-center"
        >
          Leaderboard
        </Link>
        <Link
          href="/profile"
          className="bg-white p-4 border-0 rounded-lg text-xl text-center"
        >
          Profile
        </Link>
        <Link
          href="/settings"
          className="bg-white p-4 border-0 rounded-lg text-xl text-center"
        >
          Settings
        </Link>
        <Link
          href="/login"
          className="bg-white p-4 border-0 rounded-lg text-xl text-center"
        >
          Logout
        </Link>
      </View>
    </View>
  );
};

export default Home;
