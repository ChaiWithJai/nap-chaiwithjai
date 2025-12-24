'use client';

import { useState } from 'react';
import { ChevronRight, ChevronLeft, Check, Calendar, Clock, Zap } from 'lucide-react';
import {
  IntakeData,
  GoalType,
  ObstacleType,
  TimeCommitment,
  ExperienceLevel,
  goalOptions,
  obstacleOptions,
  timeOptions,
  experienceOptions,
  matchTechnique,
  calculateDaysUntil,
  getPlanType,
} from '@/data/techniques';
import { downloadPDF } from './ActionPlanPDF';

const TOTAL_STEPS = 6;

interface StepProps {
  onNext: () => void;
  onBack?: () => void;
  currentStep: number;
}

export default function IntakeForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<IntakeData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const progress = (step / TOTAL_STEPS) * 100;

  const handleNext = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const updateData = <K extends keyof IntakeData>(key: K, value: IntakeData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Generate and download the PDF
      await downloadPDF(data as IntakeData);
      setStep(TOTAL_STEPS + 1); // Show confirmation
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('There was an error generating your plan. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      {/* Progress bar */}
      {step <= TOTAL_STEPS && (
        <div className="mb-8">
          <div className="mb-2 flex justify-between text-sm text-slate-500">
            <span>Step {step} of {TOTAL_STEPS}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {/* Step 1: Goal */}
      {step === 1 && (
        <StepGoal
          value={data.goalType}
          onChange={(v) => updateData('goalType', v)}
          onNext={handleNext}
        />
      )}

      {/* Step 2: Date */}
      {step === 2 && (
        <StepDate
          value={data.eventDate}
          onChange={(v) => updateData('eventDate', v)}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {/* Step 3: Obstacle */}
      {step === 3 && (
        <StepObstacle
          value={data.obstacle}
          onChange={(v) => updateData('obstacle', v)}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {/* Step 4: Time Commitment */}
      {step === 4 && (
        <StepTime
          value={data.timeCommitment}
          onChange={(v) => updateData('timeCommitment', v)}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {/* Step 5: Experience */}
      {step === 5 && (
        <StepExperience
          value={data.experience}
          onChange={(v) => updateData('experience', v)}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {/* Step 6: Contact + Confirmation */}
      {step === 6 && (
        <StepContact
          name={data.name}
          email={data.email}
          onChangeName={(v) => updateData('name', v)}
          onChangeEmail={(v) => updateData('email', v)}
          onSubmit={handleSubmit}
          onBack={handleBack}
          isSubmitting={isSubmitting}
          data={data}
        />
      )}

      {/* Confirmation */}
      {step === TOTAL_STEPS + 1 && <StepConfirmation data={data as IntakeData} />}
    </div>
  );
}

// Step 1: Goal Selection
function StepGoal({
  value,
  onChange,
  onNext,
}: {
  value?: GoalType;
  onChange: (v: GoalType) => void;
  onNext: () => void;
}) {
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-slate-800">What are you preparing for?</h2>
      <p className="mb-6 text-slate-600">Select the closest match</p>

      <div className="space-y-3">
        {goalOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`option-card w-full text-left ${value === option.value ? 'selected' : ''}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  value === option.value
                    ? 'border-teal-500 bg-teal-500'
                    : 'border-slate-300'
                }`}
              >
                {value === option.value && <Check className="h-3 w-3 text-white" />}
              </div>
              <div>
                <div className="font-medium text-slate-800">{option.label}</div>
                <div className="text-sm text-slate-500">{option.description}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={!value}
          className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continue
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Step 2: Date Selection
function StepDate({
  value,
  onChange,
  onNext,
  onBack,
}: {
  value?: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const daysUntil = value ? calculateDaysUntil(value) : null;
  const planType = daysUntil !== null ? getPlanType(daysUntil) : null;

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-slate-800">When is it?</h2>
      <p className="mb-6 text-slate-600">This helps me build your timeline</p>

      <div className="mb-6">
        <div className="relative">
          <Calendar className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="date"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full rounded-xl border-2 border-slate-200 py-4 pl-12 pr-4 text-lg transition-colors focus:border-teal-500 focus:outline-none"
          />
        </div>

        {daysUntil !== null && (
          <div className="mt-4 rounded-lg bg-teal-50 p-4">
            <div className="flex items-center gap-2 text-teal-700">
              <Clock className="h-5 w-5" />
              <span className="font-medium">
                {daysUntil === 0
                  ? "That's today!"
                  : daysUntil === 1
                    ? "That's tomorrow!"
                    : `${daysUntil} days from now.`}
              </span>
            </div>
            <p className="mt-1 text-sm text-teal-600">
              {planType === 'full' && "Plenty of time to prepare. You'll get the full 7-day protocol."}
              {planType === 'compressed' && "I'll give you the compressed protocol."}
              {planType === 'emergency' && "Emergency protocol - we'll focus on what matters most."}
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-full px-6 py-3 font-medium text-slate-600 transition-colors hover:bg-slate-100"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!value}
          className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continue
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Step 3: Obstacle Selection
function StepObstacle({
  value,
  onChange,
  onNext,
  onBack,
}: {
  value?: ObstacleType;
  onChange: (v: ObstacleType) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-slate-800">
        What's your biggest challenge right now?
      </h2>
      <p className="mb-6 text-slate-600">This helps me match you with the right technique</p>

      <div className="space-y-3">
        {obstacleOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`option-card w-full text-left ${value === option.value ? 'selected' : ''}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  value === option.value
                    ? 'border-teal-500 bg-teal-500'
                    : 'border-slate-300'
                }`}
              >
                {value === option.value && <Check className="h-3 w-3 text-white" />}
              </div>
              <div>
                <div className="font-medium text-slate-800">{option.label}</div>
                <div className="text-sm text-slate-500">{option.description}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-full px-6 py-3 font-medium text-slate-600 transition-colors hover:bg-slate-100"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!value}
          className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continue
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Step 4: Time Commitment
function StepTime({
  value,
  onChange,
  onNext,
  onBack,
}: {
  value?: TimeCommitment;
  onChange: (v: TimeCommitment) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-slate-800">How much time can you commit daily?</h2>
      <p className="mb-6 text-slate-600">Be honest - consistency beats intensity</p>

      <div className="space-y-3">
        {timeOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`option-card w-full text-left ${value === option.value ? 'selected' : ''}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  value === option.value
                    ? 'border-teal-500 bg-teal-500'
                    : 'border-slate-300'
                }`}
              >
                {value === option.value && <Check className="h-3 w-3 text-white" />}
              </div>
              <div>
                <div className="font-medium text-slate-800">{option.label}</div>
                <div className="text-sm text-slate-500">{option.description}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-full px-6 py-3 font-medium text-slate-600 transition-colors hover:bg-slate-100"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!value}
          className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continue
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Step 5: Experience
function StepExperience({
  value,
  onChange,
  onNext,
  onBack,
}: {
  value?: ExperienceLevel;
  onChange: (v: ExperienceLevel) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-slate-800">What's your breathwork experience?</h2>
      <p className="mb-6 text-slate-600">This helps me calibrate the instructions</p>

      <div className="space-y-3">
        {experienceOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`option-card w-full text-left ${value === option.value ? 'selected' : ''}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  value === option.value
                    ? 'border-teal-500 bg-teal-500'
                    : 'border-slate-300'
                }`}
              >
                {value === option.value && <Check className="h-3 w-3 text-white" />}
              </div>
              <div>
                <div className="font-medium text-slate-800">{option.label}</div>
                <div className="text-sm text-slate-500">{option.description}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-full px-6 py-3 font-medium text-slate-600 transition-colors hover:bg-slate-100"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!value}
          className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continue
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Step 6: Contact + Plan Preview
function StepContact({
  name,
  email,
  onChangeName,
  onChangeEmail,
  onSubmit,
  onBack,
  isSubmitting,
  data,
}: {
  name?: string;
  email?: string;
  onChangeName: (v: string) => void;
  onChangeEmail: (v: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
  data: Partial<IntakeData>;
}) {
  const techniqueMatch = data.obstacle ? matchTechnique(data.obstacle) : null;
  const daysUntil = data.eventDate ? calculateDaysUntil(data.eventDate) : null;
  const planType = daysUntil !== null ? getPlanType(daysUntil) : null;
  const goalLabel = goalOptions.find((g) => g.value === data.goalType)?.label;
  const obstacleLabel = obstacleOptions.find((o) => o.value === data.obstacle)?.label;

  const isValid = name && name.length > 0 && email && email.includes('@');

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-slate-800">Here's your plan</h2>
      <p className="mb-6 text-slate-600">Review your personalized protocol</p>

      {/* Plan Summary */}
      <div className="mb-6 rounded-xl border-2 border-teal-200 bg-teal-50 p-6">
        <div className="mb-4 flex items-center gap-2 text-teal-700">
          <Zap className="h-5 w-5" />
          <span className="font-bold">Your Neurosomatics Action Plan</span>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">Goal:</span>
            <span className="font-medium text-slate-800">{goalLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Event:</span>
            <span className="font-medium text-slate-800">
              {data.eventDate} ({daysUntil} days away)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Obstacle:</span>
            <span className="font-medium text-slate-800">{obstacleLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Matched Technique:</span>
            <span className="font-bold text-teal-700">{techniqueMatch?.technique}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Plan Type:</span>
            <span className="font-medium text-slate-800">
              {planType === 'full' && '7-Day Full Protocol'}
              {planType === 'compressed' && '3-Day Compressed Protocol'}
              {planType === 'emergency' && 'Emergency Protocol'}
            </span>
          </div>
        </div>

        {techniqueMatch && (
          <div className="mt-4 border-t border-teal-200 pt-4">
            <p className="text-sm text-teal-700">{techniqueMatch.rationale}</p>
          </div>
        )}
      </div>

      {/* Contact Form */}
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
            Your name
          </label>
          <input
            id="name"
            type="text"
            value={name || ''}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder="First name"
            className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 transition-colors focus:border-teal-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email (to send your PDF plan)
          </label>
          <input
            id="email"
            type="email"
            value={email || ''}
            onChange={(e) => onChangeEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 transition-colors focus:border-teal-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-full px-6 py-3 font-medium text-slate-600 transition-colors hover:bg-slate-100"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={!isValid || isSubmitting}
          className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Generating...
            </>
          ) : (
            <>
              Get My Plan
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// Confirmation Step
function StepConfirmation({ data }: { data: IntakeData }) {
  const techniqueMatch = matchTechnique(data.obstacle);

  return (
    <div className="text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100">
        <Check className="h-8 w-8 text-teal-600" />
      </div>

      <h2 className="mb-2 text-2xl font-bold text-slate-800">You're all set, {data.name}!</h2>
      <p className="mb-8 text-slate-600">
        Your personalized action plan PDF has been downloaded.
      </p>

      <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 text-left">
        <h3 className="mb-4 font-bold text-slate-800">What's next:</h3>
        <ol className="space-y-3 text-sm text-slate-600">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
              1
            </span>
            <span>Open the downloaded PDF and review Day 1</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
              2
            </span>
            <span>Measure your baseline MBHT (instructions included)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
              3
            </span>
            <span>
              Start practicing <strong>{techniqueMatch.technique}</strong> for{' '}
              {techniqueMatch.duration}
            </span>
          </li>
        </ol>
      </div>

      <p className="text-sm text-slate-500">
        Questions? Reply to the email or reach out at{' '}
        <a href="mailto:jai@chaiwithjai.com" className="text-teal-600 hover:underline">
          jai@chaiwithjai.com
        </a>
      </p>
    </div>
  );
}
