import {
  ChangeDetectionStrategy,
  Component,
  model,
  output,
  signal,
  ViewEncapsulation,
} from "@angular/core";
import { Answer } from "../quiz.model";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-responses",
  template: `
    @for(answer of answers(); track answer.id) {
    <button
      [disabled]="selectedAnswer() !== undefined"
      (click)="onSelect(answer)"
      class="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-left text-gray-200 transition
    {{
        selectedAnswer() && answer.isCorrect
          ? '!bg-emerald-500/20 !border-emerald-400/60 !text-emerald-300'
          : ''
      }}
      {{
        answer.id === selectedAnswer() && !answer.isCorrect
          ? '!bg-red-500/20 !border-red-400/60 !text-red-300'
          : ''
      }}
      {{ selectedAnswer() === undefined ? 'hover:bg-indigo-500/15 hover:border-indigo-400/40 cursor-pointer' : 'cursor-default' }}
      "
    >
      <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold mr-3 shrink-0">{{ $index + 1 }}</span>{{ answer.answer }}
    </button>

    }
  `,
  imports: [CommonModule],
  host: {
    class: "space-y-4",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: "./responses.component.css",
})
export class ResponsesComponent {
  readonly answers = model.required<Answer[]>();
  readonly selectedAnswer = model<string | undefined>();
  // readonly currentAnswer = linkedSignal(() => this.selectedAnswer())
  readonly selectAnswer = output<string>();
  onSelect(answer: Answer) {
    this.selectedAnswer.set(answer.id);
    // this.selectAnswer.emit(answer.id)
  }
}
