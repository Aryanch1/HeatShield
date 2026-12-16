import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassCard, HubHeader, ScreenShell } from '@/components/ui';
import { palette, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';

const QA = [
  { q: 'How does HeatShield plan my day?', a: 'Enter the temperature, humidity and how hard you are working. HeatShield estimates the feels like heat, names the risk level, and gives shade break minutes and water cups per hour, plus an hourly timeline for the day.' },
  { q: 'Are the hourly windows real weather?', a: 'Not yet. The timeline is a demo day, labelled DEMO, so you can see how the planning works. Your own temperature and humidity entries shape the risk plan above it.' },
  { q: 'What are the warning signs of heat illness?', a: 'Headache, dizziness, nausea, cramps, heavy sweating or pale clammy skin mean stop, shade, cool and sip water. Confusion, fainting, vomiting or hot dry skin is an emergency: cool the person and call emergency services.' },
  { q: 'Does HeatShield replace workplace rules?', a: 'Never. HeatShield gives general guidance only and is not medical advice. Follow your workplace heat rules, your supervisor, and your doctor or pharmacist for personal advice.' },
  { q: 'How much water is too much?', a: 'Sip steadily rather than forcing huge amounts at once, and add electrolytes or a salty meal on long sweaty shifts. If you feel bloated, confused or unwell, seek medical help.' },
];
export default function HelpScreen() {
  const { pad, contentMaxWidth } = useResponsive();
  return (
    <ScreenShell><SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="Help" />
        <Text style={styles.finePrint}>{DISCLAIMER}</Text>
        {QA.map((item) => (
          <View key={item.q} style={styles.gapWrap}><GlassCard><Text style={styles.q}>{item.q}</Text><Text style={styles.body}>{item.a}</Text></GlassCard></View>
        ))}
      </ScrollView>
    </SafeAreaView></ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  q: { ...type.subtitle, color: palette.ink },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  finePrint: { ...type.caption, color: palette.inkLight, marginBottom: 6, lineHeight: 17 },
  gapWrap: { marginTop: 12 },
});
