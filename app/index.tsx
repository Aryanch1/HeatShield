import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { Badge, Chip, FadeIn, LoopRefresh, PrimaryButton, ScreenShell, SectionTitle } from '@/components/ui';
import { buildHeatPlan, type Activity } from '@/lib/heat';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { CATEGORIES, DEMO_NOTE, DISCLAIMER, type ItemCategory } from '@/lib/types';

const ACTIVITIES: Activity[] = ['Light', 'Moderate', 'Heavy'];
function Stepper({ label, value, unit, onChange, min, max, step }: { label: string; value: number; unit: string; onChange: (v: number) => void; min: number; max: number; step: number }) {
  return (
    <View style={styles.stepper}>
      <Text style={styles.stepLabel}>{label}</Text>
      <View style={styles.stepRow}>
        <Pressable accessibilityRole="button" accessibilityLabel={'Lower ' + label} style={styles.stepBtn} onPress={() => onChange(Math.max(min, value - step))}><Text style={styles.stepBtnText}>−</Text></Pressable>
        <Text style={styles.stepValue}>{value}{unit}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={'Raise ' + label} style={styles.stepBtn} onPress={() => onChange(Math.min(max, value + step))}><Text style={styles.stepBtnText}>+</Text></Pressable>
      </View>
    </View>
  );
}
export default function TodayScreen() {
  const { items, focusItemId, reuseNote, reuseTick } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth, twoPane, display } = useResponsive();
  const [tempF, setTempF] = useState(92);
  const [humidity, setHumidity] = useState(55);
  const [activity, setActivity] = useState<Activity>('Moderate');
  const [category, setCategory] = useState<ItemCategory | 'All'>('All');
  const [refreshing, setRefreshing] = useState(false);
  const plan = useMemo(() => buildHeatPlan(tempF, humidity, activity), [tempF, humidity, activity]);
  const windows = items.filter((i) => category === 'All' || i.category === category);
  const sunLevel = Math.min(1, Math.max(0.08, (plan.feelsLikeF - 70) / 45));
  const refresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 900); };
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={palette.coral} />}
        contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <View style={styles.headRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.kicker}>HEATSHIELD · TODAY</Text>
            <Text style={[styles.hero, display]}>Beat the heat, on schedule.</Text>
          </View>
          <LoopRefresh active={refreshing} onPress={refresh} />
        </View>
        {reuseNote && reuseTick > 0 ? <View style={styles.banner}><Text style={styles.bannerText}>Reused from history: {reuseNote}. The matching window is highlighted below.</Text></View> : null}
        <View style={styles.arcCard}>
          <Svg width="100%" height={130} viewBox="0 0 320 130">
            <Path d="M20 118 A 150 105 0 0 1 300 118" fill="none" stroke={palette.tealSoft} strokeWidth={12} strokeLinecap="round" />
            <Path d="M20 118 A 150 105 0 0 1 300 118" fill="none" stroke={palette.marigold} strokeWidth={12} strokeLinecap="round" strokeDasharray={String(330 * sunLevel) + ' 330'} />
            <Circle cx={20 + 280 * sunLevel} cy={118 - 100 * Math.sin(Math.PI * sunLevel)} r={17} fill={palette.marigold} stroke={palette.coral} strokeWidth={5} />
          </Svg>
          <View style={styles.arcStats}>
            <View><Text style={styles.bigNum}>{plan.feelsLikeF}°F</Text><Text style={styles.statLabel}>FEELS LIKE</Text></View>
            <View><Text style={styles.bigNum}>{plan.risk}</Text><Text style={styles.statLabel}>HEAT RISK</Text></View>
            <View><Text style={styles.bigNum}>{plan.breakMinutes} min</Text><Text style={styles.statLabel}>SHADE / HOUR</Text></View>
            <View><Text style={styles.bigNum}>{plan.waterCupsPerHour} cups</Text><Text style={styles.statLabel}>WATER / HOUR</Text></View>
          </View>
          <Text style={styles.headline}>{plan.headline}</Text>
          {plan.steps.map((s) => (<Text key={s} style={styles.body}>• {s}</Text>))}
        </View>
        <SectionTitle>Your conditions</SectionTitle>
        <View style={twoPane ? styles.twoCol : undefined}>
          <Stepper label="Temperature" value={tempF} unit="°F" onChange={setTempF} min={60} max={120} step={1} />
          <Stepper label="Humidity" value={humidity} unit="%" onChange={setHumidity} min={0} max={100} step={5} />
        </View>
        <Text style={styles.fieldLabel}>HOW HARD ARE YOU WORKING?</Text>
        <View style={styles.chipRow}>{ACTIVITIES.map((a) => (<Chip key={a} label={a} selected={activity === a} onPress={() => setActivity(a)} />))}</View>
        <PrimaryButton label="Open my break plan" onPress={() => router.push('/plan')} />
        <SectionTitle>Hourly heat timeline</SectionTitle>
        <Text style={styles.body}>{DEMO_NOTE}</Text>
        <View style={[styles.chipRow, { marginTop: 12 }]}>
          <Chip label="All" selected={category === 'All'} onPress={() => setCategory('All')} />
          {CATEGORIES.map((c) => (<Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />))}
        </View>
        {windows.length === 0 ? <View style={styles.card}><Text style={styles.cardTitle}>No windows here</Text><Text style={styles.body}>Pick another part of the day above.</Text></View> : null}
        {windows.map((item, i) => (
          <FadeIn key={item.id} index={i}>
            <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/detail', params: { id: item.id } })}
              style={[styles.card, focusItemId === item.id && styles.cardFocus, !item.available && styles.cardPeak]}>
              <View style={styles.cardHead}><Text style={styles.cardTitle}>{item.name}</Text><Badge label="DEMO" /></View>
              <Text style={styles.meta}>{item.owner} · {item.distance} · {item.loanDays}</Text>
              <Text style={styles.body}>{item.note}</Text>
            </Pressable>
          </FadeIn>
        ))}
        <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 12, paddingBottom: 32, alignSelf: 'center', width: '100%' },
  headRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  kicker: { ...type.label, color: palette.coral },
  hero: { color: palette.tealDeep, marginTop: 6 },
  banner: { backgroundColor: palette.tealSoft, borderRadius: 14, padding: 14, marginTop: 14 },
  bannerText: { ...type.body, color: palette.tealDeep },
  arcCard: { backgroundColor: palette.paper, borderRadius: 18, padding: 18, marginTop: 18, ...shadows.card },
  arcStats: { flexDirection: 'row', flexWrap: 'wrap', gap: 18, marginTop: 6 },
  bigNum: { fontFamily: 'SpaceGrotesk_700Bold', fontSize: 26, color: palette.coral },
  statLabel: { ...type.label, color: palette.inkSoft, marginTop: 2 },
  headline: { ...type.subtitle, color: palette.ink, marginTop: 14 },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  twoCol: { flexDirection: 'row', gap: 14 },
  stepper: { flex: 1, backgroundColor: palette.paper, borderRadius: 18, padding: 16, marginBottom: 12, ...shadows.float },
  stepLabel: { ...type.label, color: palette.inkSoft },
  stepRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  stepBtn: { width: 46, height: 46, borderRadius: 23, backgroundColor: palette.coralSoft, alignItems: 'center', justifyContent: 'center' },
  stepBtnText: { fontSize: 22, fontWeight: '800', color: palette.coralDeep },
  stepValue: { fontFamily: 'SpaceGrotesk_700Bold', fontSize: 24, color: palette.ink },
  fieldLabel: { ...type.label, color: palette.inkSoft, marginBottom: 8, marginTop: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
  card: { backgroundColor: palette.paper, borderRadius: 18, padding: 18, marginBottom: 12, ...shadows.float },
  cardFocus: { borderWidth: 2, borderColor: palette.coral },
  cardPeak: { backgroundColor: palette.warnSoft },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  cardTitle: { ...type.subtitle, color: palette.ink, flex: 1 },
  meta: { ...type.caption, color: palette.teal, marginTop: 6 },
  disclaimer: { ...type.caption, color: palette.inkSoft, marginTop: 16, lineHeight: 18 },
});
