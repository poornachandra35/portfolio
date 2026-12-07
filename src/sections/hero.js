import { icons } from '../components/icons.js';

const codeLines = [
  '<span class="tok-ann">@RestController</span>',
  '<span class="tok-ann">@RequestMapping</span>(<span class="tok-str">"/api/v1/assistant"</span>)',
  '<span class="tok-key">public class</span> <span class="tok-type">AssistantController</span> {',
  '',
  '    <span class="tok-key">private final</span> <span class="tok-type">ChatClient</span> chat;',
  '',
  '    <span class="tok-key">public</span> <span class="tok-type">AssistantController</span>(<span class="tok-type">ChatClient.Builder</span> builder) {',
  '        <span class="tok-key">this</span>.chat = builder.build();',
  '    }',
  '',
  '    <span class="tok-ann">@PostMapping</span>(<span class="tok-str">"/ask"</span>)',
  '    <span class="tok-key">public</span> <span class="tok-type">Answer</span> ask(<span class="tok-ann">@RequestBody</span> <span class="tok-type">Query</span> query) {',
  '        <span class="tok-key">return</span> chat.prompt()',
  '                .user(query.text())',
  '                .call()',
  '                .entity(<span class="tok-type">Answer</span>.<span class="tok-key">class</span>);',
  '    }',
  '}',
];

const code = codeLines
  .map(
    (line, i) =>
      `<span class="code-line"><span class="code-lno" aria-hidden="true">${String(i + 1).padStart(2, ' ')}</span><span class="code-text">${line || ' '}</span></span>`,
  )
  .join('');

export default function hero({ profile }) {
  return `
  <section class="hero" id="home" aria-labelledby="hero-title">
    <div class="hero-backdrop" aria-hidden="true">
      <span class="hero-grid"></span>
      <span class="hero-glow hero-glow--amber"></span>
      <span class="hero-glow hero-glow--steel"></span>
    </div>

    <div class="container hero-inner">
      <div class="hero-copy">
        <p class="hero-status">
          <span class="status-dot" aria-hidden="true"></span>
          Java Developer at <strong>${profile.company}</strong>
        </p>

        <h1 class="hero-title" id="hero-title">
          Poornachandra<br /><span class="hero-title-accent">S&nbsp;K</span>
        </h1>

        <p class="hero-role">
          <span class="hero-role-text" data-typewriter data-roles="${profile.roles.join('|')}">${profile.roles[0]}</span><span class="hero-caret" aria-hidden="true"></span>
        </p>

        <p class="hero-intro">${profile.heroIntro}</p>

        <div class="hero-actions">
          <a class="btn btn--primary" href="#projects">
            Explore my work
            ${icons.arrowUpRight}
          </a>
          <a class="btn btn--ghost" href="${profile.resume}" download>
            ${icons.download}
            Download resume
          </a>
        </div>

        <dl class="hero-meta">
          <div>
            <dt>Focus</dt>
            <dd>Java · Spring Boot · Spring AI</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>Bengaluru, India</dd>
          </div>
        </dl>
      </div>

      <div class="hero-visual">
        <figure class="code-card">
          <figcaption class="code-card-bar">
            <span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="code-file">AssistantController.java</span>
            <span class="code-badge">Spring AI</span>
          </figcaption>
          <pre class="code-body" tabindex="0" aria-label="Java code sample using Spring AI"><code>${code}</code></pre>
          <div class="code-status">
            <span class="code-pulse" aria-hidden="true"></span>
            ChatClient · connected
          </div>
        </figure>
      </div>
    </div>
  </section>`;
}
