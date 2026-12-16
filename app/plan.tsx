import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GhostButton, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { LoopMark } from '@/lib/icons';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';

export default function PlanScreen() {
  const { items, loanIds, requestLoan, returnLoan, recordHistory, reuseNote, reuseTick } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  const [cups, setCups] = useState(0);
  const [dismissedTick, setDismissedTick] = useState(0);
  const done = items.filter((i) => loanIds.includes(i.id));
  const banner = reuseTick > dismissedTick && reuseNote ? 'Reused from history: ' + reuseNote + '. Your checked windows below are updated.' : null;
  const save = () => recordHistory('Break plan (' + done.length + ' windows checked)', 'loan', null, done.map((d) => d.name).join(', '), done.map((d) => d.id));
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="My break plan" />
        {banner ? <Pressable onPress={() => setDismissedTick(reuseTick)} style={styles.banner}><Text style={styles.bannerText}>{banner} Tap to dismiss.</Text></Pressable> : null}
        <View style={styles.summary}>
          <LoopMark size={56} fill={items.length ? done.length / items.length : 0} />
          <View style={{ flex: 1 }}>
            <Text style={styles.bigNum}>{done.length} of {items.length} windows</Text>
            <Text style={styles.body}>checked off this visit. The sun climbs as you complete shade breaks. Your checklist starts fresh every visit, history is saved.</Text>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Water this shift</Text>
          <Text style={styles.body}>{cups} cups logged. Sip steadily, do not wait for thirst.</Text>
          <View style={styles.cupRow}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <Pressable key={n} accessibilityRole="button" accessibilityLabel={'Log ' + n + ' cups'} onPress={() => setCups(n === cups ? n - 1 : n)}
                style={[styles.cup, n <= cups && styles.cupFull]}><Text style={[styles.cupText, n <= cups && styles.cupTextFull]}>{n}</Text></Pressable>
            ))}
          </View>
        </View>
        {items.map((item) => {
          const checked = loanIds.includes(item.id);
          return (
            <Pressable key={item.id} accessibilityRole="button" onPress={() => { if (checked) returnLoan(item.id); else { requestLoan(item.id); recordHistory('Shade break done: ' + item.name, 'loan', item.id, item.loanDays, [item.id]); } }}
              style={[styles.card, checked && styles.cardDone]}>
              <Text style={styles.cardTitle}>{checked ? '✓ ' : '○ '}{item.name}</Text>
              <Text style={styles.meta}>{item.owner} · {item.distance} · {item.loanDays}</Text>
              <Text style={styles.body}>{checked ? 'Done. Water, shade, and check your buddy before the next window.' : item.note}</Text>
            </Pressable>
          );
        })}
        <PrimaryButton label="Save plan to history" onPress={save} />
        <View style={styles.gap} />
        <GhostButton label="Ask the coach" onPress={() => router.push('/coach')} />
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 32, alignSelf: 'center', width: '100%' },
  banner: { backgroundColor: palette.tealSoft, borderRadius: 14, padding: 14, marginBottom: 14 },
  bannerText: { ...type.body, color: palette.tealDeep },
  summary: { flexDirection: 'row', gap: 16, alignItems: 'center', backgroundColor: palette.paper, borderRadius: 18, padding: 18, marginBottom: 12, ...shadows.card },
  bigNum: { fontFamily: 'SpaceGrotesk_700Bold', fontSize: 28, color: palette.coral },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  card: { backgroundColor: palette.paper, borderRadius: 18, padding: 18, marginBottom: 12, ...shadows.float },
  cardDone: { backgroundColor: palette.okSoft },
  cardTitle: { ...type.subtitle, color: palette.ink },
  meta: { ...type.caption, color: palette.teal, marginTop: 6 },
  cupRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  cup: { width: 46, height: 46, borderRadius: 23, backgroundColor: palette.surfaceSoft, alignItems: 'center', justifyContent: 'center' },
  cupFull: { backgroundColor: palette.teal },
  cupText: { fontWeight: '800', color: palette.tealDeep },
  cupTextFull: { color: '#FFFFFF' },
  gap: { height: 12 },
});
