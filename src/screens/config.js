import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';

import style from '@/src/assets/style/style';
import { Platform, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View>
      <View style={style.header} >
        <Text style={style.title} >Config</Text>
      </View>
    </View>

  );
}
