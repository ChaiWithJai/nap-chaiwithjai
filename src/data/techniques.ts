export type GoalType =
  | 'presentation'
  | 'conversation'
  | 'interview'
  | 'deadline'
  | 'personal'
  | 'other';

export type ObstacleType =
  | 'anxiety'
  | 'low_energy'
  | 'scattered'
  | 'emotional'
  | 'creative'
  | 'tension';

export type TimeCommitment = '5-10' | '15-20' | '25-30';

export type ExperienceLevel = 'new' | 'some' | 'regular';

export interface IntakeData {
  name: string;
  email: string;
  goalType: GoalType;
  goalDescription: string;
  eventDate: string;
  obstacle: ObstacleType;
  timeCommitment: TimeCommitment;
  experience: ExperienceLevel;
}

export interface TechniqueMatch {
  technique: string;
  rationale: string;
  duration: string;
  instructions: string[];
}

export const goalOptions: { value: GoalType; label: string; description: string }[] = [
  {
    value: 'presentation',
    label: 'High-stakes presentation',
    description: 'Board meeting, investor pitch, keynote',
  },
  {
    value: 'conversation',
    label: 'Difficult conversation',
    description: 'Performance review, negotiation, feedback',
  },
  {
    value: 'interview',
    label: 'Job interview / career transition',
    description: 'Interview, new role, big decision',
  },
  {
    value: 'deadline',
    label: 'Creative deadline',
    description: 'Launch, proposal, project delivery',
  },
  {
    value: 'personal',
    label: 'Personal challenge',
    description: 'Health goal, relationship, life event',
  },
  {
    value: 'other',
    label: 'Something else',
    description: 'Tell me more',
  },
];

export const obstacleOptions: { value: ObstacleType; label: string; description: string }[] = [
  {
    value: 'anxiety',
    label: 'Anxiety / Nervousness',
    description: 'Racing thoughts, physical tension, worst-case thinking',
  },
  {
    value: 'low_energy',
    label: 'Low energy / Motivation',
    description: 'Tired, uninspired, hard to get started',
  },
  {
    value: 'scattered',
    label: 'Scattered focus / Overthinking',
    description: "Can't concentrate, analysis paralysis, distracted",
  },
  {
    value: 'emotional',
    label: 'Emotional reactivity',
    description: 'Quick to anger, easily frustrated, sensitive',
  },
  {
    value: 'creative',
    label: 'Creative block',
    description: "Stuck, uninspired, can't find the solution",
  },
  {
    value: 'tension',
    label: 'Physical tension / Sleep issues',
    description: 'Tight muscles, poor sleep, restless',
  },
];

export const timeOptions: { value: TimeCommitment; label: string; description: string }[] = [
  {
    value: '5-10',
    label: '5-10 minutes',
    description: 'Compressed plan - essentials only',
  },
  {
    value: '15-20',
    label: '15-20 minutes',
    description: 'Standard plan - full protocol (Recommended)',
  },
  {
    value: '25-30',
    label: '25-30 minutes',
    description: 'Deep plan - extended practice',
  },
];

export const experienceOptions: { value: ExperienceLevel; label: string; description: string }[] = [
  {
    value: 'new',
    label: 'New to this',
    description: "I haven't done structured breathwork before",
  },
  {
    value: 'some',
    label: 'Some experience',
    description: "I've tried apps or watched videos",
  },
  {
    value: 'regular',
    label: 'Regular practice',
    description: 'I have an existing breathwork routine',
  },
];

export function matchTechnique(obstacle: ObstacleType): TechniqueMatch {
  const matches: Record<ObstacleType, TechniqueMatch> = {
    anxiety: {
      technique: 'Coherence Breathing',
      rationale:
        'HRV regulation reduces anxiety response. 6 breaths per minute activates your parasympathetic nervous system, calming racing thoughts and physical tension.',
      duration: '10 minutes',
      instructions: [
        'Breathe in for 5 seconds',
        'Breathe out for 5 seconds',
        'Through your nose if possible',
        'Repeat for 10 minutes',
      ],
    },
    low_energy: {
      technique: 'Hindu Squat + Reduced Breathing',
      rationale:
        'Intermittent hypoxia activates your sympathetic nervous system for an energy boost without caffeine jitters.',
      duration: '10 minutes',
      instructions: [
        '5 Hindu Squats with exhale on the way down',
        'Immediately follow with 5 minutes reduced breathing',
        'Repeat if needed',
      ],
    },
    scattered: {
      technique: 'Reduced Breathing',
      rationale:
        'Increasing CO2 tolerance calms racing thoughts and improves focus. This creates an "open focus" state ideal for concentration.',
      duration: '10 minutes',
      instructions: [
        'Breathe normally but slightly less than you want to',
        'Create a gentle air hunger sensation',
        'Maintain for 10 minutes',
        'Focus improves as CO2 tolerance builds',
      ],
    },
    emotional: {
      technique: 'Coherence Breathing',
      rationale:
        'Parasympathetic activation creates emotional balance. When your nervous system is regulated, you respond instead of react.',
      duration: '10 minutes',
      instructions: [
        '5 seconds inhale, 5 seconds exhale',
        'Place hand on heart if helpful',
        'Focus on smooth, even breaths',
        'Practice before emotionally charged situations',
      ],
    },
    creative: {
      technique: 'Reduced Breathing',
      rationale:
        'The "open focus" state from CO2 tolerance enables creative connections. Less mental chatter = more creative insight.',
      duration: '10 minutes',
      instructions: [
        'Breathe slightly less than comfortable',
        'Let thoughts come and go',
        'Maintain gentle air hunger',
        'Creative insights often emerge after practice',
      ],
    },
    tension: {
      technique: 'Breath Awareness + Coherence',
      rationale:
        'The relaxation response releases physical tension. Slow, conscious breathing signals safety to your body.',
      duration: '15 minutes',
      instructions: [
        '5 minutes breath awareness (just notice)',
        '10 minutes coherence breathing',
        'Scan body for tension and breathe into it',
        'Use before bed for sleep improvement',
      ],
    },
  };

  return matches[obstacle];
}

export function calculateDaysUntil(eventDate: string): number {
  const event = new Date(eventDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  event.setHours(0, 0, 0, 0);
  const diffTime = event.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

export function getPlanType(daysUntil: number): 'full' | 'compressed' | 'emergency' {
  if (daysUntil >= 7) return 'full';
  if (daysUntil >= 3) return 'compressed';
  return 'emergency';
}
