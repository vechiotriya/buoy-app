import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { useUploadProfilePictureMutation } from "../services/userApi";
import { useScanReceiptMutation } from "../services/receiptApi";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { useRouter } from "expo-router";
import { useToast } from "./ToastContextProvider";

export function useImageUpload() {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploadProfilePicture, { isLoading }] =
    useUploadProfilePictureMutation();
  const [scanReceipt, { isLoading: isScanning }] = useScanReceiptMutation();
  const router = useRouter();
  const { show } = useToast();

  const pickImage = async (type: 'profile' | 'receipt') => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      setError("Gallery permission is required.");
      return;
    }

    const result = type==='profile'? await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8, // slight compression to reduce payload
      shape: "oval",
    }): await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
    });
    console.log("result image", result);

    if (!result?.canceled) {
      setError("");
      return result?.assets?.[0]?.uri;
    }
  };

  const takePhoto = async (type: 'profile' | 'receipt') => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      setError("Camera permission is required.");
      return;
    }

    const result = type==='profile'? await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      shape: "oval",
      quality: 0.7,
    }): await ImagePicker.launchCameraAsync({
      allowsEditing: true,
    });

    if (!result.canceled) {
      setError("");
      return result.assets[0].uri;
    }
  };

  const prepareReceiptImage = async (imageUri: string) => {
    const context = ImageManipulator.manipulate(imageUri);
    context.resize({ width: 600 });
    const renderedImage = await context.renderAsync();
    const result = await renderedImage.saveAsync({
      compress: 0.7,
      format: SaveFormat.JPEG,
    });
    return result.uri;
  };

  const uploadReceipt = async (image: string) => {
    if (!image) {
      setError("Please select an image first.");
      return;
    }
    const imageUri = await prepareReceiptImage(image);
    try {
      const filename = imageUri?.split("/")?.pop();
      const extension = filename?.split(".")?.pop()?.toLowerCase();
      const mimeType = extension === "png" ? "image/png" : "image/jpeg";
      const formData = new FormData();
      formData?.append("file", {
        uri: imageUri,
        name: filename,
        type: mimeType,
      });
      scanReceipt(formData)
        .unwrap()
        .then((response) => {
          console.log("Uploaded receipt...", response);
          setError("");
          setUploading(false);
          router.push({
            pathname: "/add-transaction",
            params: {
              type: "expense",
              receiptComments: response.merchant,
              receiptAmount: response.total.toString(),
              receiptDate: response.date.split("/").reverse().join("-"),
            },
          });
        }).catch((error) => {
          show({type: "error", title: "Failed to upload", message: JSON.parse(error.data).error});
          setError("Failed to upload receipt");
          setUploading(false);
        });
    } catch (error) {
      console.error("Error uploading receipt:", error);
      setError("Failed to upload receipt.");
      setUploading(false);
    }
  };
  const uploadProfile = (imageUri: string) => {
    if (!imageUri) {
      setError("Please select an image first.");
      return;
    }

    try {
      const filename = imageUri?.split("/")?.pop();
      const extension = filename?.split(".")?.pop()?.toLowerCase();
      const mimeType = extension === "png" ? "image/png" : "image/jpeg";
      const formData = new FormData();
      formData?.append("file", {
        uri: imageUri,
        name: filename,
        type: mimeType,
      });
      uploadProfilePicture(formData)
        .unwrap()
        .then((response) => {
          console.log("Uploading pfp...", response);
          setError("");
          setUploading(false);
        });
    } catch (error) {
      console.error("Error uploading image:", error);
      setError("Failed to upload image.");
      setUploading(false);
    }
  };

  return {
    uploading,
    error,
    pickImage,
    takePhoto,
    uploadProfile,
    uploadReceipt,
  };
}
