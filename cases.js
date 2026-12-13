/* The case studies. Edit the words here; no other file needs to change.
   Order matches the cards on the page. Each step is [short name, what happens]. */
window.CASES = [
  {
    slug: 'finance-desk',
    title: 'A research desk made of agents',
    summary: 'One question in. A web agent and a market-data agent split the work, and one sourced answer comes out.',
    facts: { Built: 'Phidata', Model: 'Llama 3.3 70B on Groq', Type: 'Agent team', Topic: 'Finance research' },
    problem: 'A question like “what is happening with Tesla?” needs two different skills: reading the news and reading the numbers. I did not want one prompt trying to be good at both.',
    flow: [
      ['Ask', 'You ask about a company in plain English.'],
      ['Route', 'A lead agent decides which teammates the question needs.'],
      ['Search', 'The web agent looks up news with DuckDuckGo and must cite its sources.'],
      ['Numbers', 'The finance agent pulls price, analyst views and company news from Yahoo Finance.'],
      ['Answer', 'The lead agent combines both into one reply, with tables for the data.']
    ],
    risks: [
      ['Wrong route', 'The lead agent can skip a teammate, so the answer looks complete but is not.'],
      ['Stale data', 'Search results and market data can be out of date. The answer should show when each was fetched.'],
      ['Made-up detail', 'A model can state a figure that no tool returned. Figures need checking against tool output.'],
      ['Advice risk', 'A summary of analyst views can read like a recommendation. It needs to say it is not one.']
    ],
    choices: [
      ['Two specialists, one lead', 'Each agent has one job and only the tools for it, which makes behaviour easier to test.'],
      ['Tool calls on show', 'You can see which tool produced what, so the answer can be checked.'],
      ['Sources and tables as rules', 'Both are written into the agent instructions, not left to chance.']
    ],
    next: 'A small test set of questions with expected tool calls, so a model or prompt change cannot quietly break routing.'
  },
  {
    slug: 'rag-lab',
    title: 'RAG Enterprise Solutions',
    summary: 'A set of retrieval experiments comparing how documents are loaded, split, stored and searched.',
    facts: { Built: 'LangChain, Streamlit', Model: 'Llama 3.1 on Groq', Type: 'Experiments', Topic: 'RAG' },
    problem: 'A model does not know your documents. Retrieval can fix that, but the choices behind it change the quality of every answer.',
    flow: [
      ['Load', 'Text, web pages and PDFs.'],
      ['Split', 'Long documents are cut into overlapping chunks.'],
      ['Embed', 'OpenAI and Hugging Face embedding models.'],
      ['Search', 'FAISS, Chroma, Pinecone, Astra DB and ObjectBox, plus keyword and meaning search combined.'],
      ['Answer', 'The model replies from the retrieved passages. An agent version can also call Wikipedia and arXiv.']
    ],
    risks: [
      ['Bad chunks', 'If a split cuts an idea in half, the right passage may never be found.'],
      ['Confident gaps', 'When nothing relevant is found, the answer should say so.'],
      ['No measurement', 'Without a test set, a change that feels better may be worse.'],
      ['Data leaving', 'Hosted embeddings and models receive your text.']
    ],
    choices: [
      ['Try several stores', 'It shows what actually differs between them before committing to one.'],
      ['Add keyword search', 'Exact names and codes are often missed by meaning search alone.'],
      ['Show the passages', 'The demo lets you see what the answer was built from.']
    ],
    next: 'An evaluation set that scores retrieval and answers separately.'
  },
  {
    slug: 'sql-agent',
    title: 'When the query fails, try again properly',
    summary: 'A question in English becomes SQL. If the database rejects it, the agent reads the error and rewrites it.',
    facts: { Built: 'LangGraph, DuckDB', Model: 'Llama 3.3 70B on Groq, or local', Type: 'Self-correcting agent', Topic: 'Data access' },
    problem: 'Models often write SQL that is nearly right. A single attempt leaves the user with an error they cannot read.',
    flow: [
      ['Ask', 'For example: which contracts in one region expire soon?'],
      ['Write', 'The model writes SQL against a known table.'],
      ['Run', 'DuckDB executes it on a sample contracts database.'],
      ['Repair', 'On failure, the error goes back to the model, which rewrites the query.'],
      ['Stop', 'It returns the result, or gives up after four attempts.']
    ],
    risks: [
      ['Unsafe SQL', 'Generated queries need a read-only connection, or one bad statement can change data.'],
      ['Right syntax, wrong answer', 'A query can run cleanly and still answer a different question.'],
      ['Schema change', 'The table layout is written into the prompt and must be kept current.'],
      ['Sensitive rows', 'The agent should only see what the person asking is allowed to see.']
    ],
    choices: [
      ['A graph, not a prompt chain', 'The retry loop and its exit are explicit and easy to follow.'],
      ['A hard retry limit', 'A stubborn error cannot run up cost for ever.'],
      ['A local model option', 'The same flow runs on your own machine when data cannot leave it.']
    ],
    next: 'Add a read-only connection, check the query before running it and test against questions with known answers.'
  },
  {
    slug: 'cv-tailoring',
    title: 'One profile, every job advert',
    summary: 'Paste a job advert and get CV sections tailored to it, with an honest view of the gaps.',
    facts: { Built: 'Streamlit', Model: 'Claude Haiku', Type: 'Agentic app', Topic: 'Job search' },
    problem: 'Tailoring a CV by hand takes an hour per role. Doing it badly with a generic chatbot produces claims you cannot defend in an interview.',
    flow: [
      ['Paste', 'Drop in the text of a job advert.'],
      ['Parse', 'It becomes structured fields: must-haves, nice-to-haves, responsibilities and tools.'],
      ['Match', 'The model picks the closest of three profile versions.'],
      ['Write', 'Summary, core skills and recent experience are rewritten for this role.'],
      ['Check', 'A fit analysis shows where you match and where you do not.']
    ],
    risks: [
      ['Invented claims', 'A model can stretch experience. Every line needs checking against the real profile.'],
      ['Hostile adverts', 'A job advert is outside text and could contain instructions aimed at the model.'],
      ['Personal data', 'The profile goes to a hosted model, so only send what you are happy to share.'],
      ['Sameness', 'Heavily tailored text can start to sound like the advert, not the person.']
    ],
    choices: [
      ['A small, cheap model', 'The job is structured rewriting, which does not need the largest model.'],
      ['Profiles kept in files', 'Facts live in one place and the model works from them.'],
      ['Copy, do not auto-send', 'A person reads every section before it is used.']
    ],
    next: 'Trace every generated sentence back to a profile entry and flag any that has no source.'
  },
  {
    slug: 'cycle-demand',
    title: 'How many bikes will leave this station?',
    summary: 'An end-to-end forecasting system for hourly cycle hire demand, from raw journey files to an API and dashboard.',
    facts: { Built: 'Flask, Dash, Docker', Model: 'CatBoost', Data: '8.7M journeys, 100 stations', Topic: 'Forecasting' },
    problem: 'Empty docks and full docks both lose rides. Operators need to know demand at each station before it happens, so bikes can be moved in time.',
    flow: [
      ['Download', 'Weekly journey files from Transport for London open data, 2019 to 2021.'],
      ['Aggregate', 'Trips are rolled up to departures per station per hour, one file at a time to save memory.'],
      ['Features', 'Time of day, bank holidays, recent hours, same hour last week and rolling statistics.'],
      ['Train', 'One CatBoost model covers every station, with the station as a category.'],
      ['Serve', 'A REST API forecasts a station on request, and a dashboard shows it.']
    ],
    risks: [
      ['Leakage', 'Any feature that includes the hour being predicted will flatter the results.'],
      ['Wrong split', 'A forecast must be tested on a later period than it was trained on.'],
      ['Shifts', 'A pandemic, a strike or a new cycle lane changes behaviour overnight.'],
      ['Long horizons', 'Far ahead, the recent hours are unknown and accuracy drops.']
    ],
    choices: [
      ['One model, many stations', 'Quiet stations learn from busy ones, and there is only one model to operate.'],
      ['The API builds the features', 'A caller sends a station and a time, not twenty engineered columns.'],
      ['Stages driven by config', 'Download, prepare, train and serve can each be run and changed alone.']
    ],
    next: 'Backtest across several time windows and report the gain over a simple same-hour-last-week baseline.'
  },
  {
    slug: 'road-signs',
    title: 'Teaching a model to read road signs',
    summary: 'My MSc dissertation: classical machine learning against deep learning on real, low-quality sign images.',
    facts: { Degree: 'MSc, Glasgow', Model: 'Convolutional network', Type: 'Research', Topic: 'Computer vision' },
    problem: 'Signs in the wild are small, dim and off-centre. I wanted to know which methods cope, and what they cost to run on modest hardware.',
    flow: [
      ['Data', 'The German Traffic Sign Recognition Benchmark, 43 classes.'],
      ['Features', 'Thresholding and edge detection, then feature selection or PCA.'],
      ['Baselines', 'Random forest, SVM, neural net and boosting models. SVM reached about 91.5% in cross-validation.'],
      ['Deep model', 'Several convolutional designs with pooling and dropout.'],
      ['Result', 'The CNN did best, with over 97.5% accuracy on the test set.']
    ],
    risks: [
      ['Lost detail', 'Shrinking images throws away information, and every model suffered for it.'],
      ['Finding the sign', 'This work classifies a sign. A real system must first locate it in the frame.'],
      ['New conditions', 'Other countries, night and damage were not proven by this benchmark.'],
      ['Safety', 'On a road, a confident wrong answer matters. Low confidence should be flagged.']
    ],
    choices: [
      ['Fair baselines first', 'Without them, a deep model’s gain has no meaning.'],
      ['Runtime measured alongside accuracy', 'The goal included limited computing power.'],
      ['Random search for tuning', 'It covered the options at lower cost than a full grid.']
    ],
    next: 'Add sign detection ahead of the classifier and test on footage from other conditions.'
  },
  {
    slug: 'fraud',
    title: 'Finding the one in six hundred',
    summary: 'Fraud detection where 99.8% of transactions are genuine, so the obvious measures mislead.',
    facts: { Built: 'scikit-learn', Model: 'Random forest, gradient boosting', Data: 'About 285,000 card transactions', Topic: 'Imbalanced data' },
    problem: 'A model that calls everything genuine is right 99.8% of the time and catches nothing.',
    flow: [
      ['Explore', 'Anonymised features. A handful separate fraud clearly.'],
      ['Baseline', 'A random forest sets the bar.'],
      ['Rebalance', 'Upsampling the rare class, to see whether it helps.'],
      ['Tune', 'Gradient boosting with cross-validation, scored on F1.'],
      ['Decide', 'The tuned boosting model did not beat the random forest, so more complexity was not justified.']
    ],
    risks: [
      ['Accuracy', 'It is close to meaningless here. Precision and recall matter.'],
      ['Leaky resampling', 'Upsampling before splitting puts copies of test cases into training.'],
      ['No explanation', 'With anonymised inputs, it is hard to say why a payment was flagged.'],
      ['Fraud adapts', 'Patterns change once they are blocked, so the model ages quickly.']
    ],
    choices: [
      ['A simple baseline first', 'It gave a result that the more complex model had to beat.'],
      ['F1, not accuracy', 'It balances missed fraud against false alarms.'],
      ['Report the negative result', 'Knowing what did not help is part of the answer.']
    ],
    next: 'Set the alert threshold from the cost of a missed fraud against the cost of checking a genuine payment.'
  },
  {
    slug: 'loan-risk',
    title: 'Who is likely to default?',
    summary: 'A model that scores loan applications for default risk, with a web form in front.',
    facts: { Built: 'scikit-learn, Flask', Model: 'Random forest', Type: 'ML application', Topic: 'Banking' },
    problem: 'A model in a notebook helps nobody at a loan desk. I wanted to go from raw records to a form someone can fill in.',
    flow: [
      ['Explore', '5,000 applications with 19 inputs. Fewer defaults than repayments, so the classes are uneven.'],
      ['Prepare', 'Categories are encoded and numbers scaled inside one pipeline.'],
      ['Compare', 'Seven classifiers, from logistic regression to a neural network.'],
      ['Choose', 'Random forest: chosen over the neural network because it ran in much less time.'],
      ['Serve', 'A Flask form takes an application and returns a prediction.']
    ],
    risks: [
      ['Accuracy misleads', 'With uneven classes, a model can look accurate and still miss defaulters. Track recall and precision.'],
      ['Fairness', 'Inputs such as age can treat groups differently. That needs testing and a lawful reason.'],
      ['Drift', 'Borrower behaviour changes with the economy, so the model needs monitoring.'],
      ['No explanation', 'A declined applicant deserves a reason. A score alone is not one.']
    ],
    choices: [
      ['Preprocessing inside the pipeline', 'Training and live predictions are prepared the same way.'],
      ['Cost of running counts', 'A faster model with similar quality is easier to operate.'],
      ['A simple form', 'The people using it should not need Python.']
    ],
    next: 'Judge models on the cost of a missed default, add per-decision explanations and keep a human in the loop.'
  }
];

