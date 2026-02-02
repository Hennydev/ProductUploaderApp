import { useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import * as ImagePicker from "expo-image-picker";

import {
  View,
  Text,
  Button,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Product } from "@/src/context/types";
import { ProductContext } from "@/src/context/ProductContext";

export default function AddProductScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [productName, setProductName] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const context = useContext(ProductContext);
  const { productList, addProduct: addProductToContext } = context!;
  const router = useRouter();
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Permission to access media is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);
      return uri;
    }
  };
  const addProduct = async () => {
    if (!productName.trim()) {
      Alert.alert("Error", "Product name is required.");
      return;
    }
    if (Number(price) <= 0) {
      Alert.alert("Error", "Please enter a valid price greater than 0.");
      return;
    }
    if (productList.length >= 5) {
      alert("You can only add up to 5 products.");
      return;
    }

    if (!image) {
      Alert.alert("Error", "Product image is required.");
      return;
    }
    const newProduct: Product = {
      id: Date.now(),
      productName,
      price,
      productImage: image,
    };

    addProductToContext(newProduct);
    console.log(productList);
    Alert.alert("Success", "Product added successfully!");
    setProductName("");
    setPrice("");
    setImage(null);
    router.back();
  };

  const goBack = () => {
    router.back();
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#121212", paddingTop: 20 }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 20,
          marginBottom: 10,
          textAlign: "center",
        }}
      >
        Add New Product{" "}
      </Text>

      <View style={{ flex: 1, padding: 16 }}>
        <KeyboardAvoidingView behavior="padding">
          <View>
            <TextInput
              placeholderTextColor={"#fff"}
              style={{
                height: 40,
                borderColor: "gray",
                borderWidth: 1,
                marginBottom: 12,
                paddingHorizontal: 8,
                color: "white",
              }}
              value={productName}
              onChangeText={setProductName}
              placeholder="Enter product name"
            />
            <TextInput
              placeholderTextColor={"#fff"}
              style={{
                height: 40,
                borderColor: "gray",
                borderWidth: 1,
                marginBottom: 12,
                paddingHorizontal: 8,
                color: "white",
              }}
              value={price.toString()}
              onChangeText={(text) => setPrice(text)}
              placeholder="Enter product price"
              keyboardType="numeric"
            />
            <View
              style={{
                width: "100%",
                height: 150,

                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {image ? (
                <Image
                  source={{ uri: image }}
                  style={{
                    width: 150,
                    height: 150,
                    borderRadius: 8,
                    marginBottom: 10,
                  }}
                />
              ) : (
                <Pressable
                  style={{
                    height: 40,
                    borderColor: "gray",
                    borderWidth: 1,
                    // marginBottom: 12,
                    paddingHorizontal: 8,
                    justifyContent: "center",
                    backgroundColor: "#333",
                    borderRadius: 5,
                    width: "100%",
                  }}
                  onPress={pickImage}
                >
                  <Text style={{ color: "white", textAlign: "center" }}>
                    Add Product Image
                  </Text>
                </Pressable>
              )}
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Pressable
                style={{
                  height: 40,
                  borderColor: "gray",
                  borderWidth: 1,
                  marginBottom: 12,
                  paddingHorizontal: 8,
                  justifyContent: "center",
                  backgroundColor: "#333",
                  borderRadius: 5,
                  width: "48%",
                }}
                onPress={goBack}
              >
                <Text style={{ color: "white", textAlign: "center" }}>
                  Go Back
                </Text>
              </Pressable>
              <Pressable
                style={{
                  height: 40,
                  borderColor: "gray",
                  borderWidth: 1,
                  marginBottom: 12,
                  paddingHorizontal: 8,
                  justifyContent: "center",
                  backgroundColor: "#333",
                  borderRadius: 5,
                  width: "48%",
                }}
                onPress={addProduct}
              >
                <Text style={{ color: "white", textAlign: "center" }}>
                  Add Product
                </Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}
