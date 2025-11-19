import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useMovies } from "../hooks/useMovies";
import { Movie } from "../types/movie";

type RootStackParamList = {
  MovieList: undefined;
  MovieDetail: { id: string };
  MovieForm: { id?: string };
};

const MovieListScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: movies, isLoading, error } = useMovies();

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <Text className="text-red-600 text-lg">
          Hata: {(error as Error).message}
        </Text>
      </View>
    );
  }

  const renderMovie = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("MovieDetail", { id: item.id })}
      className="flex-row items-center bg-white p-4 mb-3 rounded-lg shadow-sm border border-gray-200"
    >
      <View className="w-20 h-20 bg-gray-200 rounded mr-4">
        {item.posterUrl ? (
          <Image
            source={{ uri: item.posterUrl }}
            className="w-full h-full rounded"
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-full justify-center items-center">
            <Text className="text-gray-400 text-xs">🎬</Text>
          </View>
        )}
      </View>

      <View className="flex-1">
        <Text className="text-xl font-bold mb-1">{item.filmAdi}</Text>
        <Text className="text-gray-600">Tür: {item.tur}</Text>
        <View className="flex-row gap-4 mt-1">
          <Text className="text-gray-600">Puan: {item.puan}</Text>
          <Text className="text-yellow-600 font-semibold">{item.puan}</Text>
        </View>
      </View>

      <Text className="text-gray-400 text-2xl">›</Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-50">
      <View className="flex-row justify-between items-center p-6 pt-12 bg-white border-b border-gray-200">
        <Text className="text-3xl font-bold">Filmler</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("MovieForm", {})}
          className="bg-blue-600 px-4 py-2 rounded-lg"
        >
          <Text className="text-white font-semibold">+ Yeni Film</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={movies}
        renderItem={renderMovie}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text className="text-center text-gray-500 mt-8">
            Henüz film eklenmemiş
          </Text>
        }
      />
    </View>
  );
};

export default MovieListScreen;
