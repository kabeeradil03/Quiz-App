# QuizApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

Welcome! This is an application I built using AI agents and my understanding of Angular and Typescript processes. I built it to showcase my love for trivia and help myself understand Angular as I continue to learn more about it. I plan to adjust it to have multiple trivia presets with generated questions.

Listed below is an HTML site that further discusses how the application works, cheers!

[Angular Quiz App_ Project Breakdown.html](https://github.com/user-attachments/files/35882451/Angular.Quiz.App_.Project.Breakdown.html)

<header>
  <h1>Angular Quiz App</h1>
  <p class="lede">A timed, shuffled multiple-choice quiz built with standalone Angular components, signals, and strict TypeScript. This page walks through how it’s put together and why.</p>
  <ul class="facts">
    <li>Angular (standalone)</li>
    <li>TypeScript, strict mode</li>
    <li>Signals and <code>computed()</code></li>
    <li>Unit tested</li>
  </ul>
  <ul class="toc">
    <li><a href="#structure">Structure</a></li>
    <li><a href="#flow">Data flow</a></li>
    <li><a href="#concepts">Key concepts</a></li>
    <li><a href="#lifecycle">One question, start to finish</a></li>
    <li><a href="#testing">Testing</a></li>
    <li><a href="#decisions">Design decisions</a></li>
    <li><a href="#next">Next steps</a></li>
  </ul>
</header>

<h2 id="structure">Project structure</h2>
<p>The app is small on purpose. Each file has one job, and all state lives in one service.</p>
<table>
  <thead><tr><th>File</th><th>Responsibility</th></tr></thead>
  <tbody>
    <tr><td><code>question.model.ts</code></td><td>The <code>Question</code> interface: text, options, correct index, explanation.</td></tr>
    <tr><td><code>questions.data.ts</code></td><td>The question bank, typed as <code>Question[]</code>.</td></tr>
    <tr><td><code>quiz.service.ts</code></td><td>All quiz state and logic: signals, derived values, timer, shuffle.</td></tr>
    <tr><td><code>quiz.component.*</code></td><td>The UI. Reads signals from the service and calls its methods on click.</td></tr>
    <tr><td><code>quiz.service.spec.ts</code></td><td>Unit tests for scoring, locking, navigation, restart, and shuffle.</td></tr>
    <tr><td><code>app.ts</code></td><td>Root component that renders <code>&lt;app-quiz /&gt;</code>.</td></tr>
  </tbody>
</table>

<h2 id="flow">Data flow</h2>
<p>State flows in one direction. The service owns it, the component displays it, and user actions go back to the service as method calls.</p>
<div class="diagram">
<pre class="mermaid">
flowchart LR
  D["questions.data.ts"] --> S["QuizService<br/>signals + computed"]
  S -->|"read signals"| C["QuizComponent<br/>template"]
  C -->|"select(i), next(), restart()"| S
</pre>
</div>
<p>Because the component holds no state of its own, it stays thin and the logic can be tested without rendering anything.</p>

<h2 id="concepts">Key concepts</h2>

<h3>Signals for state</h3>
<p>Mutable state lives in <code>signal()</code> values. Values that depend on that state are <code>computed()</code>, so they’re cached and only recalculate when a dependency changes. There are no subscriptions to manage and no manual change detection.</p>
<p class="file">quiz.service.ts</p>
<pre><code>readonly answers = signal&lt;(number | null)[]&gt;([]);
readonly currentIndex = signal(0);

readonly score = computed(
  () =&gt; this.answers().filter((a, i) =&gt; a === this.questions()[i].correctIndex).length
);
readonly answered = computed(() =&gt; this.selected() !== null);</code></pre>

<h3>Built-in control flow in the template</h3>
<p><code>@if</code> switches between the quiz and the results screen. <code>@for</code> renders the options with a <code>track</code> expression. Class bindings colour each option once the question is answered.</p>
<p class="file">quiz.component.html</p>
<pre><code>@for (option of quiz.current().options; track $index) {
  &lt;button
    [class.correct]="optionState($index) === 'correct'"
    [disabled]="quiz.answered()"
    (click)="quiz.select($index)"&gt;
    {{ option }}
  &lt;/button&gt;
}</code></pre>

<h3>Dependency injection</h3>
<p>The service is registered with <code>providedIn: 'root'</code>, so there is one shared instance. The component gets it with <code>inject()</code>, which avoids constructor boilerplate.</p>
<pre><code>@Injectable({ providedIn: 'root' })
export class QuizService { /* ... */ }

readonly quiz = inject(QuizService);</code></pre>

<h3>The countdown timer</h3>
<p>Each question gets 15 seconds. A <code>setInterval</code> decrements a <code>timeLeft</code> signal. When it reaches zero, the question is recorded with a sentinel value (<code>TIMED_OUT = -1</code>), which counts as wrong and locks the question. The interval is cleared whenever the user answers or the quiz ends, so nothing keeps running in the background.</p>
<p class="file">quiz.service.ts</p>
<pre><code>this.timerId = setInterval(() =&gt; {
  this.timeLeft.update(t =&gt; t - 1);
  if (this.timeLeft() &lt;= 0) {
    this.stopTimer();
    this.record(TIMED_OUT);
  }
}, 1000);</code></pre>

<h3>Shuffling</h3>
<p>A Fisher-Yates shuffle runs each time a quiz starts. It works on a copy, so the original question bank is never changed, and <code>begin()</code> accepts an optional array so tests can pass a fixed order.</p>
<pre><code>export function shuffle&lt;T&gt;(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i &gt; 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}</code></pre>

<h3>Typed data</h3>
<p>Every question conforms to one interface, so a missing field or a wrong type is a compile error rather than a runtime bug.</p>
<pre><code>export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}</code></pre>

