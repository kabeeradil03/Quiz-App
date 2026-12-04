import { Injectable, computed, signal } from '@angular/core';
import { Question } from './question.model';
import { QUESTIONS } from './questions.data';

export const SECONDS_PER_QUESTION = 15;
export const TIMED_OUT = -1; // stored as the "answer" when the clock runs out

/** Fisher-Yates shuffle. Returns a new array and leaves the input untouched. */
export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

@Injectable({ providedIn: 'root' })
export class QuizService {
  readonly questions = signal<Question[]>([]);
  readonly currentIndex = signal(0);
  readonly answers = signal<(number | null)[]>([]);
  readonly finished = signal(false);
  readonly started = signal(false);
  readonly timeLeft = signal(SECONDS_PER_QUESTION);

  readonly total = computed(() => this.questions().length);
  readonly current = computed(() => this.questions()[this.currentIndex()]);
  readonly selected = computed(() => this.answers()[this.currentIndex()]);
  readonly answered = computed(() => this.selected() !== null);
  readonly timedOut = computed(() => this.selected() === TIMED_OUT);
  readonly isLast = computed(() => this.currentIndex() === this.total() - 1);

  readonly score = computed(
    () => this.answers().filter((a, i) => a === this.questions()[i].correctIndex).length
  );
  readonly progress = computed(
    () => ((this.currentIndex() + (this.answered() ? 1 : 0)) / this.total()) * 100
  );

  readonly bankSize = QUESTIONS.length;
  readonly secondsPerQuestion = SECONDS_PER_QUESTION;

  private timerId: ReturnType<typeof setInterval> | null = null;

  /** Start a fresh run. Pass questions to skip shuffling (used by tests). */
  begin(questions: Question[] = shuffle(QUESTIONS)): void {
    this.questions.set(questions);
    this.answers.set(questions.map(() => null));
    this.currentIndex.set(0);
    this.finished.set(false);
    this.started.set(true);
    this.startTimer();
  }

  select(optionIndex: number): void {
    if (this.answered()) return; // lock the answer once chosen
    this.stopTimer();
    this.record(optionIndex);
  }

  next(): void {
    if (this.isLast()) {
      this.finished.set(true);
      this.stopTimer();
    } else {
      this.currentIndex.update(i => i + 1);
      this.startTimer();
    }
  }

  restart(): void {
    this.begin();
  }

  stopTimer(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private startTimer(): void {
    this.stopTimer();
    this.timeLeft.set(SECONDS_PER_QUESTION);
    this.timerId = setInterval(() => {
      this.timeLeft.update(t => t - 1);
      if (this.timeLeft() <= 0) {
        this.stopTimer();
        this.record(TIMED_OUT);
      }
    }, 1000);
  }

  private record(value: number): void {
    this.answers.update(list =>
      list.map((existing, i) => (i === this.currentIndex() ? value : existing))
    );
  }
}
