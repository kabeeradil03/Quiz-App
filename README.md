# QuizApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

Welcome! This is an application I built using AI agents and my understanding of Angular and Typescript processes. I built it to showcase my love for trivia and help myself understand Angular as I continue to learn more about it. I plan to adjust it to have multiple trivia presets with generated questions.

[Angular Quiz App_ Project Breakdown.html](https://github.com/user-attachments/files/35882451/Angular.Quiz.App_.Project.Breakdown.html)
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Angular Quiz App: Project Breakdown</title>
<style>
:root{
  --bg:#f4f6fa; --surface:#ffffff; --ink:#0f1b2d; --muted:#4f5b6e; --line:#d5dce6;
  --accent:#2f5bff; --accent-ink:#ffffff; --code-bg:#0f1b2d; --code-ink:#e6ecf7; --good:#1f8a5b; --bad:#c8423a;
  box-sizing:border-box; padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){
    --bg:#0b1220; --surface:#121b2e; --ink:#e8eef9; --muted:#9aa8bf; --line:#26334d;
    --accent:#7d9bff; --accent-ink:#0b1220; --code-bg:#060b16; --code-ink:#dce6f8; --good:#4fc08d; --bad:#f07a72;
  }
}
:root[data-theme="dark"]{
  --bg:#0b1220; --surface:#121b2e; --ink:#e8eef9; --muted:#9aa8bf; --line:#26334d;
  --accent:#7d9bff; --accent-ink:#0b1220; --code-bg:#060b16; --code-ink:#dce6f8; --good:#4fc08d; --bad:#f07a72;
}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*,*::before,*::after{box-sizing:inherit}
body{margin:0;background:var(--bg);color:var(--ink);font:1rem/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:46rem;margin:0 auto;padding:2.5rem 1.25rem 4rem}
h1,h2,h3{font-family:Georgia,"Times New Roman",serif;line-height:1.2;margin:0}
h1{font-size:clamp(2rem,6vw,2.9rem);letter-spacing:-.01em}
h2{font-size:1.65rem;margin:3.2rem 0 .8rem;padding-top:1.6rem;border-top:1px solid var(--line)}
h3{font-size:1.2rem;margin:2rem 0 .5rem}
p{margin:.6rem 0}
a{color:var(--accent)}
.lede{font-size:1.15rem;color:var(--muted);max-width:38rem;margin-top:1rem}
.facts{display:flex;flex-wrap:wrap;gap:.5rem;margin:1.5rem 0 0;padding:0;list-style:none}
.facts li{background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:.25rem .85rem;font-size:.9rem}
.toc{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;margin:2rem 0 0;padding:0;list-style:none;font-size:.95rem}
code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.88em;background:var(--surface);border:1px solid var(--line);border-radius:4px;padding:.05em .35em}
.scroll{overflow-x:auto;max-width:100%}
pre{margin:1rem 0;background:var(--code-bg);color:var(--code-ink);border-radius:10px;padding:1rem 1.1rem;font:.85rem/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;overflow-x:auto}
pre code{background:none;border:0;padding:0;font-size:inherit;color:inherit}
.file{font:.85rem ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--muted);margin:1.2rem 0 -.6rem}
table{width:100%;border-collapse:collapse;margin:1rem 0;font-size:.95rem}
th,td{text-align:left;vertical-align:top;padding:.6rem .7rem;border-bottom:1px solid var(--line)}
th{font-weight:600;color:var(--muted)}
td:first-child{white-space:nowrap}
.note{background:var(--surface);border-left:4px solid var(--accent);border-radius:6px;padding:.8rem 1rem;margin:1.2rem 0}
.diagram{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:1rem;margin:1.2rem 0;overflow-x:auto}
ol.steps{padding-left:1.3rem}
ol.steps li{margin:.5rem 0}
dl{margin:1rem 0}
dt{font-weight:600;margin-top:1.1rem}
dd{margin:.25rem 0 0;color:var(--muted)}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:1rem;margin:1rem 0}
.cols div{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:.9rem 1.1rem}
.cols h3{margin-top:0;font-size:1.05rem}
footer{margin-top:3.5rem;color:var(--muted);font-size:.9rem}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
</style>
</head>
<body>
<main>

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
  <div><h3>Cover the timer</h3><p>Add tests for timeout behaviour using fake timers.</p></div>
</div>

<footer>Built with Angular and TypeScript. Source files are in the <code>quiz-app</code> project folder.</footer>

</main>

