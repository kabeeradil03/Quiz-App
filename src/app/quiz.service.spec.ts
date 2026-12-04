import { TestBed } from '@angular/core/testing';
import { Question } from './question.model';
import { QuizService, shuffle } from './quiz.service';

const SAMPLE: Question[] = [
  { id: 1, text: 'Q1', options: ['a', 'b', 'c'], correctIndex: 1, explanation: '' },
  { id: 2, text: 'Q2', options: ['a', 'b', 'c'], correctIndex: 0, explanation: '' },
];

describe('QuizService', () => {
  let service: QuizService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuizService);
    service.begin(SAMPLE); // fixed order, no shuffle
  });

  afterEach(() => service.stopTimer());

  it('starts on the first question with nothing answered', () => {
    expect(service.currentIndex()).toBe(0);
    expect(service.answered()).toBe(false);
    expect(service.score()).toBe(0);
  });

  it('counts a correct answer', () => {
    service.select(1);
    expect(service.answered()).toBe(true);
    expect(service.score()).toBe(1);
  });

  it('does not count a wrong answer', () => {
    service.select(2);
    expect(service.score()).toBe(0);
  });

  it('locks the answer after the first choice', () => {
    service.select(2);
    service.select(1);
    expect(service.selected()).toBe(2);
    expect(service.score()).toBe(0);
  });

  it('moves on, then finishes after the last question', () => {
    service.select(1);
    service.next();
    expect(service.currentIndex()).toBe(1);
    expect(service.finished()).toBe(false);

    service.select(0);
    service.next();
    expect(service.finished()).toBe(true);
    expect(service.score()).toBe(2);
  });

  it('resets state on restart', () => {
    service.select(1);
    service.restart();
    expect(service.score()).toBe(0);
    expect(service.currentIndex()).toBe(0);
    expect(service.finished()).toBe(false);
  });
});

describe('shuffle', () => {
  it('keeps every item and does not mutate the input', () => {
    const input = [1, 2, 3, 4, 5];
    const output = shuffle(input);
    expect(input).toEqual([1, 2, 3, 4, 5]);
    expect([...output].sort()).toEqual([1, 2, 3, 4, 5]);
  });
});
