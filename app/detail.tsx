import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GhostButton, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { items, recordHistory, requestLoan, loanIds } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  const item = items.find((i) => i.id === id) ?? null;
  useEffect(() => { if (item) recordHistory('Viewed ' + item.name, 'item', item.id, item.owner + ' · ' + item.distance); }, [item, recordHistory]);
  if (!item) {
    return (
      <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <HubHeader title="Heat window" />
          <View style={styles.card}><Text style={styles.title}>This window is not on the timeline</Text><Text style={styles.body}>It may have been cleared with the demo data. Head back to Today and pick another window.</Text><View style={styles.gap} /><PrimaryButton label="Back to Today" onPress={() => router.replace('/')} /></View>
        </ScrollView>
      </SafeAreaView></ScreenShell>
    );
  }
  const checked = loanIds.includes(item.id);
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title={item.category} />
        <View style={[styles.banner, !item.available && styles.bannerPeak]}>
          <Text style={styles.bannerName}>{item.name}</Text>
          <Text style={styles.bannerMeta}>{item.owner} · {item.distance} · {item.available ? 'Workable with breaks' : 'Peak heat, pause heavy work'}</Text>
          <Text style={styles.demoTag}>DEMO WINDOW</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.subhead}>What this window means</Text><Text style={styles.body}>{item.note}</Text>
          <Text style={styles.subhead}>Break guidance</Text><Text style={styles.body}>{item.loanDays}. Rest in real shade, sip water, and check your buddy before starting again.</Text>
          <Text style={styles.subhead}>Warning signs</Text><Text style={styles.body}>Headache, dizziness, nausea, cramps or pale clammy skin mean stop and cool down. Confusion, fainting, vomiting or hot dry skin is an emergency, call emergency services.</Text>
        </View>
        <PrimaryButton label={checked ? 'Shade break done, see my plan' : 'Mark shade break done'}
          onPress={() => { requestLoan(item.id); recordHistory('Shade break done: ' + item.name, 'loan', item.id, item.owner + ' · ' + item.loanDays, [item.id]); router.push('/plan'); }} />
        <View style={styles.gap} />
        <GhostButton label="Ask the coach" onPress={() => router.push('/coach')} />
        <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 32, alignSelf: 'center', width: '100%' },
  banner: { backgroundColor: palette.teal, borderRadius: 18, padding: 22, marginBottom: 14, ...shadows.card },
  bannerPeak: { backgroundColor: palette.coralDeep },
  bannerName: { fontFamily: 'SpaceGrotesk_700Bold', fontSize: 30, lineHeight: 36, color: '#FFFFFF' },
  bannerMeta: { ...type.body, color: '#FFFFFF', marginTop: 8 },
  demoTag: { ...type.label, color: palette.marigoldSoft, marginTop: 12 },
  card: { backgroundColor: palette.paper, borderRadius: 18, padding: 18, marginBottom: 16, ...shadows.float },
  title: { ...type.title, color: palette.ink },
  subhead: { ...type.subtitle, color: palette.tealDeep, marginTop: 14 },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  gap: { height: 12 },
  disclaimer: { ...type.caption, color: palette.inkSoft, marginTop: 16, lineHeight: 18 },
});
