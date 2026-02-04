import { View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Link } from 'expo-router';
const image = require("../../assets/splash.jpg")
const Index = () => {
  return (
    
    <ImageBackground source={image} resizeMode='cover' className='flex-1'>
      <View className='flex-1 items-center py-32 justify-between w-screen h-screen px-8'>
        {/* logo and text */}
        <View className="flex-1 gap-2 items-center">
            <FontAwesome5 name="phoenix-framework" size={160} color="#4169e1" />
       
        </View>
        <View className="flex-1 items-center w-full gap-2">
             <Text className='text-5xl font-black text-black '>WORKABLE</Text>
                <Text className="text-gray-700 text-lg text-center font-medium mt-4">Organize chaos, achieve goals, live intentionally with simple todo power.</Text>
               <Link href='./(auth)/login' asChild> 
                <TouchableOpacity style={{paddingVertical: 16}} className="bg-[#4169e1] rounded-full  w-full">
                    <Text className="text-white text-lg font-bold text-center">Get Started</Text>

                </TouchableOpacity>
                </Link>
                <Text className="text-gray-600 text-xs text-center font-medium tracking-widest">FREE FOREVER</Text>
        </View>
      </View>
    </ImageBackground>
   
  );
};

export default Index;