<!--claude-mermaid-runtime-begin:4550-->
<style>.mermaid-diagram{margin-block:4px}.mermaid-diagram svg{display:block;margin:0 auto;max-width:100%;height:auto}</style>
<script src="/_runtime/mermaid-11.16.1.min.js"></script>
<script>(function(){
if(typeof mermaid==='undefined')return;
var atLoad=mermaid.startOnLoad;
mermaid.startOnLoad=false;
mermaid.registerExternalDiagrams([{id:'eventmodeling',detector:function(){return false;},loader:function(){return Promise.reject(new Error('not drawn'));}}]);
try{mermaid.detectType('eventmodeling\ntf 01 evt A');}catch(e){if(e.name==='UnknownDiagramError'){mermaid.startOnLoad=atLoad;return;}}
throw new Error('Mermaid guard is not in effect');
})();
(function(){
var CFG={"palettes":{"light":{"surface":"#f4efe4","text":"#42392e","line":"#8a7f6d","border":"#7a6c52","bg":"#fffdf8"},"dark":{"surface":"#262b34","text":"#f2f3f5","line":"#a8adb8","border":"#9aa4b8","bg":"#1f232b"}}};
if(typeof mermaid==='undefined')return;
var pres=Array.prototype.slice.call(document.querySelectorAll('pre.mermaid')).filter(function(p){if(p.hasAttribute('data-claude-mermaid-claimed'))return false;p.setAttribute('data-claude-mermaid-claimed','1');return true;});
if(!pres.length)return;
var mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
var root=document.documentElement;
function source(el){
var out='';
for(var n=el.firstChild;n;n=n.nextSibling){
if(n.nodeType===3)out+=n.data;
else if(n.nodeName==='BR')out+='<br>';
else if(n.nodeType===1)out+=(out.slice(-1)==='<'&&n.textContent[0]==='>'?'<'+n.localName+'>':'')+source(n);
}
return out;
}
var items=pres.map(function(pre){
var mount=document.createElement('div');mount.className='mermaid-diagram';
return {pre:pre,mount:mount,src:source(pre),text:pre.textContent};
});
var seq=0;
var renderGen=0;
var lastKey='';
function token(){
try{return window.crypto.getRandomValues(new Uint32Array(4)).join('-');}
catch(e){return Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);}
}
function pageBg(fallback){
var els=[document.body,document.documentElement];
for(var i=0;i<els.length;i++){
var c=els[i]&&getComputedStyle(els[i]).backgroundColor;
if(c&&c!=='transparent'&&c!=='rgba(0, 0, 0, 0)')return c;
}
return fallback;
}
function render(){
var theme=root.getAttribute('data-theme');
var dark=theme==='dark'||(!!(mq&&mq.matches)&&theme!=='light');
var pal=dark?CFG.palettes.dark:CFG.palettes.light;
var bg=pageBg(pal.bg);
var key=(dark?'d':'l')+'|'+bg;
if(key===lastKey)return;
lastKey=key;
var gen=++renderGen;
var font=getComputedStyle(document.body).fontFamily||'sans-serif';
var nat={useMaxWidth:false};
mermaid.initialize({
startOnLoad:false,securityLevel:'strict',theme:'base',
flowchart:nat,sequence:nat,er:nat,state:nat,class:nat,pie:nat,
gantt:nat,journey:nat,timeline:nat,gitGraph:nat,mindmap:nat,xyChart:nat,
quadrantChart:nat,sankey:nat,c4:nat,requirement:nat,block:nat,
packet:nat,kanban:nat,architecture:nat,radar:nat,
themeVariables:{background:bg,mainBkg:pal.surface,primaryColor:pal.surface,
primaryTextColor:pal.text,lineColor:pal.line,primaryBorderColor:pal.border,
nodeBorder:pal.border,clusterBorder:pal.border,edgeLabelBackground:bg,
clusterBkg:'rgba(127,127,127,0.07)',titleColor:pal.text,
darkMode:dark,rowOdd:bg,rowEven:'rgba(127,127,127,0.07)',
attributeBackgroundColorOdd:bg,attributeBackgroundColorEven:'rgba(127,127,127,0.07)',
fontSize:'16px',fontFamily:font},
themeCSS:'.node rect, .node circle, .node polygon, .node path, .cluster rect { stroke-width: 2px; }'
});
items.forEach(function(it){
var name='claude-mermaid-'+seq++;
var id='claude-mermaid-'+token();
mermaid.render(id,it.src).catch(function(e){
if(it.src===it.text)throw e;
return mermaid.render(id,it.text);
}).then(function(r){
if(gen!==renderGen)return;
var prev=it.pre.previousElementSibling;
if(prev&&prev.className==='mermaid-diagram'&&prev!==it.mount)return;
it.mount.innerHTML=r.svg.split(id).join(name);
if(!it.mount.parentNode)it.pre.parentNode.insertBefore(it.mount,it.pre);
it.pre.style.display='none';
},function(){
var scratch=document.getElementById(id);
if(scratch)scratch.parentNode.removeChild(scratch);
scratch=document.getElementById('d'+id);
if(scratch)scratch.parentNode.removeChild(scratch);
if(gen!==renderGen)return;
if(it.mount.parentNode)it.mount.parentNode.removeChild(it.mount);
it.pre.style.display='';
});
});
}
render();
if(mq&&mq.addEventListener)mq.addEventListener('change',render);
if(typeof MutationObserver!=='undefined')new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['data-theme']});
})();</script>
<!--claude-mermaid-runtime-end-->
</body>
</html>

