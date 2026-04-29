import { Camera } from "expo-camera";
import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import { useState } from "react";
import { Alert, Button, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [image, setImage] = useState<string | null>(null);

  const openCamera = async () => {
    const permission = await Camera.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission Required",
        "Izin kamera diperlukan untuk mengambil foto!",
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const openGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission Required",
        "Izin galeri diperlukan untuk memilih foto!",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const saveImage = async () => {
    if (!image) {
      Alert.alert("Error", "Tidak ada gambar untuk disimpan!");
      return;
    }

    try {
      const fileInfo = await FileSystem.getInfoAsync(image);

      if (fileInfo.exists) {
        const { status } = await MediaLibrary.requestPermissionsAsync();

        if (status === "granted") {
          const asset = await MediaLibrary.createAssetAsync(image);
          await MediaLibrary.createAlbumAsync(
            "MobileCrossPlatform",
            asset,
            false,
          );

          Alert.alert("Berhasil", "Gambar telah disimpan ke galeri!");
        } else {
          Alert.alert("Izin Ditolak", "Gagal menyimpan karena tidak ada izin.");
        }
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Terjadi kesalahan saat menyimpan gambar.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Rafi Raditya Hartanto - 00000095315</Text>

      <View style={styles.buttonContainer}>
        <Button title="OPEN CAMERA" onPress={openCamera} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="OPEN GALLERY" onPress={openGallery} />
      </View>

      {image && (
        <View style={styles.resultContainer}>
          <Image source={{ uri: image }} style={styles.image} />
          <View style={[styles.buttonContainer, { marginTop: 20 }]}>
            <Button title="SAVE IMAGE" color="#4CAF50" onPress={saveImage} />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  text: {
    marginBottom: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonContainer: {
    marginVertical: 5,
    width: 200,
  },
  resultContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
});
