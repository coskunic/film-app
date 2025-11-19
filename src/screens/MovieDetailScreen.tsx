import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  ActivityIndicator,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import { useMovie, useDeleteMovie } from "../hooks/useMovies";

type RootStackParamList = {
  MovieList: undefined;
  MovieDetail: { id: string };
  MovieForm: { id?: string };
};

const MovieDetailScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "MovieDetail">>();
  const { id } = route.params;

  const { data: movie, isLoading } = useMovie(id);
  const deleteMovie = useDeleteMovie();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = async () => {
    await deleteMovie.mutateAsync(id);
    navigation.goBack();
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <Text className="text-red-600 text-lg">Film bulunamadı</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6 pt-12">
        <View className="flex-row items-center mb-6">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="mr-4"
          >
            <Text className="text-3xl">←</Text>
          </TouchableOpacity>
          <Text className="text-2xl font-bold">Film Detayı</Text>
        </View>

        <View className="bg-white rounded-lg shadow-lg p-6">
          <View className="w-full h-64 bg-gray-200 rounded-lg mb-6">
            {movie.posterUrl ? (
              <Image
                source={{ uri: movie.posterUrl }}
                className="w-full h-full rounded-lg"
                resizeMode="cover"
              />
            ) : (
              <View className="w-full h-full justify-center items-center">
                <Text className="text-gray-400 text-4xl">🎬</Text>
              </View>
            )}
          </View>

          <Text className="text-3xl font-bold mb-4">{movie.filmAdi}</Text>

          <View className="mb-6">
            <Text className="text-gray-700 mb-2">
              <Text className="font-semibold">Tür:</Text> {movie.tur}
            </Text>
            {movie.sure && (
              <Text className="text-gray-700 mb-2">
                <Text className="font-semibold">Süre:</Text> {movie.sure}
              </Text>
            )}
            <View className="flex-row items-center mt-2">
              <Text className="text-2xl mr-2">⭐</Text>
              <Text className="text-2xl font-bold">{movie.puan} / 10</Text>
            </View>
          </View>

          <View className="mb-6">
            <Text className="font-semibold text-lg mb-2">Açıklama:</Text>
            <Text className="text-gray-700 leading-6">{movie.aciklama}</Text>
          </View>

          <View className="flex-row gap-4">
            <TouchableOpacity
              onPress={() => navigation.navigate("MovieForm", { id: movie.id })}
              className="flex-1 bg-blue-600 py-3 rounded-lg"
            >
              <Text className="text-white text-center font-semibold">
                Düzenle
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setShowDeleteModal(true)}
              className="flex-1 bg-red-600 py-3 rounded-lg"
            >
              <Text className="text-white text-center font-semibold">Sil</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Modal visible={showDeleteModal} transparent animationType="fade">
        <View className="flex-1 justify-center items-center bg-black/50 p-4">
          <View className="bg-white rounded-lg p-6 w-11/12 max-w-md">
            <Text className="text-xl font-bold mb-4">Filmi Sil</Text>
            <Text className="text-gray-700 mb-6">
              "{movie.filmAdi}" filmini silmek istediğinizden emin misiniz?
            </Text>
            <View className="flex-row gap-4">
              <TouchableOpacity
                onPress={() => setShowDeleteModal(false)}
                className="flex-1 bg-gray-200 py-3 rounded-lg"
              >
                <Text className="text-gray-800 text-center font-semibold">
                  İptal
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleDelete}
                className="flex-1 bg-red-600 py-3 rounded-lg"
                disabled={deleteMovie.isPending}
              >
                <Text className="text-white text-center font-semibold">
                  {deleteMovie.isPending ? "Siliniyor..." : "Sil"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default MovieDetailScreen;
