import { Component, inject } from '@angular/core';
import { QuizService } from './quiz.service';

@Component({
  selector: 'app-quiz',
  standalone: true,
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css',
})
export class QuizComponent {
  readonly quiz = inject(QuizService);

  optionState(index: number): 'correct' | 'wrong' | 'idle' {
    if (!this.quiz.answered()) return 'idle';
    if (index === this.quiz.current().correctIndex) return 'correct';
    if (index === this.quiz.selected()) return 'wrong';
    return 'idle';
  }

  get verdict(): string {
    const pct = this.quiz.score() / this.quiz.total();
    if (pct === 1) return 'Perfect score.';
    if (pct >= 0.7) return 'Solid result.';
    return 'Worth another pass.';
  }
}
