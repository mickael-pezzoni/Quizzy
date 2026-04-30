import { ChangeDetectionStrategy, Component, input, output } from '@angular/core'
import { QuizResult } from '../quiz.model'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-result',
  template: `
  <div class="p-8 text-center space-y-8 w-full">

    <div>
      <div class="text-5xl mb-4">🎉</div>
      <h2 class="text-3xl font-bold text-white">Résultat du Quiz</h2>
      <p class="text-indigo-300 mt-1 text-sm tracking-widest uppercase font-medium">Quiz terminé !</p>
    </div>

    <div class="flex justify-center gap-6">
      <div class="bg-emerald-500/15 border border-emerald-400/30 rounded-2xl px-8 py-5">
        <p class="text-3xl font-bold text-emerald-400">{{ quizResult().score }}</p>
        <p class="text-emerald-300/70 text-sm mt-1">Bonnes réponses</p>
      </div>
      <div class="bg-red-500/15 border border-red-400/30 rounded-2xl px-8 py-5">
        <p class="text-3xl font-bold text-red-400">{{ quizResult().incorrectAnswers }}</p>
        <p class="text-red-300/70 text-sm mt-1">Mauvaises réponses</p>
      </div>
    </div>

    <div class="w-full space-y-2">
      <div class="flex justify-between text-sm text-gray-400 mb-1">
        <span>Score</span>
        <span class="text-white font-semibold">{{ (quizResult().score / quizResult().totalQuestions * 100) | number:'1.0-0' }}%</span>
      </div>
      <div class="h-3 w-full bg-white/10 rounded-full overflow-hidden">
        <div
          class="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-700 rounded-full"
          [style.width.%]="(quizResult().score / quizResult().totalQuestions) * 100">
        </div>
      </div>
      <p class="text-xs text-gray-500">{{ quizResult().score }} / {{ quizResult().totalQuestions }} questions</p>
    </div>

    <button
      class="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-base font-semibold px-8 py-4 rounded-xl hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/25"
      (click)="onRestart()">
      🔁 Recommencer le Quiz
    </button>

  </div>
  `,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [``]
})
export class ResultComponent {
    readonly quizResult = input.required<QuizResult>()
    readonly restart = output<void>()
    
    onRestart(): void {
        this.restart.emit()
    }
}