(function () {
  const cards = [...document.querySelectorAll('.card')];
  const sheet = document.getElementById('case');
  const body = sheet.querySelector('.case-body');
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  let timer;
  let button;
  const stop = () => {
    clearInterval(timer);
    timer = null;
    if (button) button.textContent = '▶ Play';
  };

  function walkthrough(data) {
    const wrap = el('div', 'walk');
    const modes = el('div', 'modes');
    const rail = el('div', 'rail');
    const panel = el('div', 'panel');
    const title = el('strong'), text = el('p');
    const play = el('button', 'play', '▶ Play');
    panel.append(title, text);
    panel.setAttribute('aria-live', 'polite');
    play.type = 'button';
    let steps = data.flow, at = 0;

    function show(i) {
      at = i;
      [...rail.children].forEach((b, n) => {
        b.classList.toggle('done', n < i);
        b.setAttribute('aria-current', n === i ? 'step' : 'false');
      });
      title.textContent = steps[i][0];
      text.textContent = steps[i][1];
      panel.classList.remove('swap');
      void panel.offsetWidth;
      panel.classList.add('swap');
    }
    function draw(list, risky) {
      stop();
      steps = list;
      wrap.classList.toggle('risky', risky);
      play.hidden = risky;
      rail.replaceChildren(...list.map((step, i) => {
        const b = el('button');
        b.type = 'button';
        b.append(el('span', 'dot', risky ? '!' : String(i + 1)), el('span', 'name', step[0]));
        b.onclick = () => { stop(); show(i); };
        return b;
      }));
      show(0);
    }
    [['How it works', data.flow, false], ['Where it can go wrong', data.risks, true]].forEach(([label, list, risky]) => {
      const b = el('button', '', label);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(!risky));
      b.onclick = () => {
        [...modes.children].forEach(m => m.setAttribute('aria-pressed', String(m === b)));
        draw(list, risky);
      };
      modes.append(b);
    });
    button = play;
    play.onclick = () => {
      if (timer) return stop();
      const advance = () => {
        show(at + 1);
        if (at === steps.length - 1) stop();
      };
      if (at === steps.length - 1) show(0);
      play.textContent = '❚❚ Pause';
      timer = setInterval(advance, 1800);
      advance();
    };
    wrap.append(modes, rail, panel, play);
    draw(data.flow, false);
    return wrap;
  }

  function render(i) {
    const data = window.CASES[i];
    const head = el('header', 'case-head');
    const h = el('h2', '', data.title);
    h.id = 'case-title';
    head.append(h, el('p', '', data.summary));

    const facts = el('dl', 'facts');
    Object.entries(data.facts).forEach(([k, v]) => {
      const item = el('div');
      item.append(el('dt', '', k), el('dd', '', v));
      facts.append(item);
    });

    const art = cards[i].querySelector('.viz').cloneNode(true);
    art.removeAttribute('style');
    art.classList.remove('live');
    // give the copy its own gradient id, so it still paints when the card is filtered out
    art.innerHTML = art.innerHTML.replace(/bg-/g, 'case-bg-');

    const block = (heading, ...content) => {
      const s = el('div', 'block');
      s.append(el('h3', '', heading), ...content);
      return s;
    };
    const grid = el('div', 'choices');
    data.choices.forEach(([name, why]) => {
      const c = el('div');
      c.append(el('strong', '', name), el('p', '', why));
      grid.append(c);
    });

    const foot = el('div', 'case-foot');
    const mail = el('a', 'primary', 'Talk to me about this');
    mail.href = 'mailto:analyst.prashantj@gmail.com?subject=' + encodeURIComponent(data.title);
    const n = (i + 1) % window.CASES.length;
    const more = el('a', '', 'Next: ' + window.CASES[n].title + ' →');
    more.href = '#case-' + window.CASES[n].slug;
    foot.append(mail, more);

    body.replaceChildren(head, facts,
      block('The problem', el('p', 'lead', data.problem)), art,
      block('Walk through it', walkthrough(data)),
      block('Decisions I made', grid),
      block('What I would do next', el('p', 'lead', data.next)), foot);
    requestAnimationFrame(() => art.classList.add('live'));
  }

  // the address decides what is open, so Back closes a case and links can be shared
  function sync() {
    const i = window.CASES.findIndex(c => location.hash === '#case-' + c.slug);
    stop();
    if (i < 0) {
      if (sheet.open) sheet.close();
      return;
    }
    render(i);
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }
  // clear the address first, so it is already clean when the sheet closes
  function dismiss() {
    if (location.hash.startsWith('#case-')) history.pushState(null, '', location.pathname + location.search);
    stop();
    document.documentElement.style.overflow = '';
    if (sheet.open) sheet.close();
  }
  sheet.querySelector('.close').addEventListener('click', dismiss);
  sheet.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
  // fallback if the browser closes the sheet itself; a late event must not touch a newly opened case
  sheet.addEventListener('close', () => { if (!sheet.open) dismiss(); });
  addEventListener('hashchange', sync);
  addEventListener('popstate', sync);
  sync();
})();
