import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  Platform,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import { useAddMovie, useUpdateMovie, useMovie } from "../hooks/useMovies";
import { MovieFormData } from "../types/movie";

type RootStackParamList = {
  MovieList: undefined;
  MovieDetail: { id: string };
  MovieForm: { id?: string };
};

const TURLER = [
  "Aksiyon",
  "Komedi",
  "Dram",
  "Korku",
  "Bilim Kurgu",
  "Animasyon",
  "Macera",
  "Romantik",
];

const MovieFormScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "MovieForm">>();
  const id = route.params?.id;
  const isEditMode = !!id;

  const { data: existingMovie } = useMovie(id!);
  const addMovie = useAddMovie();
  const updateMovie = useUpdateMovie();

  const [formData, setFormData] = useState<MovieFormData>({
    filmAdi: "",
    tur: "Aksiyon",
    puan: 0,
    aciklama: "",
    sure: "",
  });

  const [imageUri, setImageUri] = useState<string | undefined>();
  const [selectedTur, setSelectedTur] = useState("Aksiyon");

  useEffect(() => {
    if (existingMovie && isEditMode) {
      setFormData({
        filmAdi: existingMovie.filmAdi,
        tur: existingMovie.tur,
        puan: existingMovie.puan,
        aciklama: existingMovie.aciklama,
        sure: existingMovie.sure || "",
      });
      setSelectedTur(existingMovie.tur);
      if (existingMovie.posterUrl) {
        setImageUri(existingMovie.posterUrl);
      }
    }
  }, [existingMovie, isEditMode]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("İzin Gerekli", "Galeriye erişim izni gereklidir");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0].uri) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!formData.filmAdi.trim()) {
      Alert.alert("Hata", "Film adı zorunludur");
      return;
    }

    try {
      const submitData = { ...formData, tur: selectedTur };

      if (isEditMode && id) {
        await updateMovie.mutateAsync({ id, movieData: submitData, imageUri });
      } else {
        await addMovie.mutateAsync({ movieData: submitData, imageUri });
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert("Hata", "Film kaydedilemedi");
    }
  };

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
          <Text className="text-2xl font-bold">
            {isEditMode ? "Film Düzenle" : "Yeni Film Ekle"}
          </Text>
        </View>

        <View className="bg-white rounded-lg shadow-lg p-6">
          <View className="mb-4">
            <Text className="font-semibold mb-2">
              Film Adı <Text className="text-red-600">*</Text>
            </Text>
            <TextInput
              value={formData.filmAdi}
              onChangeText={(text) =>
                setFormData({ ...formData, filmAdi: text })
              }
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              placeholder="Film adını girin"
            />
          </View>

          <View className="mb-4">
            <Text className="font-semibold mb-2">
              Tür (select) <Text className="text-red-600">*</Text>
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="flex-row"
            >
              {TURLER.map((tur) => (
                <TouchableOpacity
                  key={tur}
                  onPress={() => setSelectedTur(tur)}
                  className={`px-4 py-2 rounded-lg mr-2 ${
                    selectedTur === tur ? "bg-blue-600" : "bg-gray-200"
                  }`}
                >
                  <Text
                    className={
                      selectedTur === tur ? "text-white" : "text-gray-700"
                    }
                  >
                    {tur}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View className="mb-4">
            <Text className="font-semibold mb-2">Puan (0-10)</Text>
            <TextInput
              value={formData.puan.toString()}
              onChangeText={(text) =>
                setFormData({ ...formData, puan: parseFloat(text) || 0 })
              }
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              keyboardType="decimal-pad"
              placeholder="0.0"
            />
          </View>

          <View className="mb-4">
            <Text className="font-semibold mb-2">Süre</Text>
            <TextInput
              value={formData.sure}
              onChangeText={(text) => setFormData({ ...formData, sure: text })}
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              placeholder="1s 59dk"
            />
          </View>

          <View className="mb-4">
            <Text className="font-semibold mb-2">Poster URL (optional)</Text>
            <TouchableOpacity
              onPress={pickImage}
              className="border border-gray-300 rounded-lg px-4 py-3 mb-3"
            >
              <Text className="text-blue-600 text-base">📷 Resim Seç</Text>
            </TouchableOpacity>
            {imageUri && (
              <Image
                source={{ uri: imageUri }}
                className="w-full h-48 rounded-lg"
                resizeMode="cover"
              />
            )}
          </View>

          <View className="mb-6">
            <Text className="font-semibold mb-2">Açıklama</Text>
            <TextInput
              value={formData.aciklama}
              onChangeText={(text) =>
                setFormData({ ...formData, aciklama: text })
              }
              className="border border-gray-300 rounded-lg px-4 py-3 text-base"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              placeholder="Film açıklaması..."
            />
          </View>

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={addMovie.isPending || updateMovie.isPending}
            className="bg-blue-600 py-4 rounded-lg"
          >
            <Text className="text-white text-center font-semibold text-lg">
              {addMovie.isPending || updateMovie.isPending
                ? "Kaydediliyor..."
                : "Kaydet"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default MovieFormScreen;
