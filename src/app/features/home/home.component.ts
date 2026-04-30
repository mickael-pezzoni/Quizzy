import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { QuizService } from "../quiz/quiz.service";
import { Router, RouterModule } from "@angular/router";
import { DropFileDirective } from "../../shared/directives/drop-file.directive";
import { Quiz } from "../quiz/quiz.model";

@Component({
  selector: "app-home",
  template: `
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="w-full max-w-lg bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-10 text-center">

        <div class="mb-8">
          <div class="text-6xl mb-4">🧠</div>
          <h1 class="text-4xl font-bold text-white mb-2 tracking-tight">Quizzy</h1>
          <p class="text-indigo-300 text-sm tracking-widest uppercase font-medium">Testez vos connaissances</p>
        </div>

        <p class="text-gray-400 mb-8">Choisissez une méthode pour démarrer :</p>

        <a
          routerLink="/builder"
          class="block w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold py-4 rounded-xl hover:from-indigo-500 hover:to-violet-500 transition-all mb-4 shadow-lg shadow-indigo-500/25"
        >
          ✨ Générer un quiz
        </a>

        <label
          for="file-input"
          dragOverClass="bg-indigo-500/10"
          (fileDroped)="onDropFile($event)"
          appDropFile
          class="block border-2 border-dashed border-indigo-500/30 rounded-xl p-10 hover:bg-white/5 hover:border-indigo-400/50 transition-all cursor-pointer group"
        >
          <p class="text-indigo-400 font-semibold group-hover:text-indigo-300 transition-colors">
            📂 Glissez-déposez un fichier ici
          </p>
          <p class="text-sm text-gray-500 mt-2 group-hover:text-gray-400 transition-colors">
            ou cliquez pour sélectionner un fichier
          </p>
        </label>
        <input
          type="file"
          id="file-input"
          (change)="onChange($event)"
          class="hidden"
          accept=".json"
        />
      </div>
    </div>
  `,
  imports: [RouterModule, DropFileDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [``],
})
export class HomeComponent {
  readonly quizService = inject(QuizService);
  readonly router = inject(Router);
  async onChange(event: Event): Promise<void> {
    const files = (event.target as HTMLInputElement).files;
    const file = files?.[0];
    if (!file) {
      return;
    }
    const quiz = await this.readFile(file);
    this.quizService.setQuiz(quiz);
    this.router.navigateByUrl("quiz");
  }

  async onDropFile(file: File): Promise<void> {
    const quiz = await this.readFile(file);
    this.quizService.setQuiz(quiz);
    this.router.navigateByUrl("quiz");
  }

  readFile(file: File): Promise<Quiz> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = (e.target as FileReader).result;
        if (typeof content === "string") {
          const jsonContent = JSON.parse(content);
          resolve(jsonContent);
        }
      };
      reader.onerror = () => {
        reject()
      }
      reader.readAsText(file);
    });
  }
}
