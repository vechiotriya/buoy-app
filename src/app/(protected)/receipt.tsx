import { CustomIcon } from "@/src/components/CustomIcon";
import CustomText from "@/src/components/CustomText";
import MenuTab from "@/src/components/MenuTab";
import font from "@/src/constants/font";
import { useTheme } from "@/src/hooks/ThemeContextProvider";
import { useImageUpload } from "@/src/hooks/useImageUpload";
import { normalizeError } from "@/src/utils/error";
import { StyleSheet, View } from "react-native"

const Receipt = () => {
  const { themePalette } = useTheme();
  const { takePhoto,pickImage, uploadReceipt,error } = useImageUpload();
  if(error){
    normalizeError(error);
  }
  return (
    <View style={styles.container}>
      <CustomIcon name="scan" size={100} type="AntDesign"/>
      <CustomText style={{marginTop:40,paddingHorizontal:20,textAlign:"center"}} size={font.size_24} color={themePalette.text}>Take a photo or upload a picture of your receipt</CustomText>
      <View style={{marginTop:40,alignItems:"center",flexDirection:"row", gap:20}}>
      <MenuTab name="Camera" icon="camera" type="FontAwesome" onPress={async()=>{ 
        let imageUri=''; 
        imageUri= await takePhoto('receipt'); 
        uploadReceipt(imageUri)}}></MenuTab>
      <MenuTab name="Gallery" icon="photo" type="FontAwesome" onPress={async()=>{
        let imageUri='';
        imageUri= await pickImage('receipt');
        uploadReceipt(imageUri)
        }}></MenuTab>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
export default Receipt