<h3>Accessibility</h3>
<p>Options are real <code>&lt;button&gt;</code> elements, so keyboard navigation works. Focus styles are visible, the progress bar uses <code>role="progressbar"</code> with ARIA values, and the card is an <code>aria-live</code> region so updates are announced.</p>

<h2 id="lifecycle">One question, start to finish</h2>
<ol class="steps">
  <li><code>begin()</code> shuffles the questions, resets the answers, and starts the timer.</li>
  <li>The template reads <code>current()</code> and <code>timeLeft()</code> and renders the question.</li>
  <li>The user clicks an option, which calls <code>select(i)</code>. The timer stops and the answer is recorded.</li>
  <li><code>answered()</code> becomes true, so the template colours the options, shows the explanation, and shows the Next button.</li>
  <li><code>next()</code> moves to the next question and restarts the timer. On the last question it sets <code>finished</code> instead.</li>
  <li>The results screen shows <code>score()</code> and reviews each question. <code>restart()</code> returns to step 1.</li>
</ol>

<h2 id="testing">Testing</h2>
<p><code>quiz.service.spec.ts</code> tests the service directly with <code>TestBed</code>. Each test starts from a fixed two-question set via <code>begin(SAMPLE)</code>, so shuffling doesn’t make the results unpredictable. <code>afterEach</code> stops the timer so tests don’t leak intervals.</p>
<ul>
  <li>Starts on the first question with nothing answered</li>
  <li>Counts a correct answer and ignores a wrong one</li>
  <li>Locks the answer after the first choice</li>
  <li>Advances through questions and finishes after the last</li>
  <li>Resets everything on restart</li>
  <li>Shuffle keeps every item and doesn’t mutate its input</li>
</ul>
<div class="note">The timer’s expiry path isn’t covered yet. Testing it needs fake timers, and the setup differs between Jasmine and Vitest.</div>

<h2 id="decisions">Design decisions</h2>
<dl>
  <dt>Why signals instead of RxJS?</dt>
  <dd>The state is local, synchronous, and simple. Signals give fine-grained updates with less code and no subscriptions to clean up. RxJS is the better fit once there are streams, such as HTTP calls or debounced input.</dd>
  <dt>Why keep state in a service?</dt>
  <dd>It keeps the component presentational and makes the logic easy to unit test. It would also let other components, such as a score header, share the same state.</dd>
  <dt>Why does the component derive option styling from a method?</dt>
  <dd><code>optionState()</code> computes “correct”, “wrong”, or “idle” from existing state, so there is no second copy of the truth to keep in sync.</dd>
  <dt>Why a <code>-1</code> sentinel for timeouts?</dt>
  <dd>It was the smallest change that fit the existing <code>number | null</code> answers array. A discriminated union such as <code>{ kind: 'timeout' }</code> would be more explicit, and is a reasonable refactor.</dd>
</dl>

<h2 id="next">Possible next steps</h2>
<div class="cols">
  <div><h3>Load questions over HTTP</h3><p>Move the question bank to a JSON file and fetch it with <code>HttpClient</code>, adding loading and error states.</p></div>
  <div><h3>Categories and difficulty</h3><p>Filter the bank by category before <code>begin()</code> and track scores per category.</p></div>
  <div><h3>Persist results</h3><p>Save best scores to <code>localStorage</code> and show a history view with the router.</p></div>
  <div><h3>Add more Trivia Presets</h3><p>Would like there to be multiple trivia categories (a la Jeopardy) that users can interact with and have questions generated for.</p></div>
  <div><h3>Cover the timer</h3><p>Add tests for timeout behaviour using fake timers.</p></div>
</div>

<footer>Built with Angular and TypeScript. Source files are in the <code>quiz-app</code> project folder.</footer>

</main>


<!--claude-mermaid-runtime-end-->
</body>
</html>

