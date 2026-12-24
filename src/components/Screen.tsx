import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { Colors, MAX_WIDTH, Space } from '../theme';
import AppText from './AppText';
import Button from './Button';

interface Props {
  title?: string;
  /** Text of the way back. Always says where it leads. */
  back?: string;
  /** Drawn above the column, across the whole width. */
  banner?: React.ReactNode;
  children: React.ReactNode;
}

/** Page frame: a readable column that scrolls, with an optional way home and title. */
export default function Screen({ title, back, banner, children }: Props) {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View role="main" style={styles.main}>
          {banner}
          <View style={styles.column}>
          {back && (
            <Button
              label={back}
              icon="arrow-right"
              variant="quiet"
              onPress={() => navigation.popToTop()}
              style={styles.back}
            />
          )}
          {title && <AppText heading={1} size="title">{title}</AppText>}
          {children}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.page },
  scroll: { flex: 1 },
  main: { width: '100%', alignItems: 'center' },
  content: { paddingBottom: Space.xl * 2 },
  column: { width: '100%', maxWidth: MAX_WIDTH, gap: Space.md, paddingHorizontal: Space.md, paddingTop: Space.sm },
  back: { alignSelf: 'flex-start', paddingHorizontal: Space.xs },
});
