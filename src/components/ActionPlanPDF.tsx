'use client';

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
} from '@react-pdf/renderer';
import {
  IntakeData,
  TechniqueMatch,
  matchTechnique,
  calculateDaysUntil,
  getPlanType,
  goalOptions,
  obstacleOptions,
} from '@/data/techniques';

// PDF Styles
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 11,
    lineHeight: 1.5,
  },
  header: {
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#0d9488',
    paddingBottom: 15,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#64748b',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    color: '#0d9488',
    marginBottom: 10,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  label: {
    width: 140,
    color: '#64748b',
  },
  value: {
    flex: 1,
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
  },
  techniqueBox: {
    backgroundColor: '#f0fdfa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  techniqueName: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    color: '#0d9488',
    marginBottom: 8,
  },
  rationale: {
    fontSize: 10,
    color: '#475569',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  instructionList: {
    marginTop: 8,
  },
  instruction: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  instructionNumber: {
    width: 20,
    fontFamily: 'Helvetica-Bold',
    color: '#0d9488',
  },
  instructionText: {
    flex: 1,
    color: '#334155',
  },
  dayCard: {
    backgroundColor: '#f8fafc',
    padding: 12,
    marginBottom: 10,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#0d9488',
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  dayTitle: {
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
  },
  dayDuration: {
    color: '#64748b',
    fontSize: 10,
  },
  dayTasks: {
    marginTop: 4,
  },
  taskItem: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  checkbox: {
    width: 12,
    height: 12,
    borderWidth: 1,
    borderColor: '#94a3b8',
    marginRight: 8,
    marginTop: 2,
  },
  taskText: {
    flex: 1,
    color: '#475569',
    fontSize: 10,
  },
  mbhtSection: {
    backgroundColor: '#fef3c7',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  mbhtTitle: {
    fontFamily: 'Helvetica-Bold',
    color: '#92400e',
    marginBottom: 8,
  },
  mbhtTable: {
    marginTop: 10,
  },
  mbhtRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#fcd34d',
    paddingVertical: 6,
  },
  mbhtCell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 10,
  },
  mbhtHeaderCell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#92400e',
  },
  footer: {
    marginTop: 30,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  footerText: {
    fontSize: 9,
    color: '#94a3b8',
    textAlign: 'center',
  },
  footerLink: {
    color: '#0d9488',
  },
});

interface DayPlan {
  day: number;
  focus: string;
  tasks: string[];
  duration: string;
}

function generateDayPlans(
  technique: TechniqueMatch,
  planType: 'full' | 'compressed' | 'emergency',
  timeCommitment: string
): DayPlan[] {
  if (planType === 'emergency') {
    return [
      {
        day: 1,
        focus: 'Day of Event',
        duration: '10-15 min',
        tasks: [
          `Practice ${technique.technique} for ${technique.duration}`,
          'Focus on slow, controlled breathing',
          'Use 30 minutes before your event',
          'Remember: you are prepared',
        ],
      },
    ];
  }

  if (planType === 'compressed') {
    return [
      {
        day: 1,
        focus: 'Foundation',
        duration: timeCommitment + ' min',
        tasks: [
          'Measure baseline MBHT (breath hold after exhale)',
          'Record in tracker below',
          `Practice ${technique.technique} for ${technique.duration}`,
          'Note how you feel before/after',
        ],
      },
      {
        day: 2,
        focus: 'Deepening',
        duration: timeCommitment + ' min',
        tasks: [
          'Morning: measure MBHT',
          `Practice ${technique.technique} for ${technique.duration}`,
          'Visualize your event while breathing',
          'Evening: optional second session',
        ],
      },
      {
        day: 3,
        focus: 'Event Day',
        duration: '15 min',
        tasks: [
          'Morning session: 10 minutes',
          '30 min before event: 5 min practice',
          'Use technique as needed during event',
          'Post-event: celebrate your preparation',
        ],
      },
    ];
  }

  // Full 7-day protocol
  return [
    {
      day: 1,
      focus: 'Baseline & Foundation',
      duration: timeCommitment + ' min',
      tasks: [
        'Measure MBHT (Maximum Breath Hold Time after exhale)',
        'Record baseline - this is your starting point',
        `Learn ${technique.technique}`,
        'Practice for 5-10 minutes',
      ],
    },
    {
      day: 2,
      focus: 'Building Awareness',
      duration: timeCommitment + ' min',
      tasks: [
        'Morning MBHT measurement',
        `Practice ${technique.technique} - ${technique.duration}`,
        'Notice breathing patterns throughout day',
        'Journal: what situations trigger stress breathing?',
      ],
    },
    {
      day: 3,
      focus: 'Deepening Practice',
      duration: timeCommitment + ' min',
      tasks: [
        'MBHT check (should see small improvement)',
        `Extended ${technique.technique} session`,
        'Add visualization: see yourself calm at your event',
        'Practice in different positions (sitting, standing)',
      ],
    },
    {
      day: 4,
      focus: 'Integration',
      duration: timeCommitment + ' min',
      tasks: [
        'Morning breathwork session',
        'Apply technique during low-stakes stress moment',
        'Notice the shift in your response',
        'Evening: relaxation-focused session',
      ],
    },
    {
      day: 5,
      focus: 'Stress Testing',
      duration: timeCommitment + ' min',
      tasks: [
        'MBHT measurement',
        'Simulate event conditions while practicing',
        'Practice speaking/performing while breathing',
        'Build confidence in your preparation',
      ],
    },
    {
      day: 6,
      focus: 'Refinement',
      duration: timeCommitment + ' min',
      tasks: [
        'Gentle practice - no pushing',
        'Review what works best for you',
        'Prepare event-day routine',
        'Light evening session, early rest',
      ],
    },
    {
      day: 7,
      focus: 'Event Day',
      duration: '15 min',
      tasks: [
        'Morning: 10-minute foundation session',
        '30 min before event: 5-minute practice',
        'Use micro-practices as needed',
        'Trust your preparation',
      ],
    },
  ];
}

