import { Question } from './question.model';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Which TypeScript feature lets you describe the shape of an object without creating a class?',
    options: ['Decorator', 'Interface', 'Namespace', 'Enum'],
    correctIndex: 1,
    explanation: 'Interfaces describe object shapes at compile time and produce no JavaScript output.',
  },
  {
    id: 2,
    text: 'In Angular, what does a signal() give you?',
    options: [
      'A reactive value that notifies readers when it changes',
      'A global event bus',
      'A replacement for HTTP requests',
      'A template reference variable',
    ],
    correctIndex: 0,
    explanation: 'Signals are reactive primitives: read them by calling them, update them with set() or update().',
  },
  {
    id: 3,
    text: 'Which block syntax renders a list in a modern Angular template?',
    options: ['@for', '@loop', '@each', '@repeat'],
    correctIndex: 0,
    explanation: '@for (item of items; track item.id) replaced *ngFor in the built-in control flow.',
  },
  {
    id: 4,
    text: 'What does the `readonly` modifier do in TypeScript?',
    options: [
      'Makes a property private',
      'Prevents reassignment after initialisation',
      'Freezes the object at runtime',
      'Hides a property from templates',
    ],
    correctIndex: 1,
    explanation: 'readonly is a compile-time check only. It does not freeze the object at runtime.',
  },
  {
    id: 5,
    text: 'Which function creates a value derived from other signals that recalculates automatically?',
    options: ['effect()', 'computed()', 'derive()', 'watch()'],
    correctIndex: 1,
    explanation: 'computed() is lazy and memoised, so it only recalculates when a dependency changes.',
  },
  {
    id: 6,
    text: 'What is the purpose of `providedIn: "root"` on an @Injectable service?',
    options: [
      'It makes the service a singleton available app-wide',
      'It limits the service to the root component',
      'It auto-imports the service in every file',
      'It marks the service as deprecated',
    ],
    correctIndex: 0,
    explanation: 'The service is registered with the root injector, so one shared instance is used and it can be tree-shaken if unused.',
  },
];
