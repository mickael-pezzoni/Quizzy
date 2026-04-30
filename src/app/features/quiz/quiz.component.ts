import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  linkedSignal,
  signal,
  untracked,
  viewChild,
} from "@angular/core";
import { ResponsesComponent } from "./responses/responses.component";
import { RouterModule } from "@angular/router";
import { Question, Quiz, QuizResult } from "./quiz.model";
import { SlidesComponent } from "../../shared/components/slides.component";
import { ResultComponent } from "./result/result.component";
import { QuizService, QuizStorage } from "./quiz.service";

@Component({
  selector: "app-quiz",
  template: `
    <div class="flex items-center justify-center min-h-screen relative p-4">
      <a
        routerLink="/home"
        class="fixed cursor-pointer top-5 left-5 bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm transition z-50"
      >
        ← Accueil
      </a>

      <a
        href="#"
        class="fixed top-5 right-5 bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm transition z-50"
        download
      >
        ⬇️ Télécharger
      </a>

      <div class="w-full max-w-xl min-h-[600px] flex justify-center items-center flex-col bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8">
        @if (!isFinish()) {

        <app-slides
          #slides
          [shouldChangeAuto]="false"
          [mustEnableSlideChange]="false"
          class="w-full"
          [(currentSlideIndex)]="questionIndex"
          [slides]="questions()"
        >
          <ng-template
            #slide
            let-currentSlide
            let-index="index"
            let-isLastSlide="isLastSlide"
          >
            <div class="flex justify-between items-center mb-5 w-full">
              <h2 class="text-xl font-bold text-white">Question {{ index + 1 }}</h2>
              <span class="text-indigo-300 text-sm bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-400/20">
                {{ index + 1 }} / {{ questions().length }}
              </span>
            </div>

            <div class="mb-6 w-full">
              <img
                [src]="currentSlide?.image"
                class="w-full h-56 object-cover rounded-xl shadow-lg border border-white/10"
              />
            </div>

            <p class="text-gray-200 text-lg mb-6 leading-relaxed">{{ currentSlide.question }}</p>

            <app-responses
              #responses
              [answers]="currentSlide.answers"
              [selectedAnswer]="userAnswers()[currentSlide.id]"
              (selectedAnswerChange)="onSelect(currentSlide, $event)"
            />

            <div class="mt-6 flex justify-between w-full">
              @let isDisabled = !responses.selectedAnswer() || isLastSlide;

              <button
                [disabled]="index === 0"
                (click)="slides.moveLeft()"
                class="bg-white/10 text-gray-300 px-6 py-2 rounded-lg border border-white/10 hover:bg-white/20 transition disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ← Précédent
              </button>
              <button
                (click)="slides.moveRight()"
                [disabled]="isDisabled"
                [class.disabled]="isDisabled"
                class="bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-2 rounded-lg hover:from-indigo-500 hover:to-violet-500 transition shadow-lg shadow-indigo-500/25 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Suivant →
              </button>
            </div>
          </ng-template>
        </app-slides>
        } @else {
        <app-result (restart)="onRestart()" [quizResult]="quizResult()" />
        }
      </div>
    </div>
  `,
  imports: [ResponsesComponent, RouterModule, SlidesComponent, ResultComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [``],
})
export class QuizComponent {
  readonly responsesComponent = viewChild(ResponsesComponent);
  readonly quizService = inject(QuizService);
  readonly questionIndex = linkedSignal(
    () => this.quiz().currentQuestionIndex || 0
  );
  readonly isFinish = computed(
    () =>
      Object.keys(this.userAnswers()).length === this.quiz().questions.length
  );
  readonly userAnswers = linkedSignal<Record<string, string>>(
    () => this.quiz()?.userAnswers || {},
  );
  readonly quizResult = computed<QuizResult>(() => {
    const quiz = this.quiz();
    const answers = this.userAnswers();
    const totalQuestions = quiz.questions.length;
    const correctAnswers = quiz.questions.filter((question) => {
      const goodAnswer = question.answers.find((answer) => answer.isCorrect);
      return answers?.[question.id] === goodAnswer?.id;
    }).length;
    const incorrectAnswers = totalQuestions - correctAnswers;

    return {
      score: correctAnswers,
      quizId: quiz.id,
      incorrectAnswers,
      totalQuestions,
    };
  });

  constructor() {
    effect(() => {
      const userAnswers = this.userAnswers();
      untracked(() => {
        this.quizService.setQuiz({
          ...this.quiz(),
          currentQuestionIndex: Object.keys(userAnswers).length,
          userAnswers,
        });
      });
    });
  }

  readonly quiz = signal<QuizStorage>(this.quizService.quiz as Quiz);

  readonly questions = linkedSignal(() => this.quiz().questions);

  onSelect(question: Question, answerId: string | undefined): void {
    if (!answerId) return;
    this.userAnswers.update((answers) => ({
      ...answers,
      [question.id]: answerId,
    }));
  }

  onRestart(): void {
    this.questionIndex.set(0);
    this.userAnswers.set({});
  }
}
