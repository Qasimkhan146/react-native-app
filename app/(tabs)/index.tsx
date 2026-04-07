import CategorySection from '@/components/homeComponents/HomeCategoriesSection';
import HomeHeader from '@/components/homeComponents/HomeHeader';
import { StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <HomeHeader />
      <CategorySection />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: '#e0ebf1',
    rowGap: 30
  },
})