// The PDF Document Component
function ActionPlanDocument({ data }: { data: IntakeData }) {
  const technique = matchTechnique(data.obstacle);
  const daysUntil = calculateDaysUntil(data.eventDate);
  const planType = getPlanType(daysUntil);
  const dayPlans = generateDayPlans(technique, planType, data.timeCommitment);
  const goalLabel = goalOptions.find((g) => g.value === data.goalType)?.label || data.goalType;
  const obstacleLabel = obstacleOptions.find((o) => o.value === data.obstacle)?.label || data.obstacle;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Neurosomatics Action Plan</Text>
          <Text style={styles.subtitle}>
            Personalized breathwork protocol for {data.name}
          </Text>
        </View>

        {/* Summary Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Profile</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Preparing for:</Text>
            <Text style={styles.value}>{goalLabel}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Event Date:</Text>
            <Text style={styles.value}>{formatDate(data.eventDate)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Days until event:</Text>
            <Text style={styles.value}>{daysUntil} days</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Primary challenge:</Text>
            <Text style={styles.value}>{obstacleLabel}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Protocol type:</Text>
            <Text style={styles.value}>
              {planType === 'full' && '7-Day Full Protocol'}
              {planType === 'compressed' && '3-Day Compressed Protocol'}
              {planType === 'emergency' && 'Same-Day Emergency Protocol'}
            </Text>
          </View>
        </View>

        {/* Matched Technique */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Matched Technique</Text>
          <View style={styles.techniqueBox}>
            <Text style={styles.techniqueName}>{technique.technique}</Text>
            <Text style={styles.rationale}>{technique.rationale}</Text>
            <Text style={{ fontFamily: 'Helvetica-Bold', marginBottom: 4 }}>
              How to practice ({technique.duration}):
            </Text>
            <View style={styles.instructionList}>
              {technique.instructions.map((instruction, i) => (
                <View key={i} style={styles.instruction}>
                  <Text style={styles.instructionNumber}>{i + 1}.</Text>
                  <Text style={styles.instructionText}>{instruction}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Day-by-Day Plan */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Daily Plan</Text>
          {dayPlans.map((day) => (
            <View key={day.day} style={styles.dayCard}>
              <View style={styles.dayHeader}>
                <Text style={styles.dayTitle}>
                  Day {day.day}: {day.focus}
                </Text>
                <Text style={styles.dayDuration}>{day.duration}</Text>
              </View>
              <View style={styles.dayTasks}>
                {day.tasks.map((task, i) => (
                  <View key={i} style={styles.taskItem}>
                    <View style={styles.checkbox} />
                    <Text style={styles.taskText}>{task}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* MBHT Tracker */}
        <View style={styles.mbhtSection}>
          <Text style={styles.mbhtTitle}>MBHT Progress Tracker</Text>
          <Text style={{ fontSize: 9, color: '#92400e', marginBottom: 8 }}>
            Maximum Breath Hold Time after exhale. Test once per day, same time.
            Normal improvement: 2-5 seconds per week.
          </Text>
          <View style={styles.mbhtTable}>
            <View style={styles.mbhtRow}>
              <Text style={styles.mbhtHeaderCell}>Day</Text>
              {dayPlans.map((day) => (
                <Text key={day.day} style={styles.mbhtHeaderCell}>
                  {day.day}
                </Text>
              ))}
            </View>
            <View style={styles.mbhtRow}>
              <Text style={styles.mbhtCell}>MBHT (sec)</Text>
              {dayPlans.map((day) => (
                <Text key={day.day} style={styles.mbhtCell}>
                  ____
                </Text>
              ))}
            </View>
            <View style={styles.mbhtRow}>
              <Text style={styles.mbhtCell}>Notes</Text>
              {dayPlans.map((day) => (
                <Text key={day.day} style={styles.mbhtCell}>
                  ____
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Generated by Chai with Jai - Neurosomatics Action Plan
          </Text>
          <Text style={styles.footerText}>
            Questions? Reach out at jai@chaiwithjai.com
          </Text>
        </View>
      </Page>
    </Document>
  );
}

// Export function to generate and download PDF
export async function generatePDF(data: IntakeData): Promise<Blob> {
  const blob = await pdf(<ActionPlanDocument data={data} />).toBlob();
  return blob;
}

export async function downloadPDF(data: IntakeData): Promise<void> {
  const blob = await generatePDF(data);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `NAP-${data.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
