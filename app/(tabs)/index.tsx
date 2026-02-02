import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { use, useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  FlatList,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Pressable,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { SafeAreaView } from "react-native-safe-area-context";
import { Product } from "@/src/context/types";
import { ProductContext } from "@/src/context/ProductContext";

export default function Index() {
  const context = useContext(ProductContext);
  const { productList } = context!;
  const router = useRouter();


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#121212" }}>
      <View style={{ flex: 1, padding: 16, paddingTop: 20 }}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            textAlign: "center",
            color: "white",
          }}
        >
          Product Uploader
        </Text>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingTop: 20,
          }}
        >
          {productList.length > 0 ? (
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "space-between",
              }}
            >
              {productList.map((item, index) => (
                <View
                  key={index}
                  style={{
                    width: "48%",
                    marginBottom: 20,
                  }}
                >
                  <Image
                    source={{ uri: item.productImage }}
                    style={{
                      width: "100%",
                      height: 200,
                      borderRadius: 10,
                      marginBottom: 10,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 14,

                      color: "white",
                    }}
                  >
                    {item.productName || "Product Name"}
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,

                      color: "white",
                    }}
                  >
                    {item.price ? `$${item.price}` : "Price"}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <Text
              style={{ color: "white", marginTop: 20, textAlign: "center" }}
            >
              No product uploaded yet.
            </Text>
          )}
        </ScrollView>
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
          onPress={() => router.push("/add-product")}
        >
          <Text style={{ color: "white", textAlign: "center" }}>
            Add Product
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
