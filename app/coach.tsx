import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge, BouncingDots, Chip, Field, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { fetchMessage } from '@/lib/ai';
import type { Activity } from '@/lib/heat';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER, MESSAGE_KINDS, type MessageKind, type MessageResult } from '@/lib/types';

const ACTIVITIES: Activity[] = ['Light', 'Moderate', 'Heavy'];
export default function CoachScreen() {
  const { recordHistory } = useApp();
  const { pad, contentMaxWidth } = useResponsive();
  const [kind, setKind] = useState<MessageKind>('plan');
  const [activity, setActivity] = useState<Activity>('Moderate');
  const [temp, setTemp] = useState('92');
  const [humidity, setHumidity] = useState('55');
  const [note, setNote] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<MessageResult | null>(null);
  const build = async () => {
    setBusy(true);
    try {
      const r = await fetchMessage({ kind, tempF: Number(temp) || 92, humidity: Number(humidity) || 55, activity, note, name });
      setResult(r);
      recordHistory('Coach draft: ' + MESSAGE_KINDS.find((k) => k.id === kind)?.label, 'message', null, r.message.slice(0, 120));
    } finally { setBusy(false); }
  };
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="Heat coach" />
        <Text style={styles.body}>A plain words plan for your conditions, or a message for your crew. HeatShield never sends anything for you.</Text>
        <Text style={styles.fieldLabel}>WHAT DO YOU NEED?</Text>
        <View style={styles.chipRow}>{MESSAGE_KINDS.map((k) => (<Chip key={k.id} label={k.label} selected={kind === k.id} onPress={() => setKind(k.id)} />))}</View>
        <Field label="Temperature in F" placeholder="92" value={temp} onChangeText={setTemp} keyboardType="numeric" />
        <Field label="Humidity percent" placeholder="55" value={humidity} onChangeText={setHumidity} keyboardType="numeric" />
        <Text style={styles.fieldLabel}>HOW HARD ARE YOU WORKING?</Text>
        <View style={styles.chipRow}>{ACTIVITIES.map((a) => (<Chip key={a} label={a} selected={activity === a} onPress={() => setActivity(a)} />))}</View>
        <Field label="Your name (optional)" placeholder="Sign the crew message" value={name} onChangeText={setName} />
        <Text style={styles.fieldLabel}>ANYTHING TO ADD? (OPTIONAL)</Text>
        <TextInput value={note} onChangeText={setNote} multiline placeholder="For example: roofing crew of six, shade tent by the gate, shift ends at 4 PM."
          placeholderTextColor={palette.inkLight} style={styles.noteInput} />
        {busy ? <BouncingDots /> : <PrimaryButton label="Build my plan" onPress={() => { void build(); }} />}
        {result ? (
          <View style={styles.card}>
            <View style={styles.resultHead}><Text style={styles.cardTitle}>Your plan</Text><Badge label={result.source === 'live' ? 'LIVE AI' : 'DEMO'} tone={result.source === 'live' ? 'live' : 'demo'} /></View>
            <Text style={styles.body}>{result.message}</Text>
            {result.tips.length ? (<><Text style={styles.subhead}>Worth knowing</Text>{result.tips.map((t) => (<Text key={t} style={styles.body}>• {t}</Text>))}</>) : null}
          </View>
        ) : null}
        <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 32, alignSelf: 'center', width: '100%' },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  fieldLabel: { ...type.label, color: palette.inkSoft, marginBottom: 8, marginTop: 14 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
  noteInput: { backgroundColor: palette.paper, borderWidth: 1, borderColor: palette.line, borderRadius: 14, padding: 16, minHeight: 96, fontSize: 15, color: palette.ink, textAlignVertical: 'top', marginBottom: 16 },
  card: { backgroundColor: palette.paper, borderRadius: 18, padding: 18, marginTop: 16, ...shadows.card },
  resultHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { ...type.subtitle, color: palette.ink },
  subhead: { ...type.subtitle, color: palette.tealDeep, marginTop: 14 },
  disclaimer: { ...type.caption, color: palette.inkSoft, marginTop: 16, lineHeight: 18 },
});
