import { Dimensions, StyleSheet } from 'react-native';
import { Colors } from '../../../common/colors.ts'
import { ms, s } from 'react-native-size-matters';

const { width } = Dimensions.get('window');
const itemWidth = width / 2 - s(20);
const itemHeight = (itemWidth * 4) / 3;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: s(10),
  },
  characterItem: {
    width: itemWidth,
    height: itemHeight,
    borderRadius: s(12),
    margin: s(5),
    borderWidth: 1,
    borderColor: Colors.main,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  characterItemImage: {
    width: itemWidth,
    height: itemWidth,
  },
  characterItemName: {
    paddingTop: s(20),
    paddingHorizontal: s(8),
    paddingBottom: s(4),
    fontSize: ms(14),
    fontWeight: '600',
    color: Colors.black80,
  },
  characterItemGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  characterItemDescription: {
    paddingHorizontal: s(8),
    paddingBottom: s(8),
    fontSize: ms(11),
    color: Colors.black60,
  },
});
