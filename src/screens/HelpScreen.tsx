import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Screen from '../components/Screen';
import { Colors, Radius, Space } from '../theme';

const STEPS = [
  { title: 'עוצרים', body: 'מנתקים את השיחה או סוגרים את ההודעה. לא עונים, ולא מעבירים עוד כסף.' },
  { title: 'מתקשרים לבנק ולחברת האשראי', body: 'למספר שבגב הכרטיס. מבקשים לחסום את הכרטיס, ומספרים בדיוק מה קרה. ככל שמקדימים, גדל הסיכוי לעצור את הכסף.' },
  { title: 'מחליפים סיסמאות', body: 'קודם של המייל ושל הבנק. אם התקנתם תוכנה או נתתם שליטה, עושים את זה ממכשיר אחר.' },
  { title: 'שומרים הוכחות ומדווחים', body: 'לא מוחקים הודעות. מצלמים את המסך, ומגישים תלונה במשטרה.' },
  { title: 'מספרים לאדם קרוב', body: 'הונאות עובדות גם על אנשים חכמים וזהירים. אין במה להתבייש, ולא צריך להתמודד לבד.' },
];

const NUMBERS = [
  { dial: '100', label: 'משטרה: 100', body: 'כשההונאה קורית עכשיו, או כשמאיימים עליכם.' },
  { dial: '119', label: 'מערך הסייבר: 119', body: 'דיווח על הודעה חשודה, פריצה או התחזות.' },
  { dial: '*8840', label: 'מוקד אזרחים ותיקים: 8840*', body: 'מידע וסיוע לאזרחים ותיקים ולמשפחות, בימים א׳ עד ה׳.' },
];

export default function HelpScreen() {
  return (
    <Screen back="למסך הראשי" title="קרה משהו חשוד? נושמים, ועושים כך">
      {STEPS.map((step, i) => (
        <View key={step.title} style={styles.card}>
          <AppText heading={2} size="lead" color={Colors.primary}>{`${i + 1}. ${step.title}`}</AppText>
          <AppText>{step.body}</AppText>
        </View>
      ))}
      <AppText heading={2} size="title" style={styles.section}>למי מתקשרים</AppText>
      {NUMBERS.map(n => (
        <View key={n.dial} style={styles.card}>
          <Button label={n.label} icon="phone" onPress={() => Linking.openURL(`tel:${n.dial}`)} />
          <AppText center>{n.body}</AppText>
        </View>
      ))}
      <AppText size="small" color={Colors.muted}>
        המשחק הוא כלי לימוד. הוא לא מחליף את הבנק, את המשטרה או ייעוץ מקצועי.
      </AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { paddingTop: Space.md },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line, padding: Space.md, gap: Space.sm },
});
