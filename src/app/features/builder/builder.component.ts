import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: "app-builder",
  template: `
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="w-full max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-10">

        <div class="text-center mb-8">
          <div class="text-5xl mb-4">✨</div>
          <h1 class="text-3xl font-bold text-white tracking-tight">Générateur de Quiz</h1>
          <p class="text-indigo-300 text-sm tracking-widest uppercase font-medium mt-1">Propulsé par l’IA</p>
        </div>

        <p class="text-gray-400 mb-6 text-center text-sm leading-relaxed">
          Décris ton quiz ci-dessous. Par exemple :<br />
          <em class="text-indigo-300">"Génère un quiz de 5 questions sur l’espace pour des enfants."</em>
        </p>

        <form>
          <textarea
            name="quiz-prompt"
            rows="5"
            placeholder="Tape ici ton idée de quiz..."
            class="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-gray-200 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-400/40 resize-none transition"
          ></textarea>

          <div class="mt-6">
            <button
              type="submit"
              class="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold px-6 py-4 rounded-xl hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/25"
            >
              ✨ Générer le quiz
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [``],
})
export class BuilderCmponent {}
