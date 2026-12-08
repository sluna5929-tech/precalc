/* Unit 1 content. Same shape as content-u2.js. */
(function () {
  const G = (fns, o = {}) => Object.assign({ fns }, o);
  const T = rows => COURSE.tbl(rows);
  const cub = x => x * x * x - 6 * x * x + 9 * x + 1;
  const F1 = G([{ f: cub, c: 1 }], { x: [-1, 5], y: [-2, 8], pts: [[1, 5], [3, 1], [2, 3]], labels: [[1, 5, 'max'], [3, 1, 'min'], [2, 3, 'inflection']], cap: '$f(x)=x^3-6x^2+9x+1$' });
  const F1s = G([{ f: cub, c: 1 }], { x: [-1, 5], y: [-2, 8], pts: [[1, 5], [3, 1]], cap: 'Graph of $f$: high point at $x=1$, low point at $x=3$, bend changes at $x=2$' });
  const GG = G([{ f: x => -x * x * x + 3 * x, c: 1 }], { x: [-2.5, 2.5], y: [-4, 4], pts: [[-1, -2], [1, 2], [0, 0]], cap: '$g(x)=-x^3+3x$: low point at $x=-1$, high point at $x=1$, bend changes at $x=0$' });

  const S = [];

  /* ============================ 1.1 ============================ */
  S.push({
    id: '1.1',
    title: 'Change in Tandem',
    blurb: 'Reading a graph: where it goes up or down, and which way it bends.',
    flag: 'Your 1.1 notes list even and odd functions too. Those are taught in 1.5, where your notes explain them.',
    formulas: [
      ['Increasing', '\\text{as } x \\text{ goes right, } y \\text{ goes up}'],
      ['Decreasing', '\\text{as } x \\text{ goes right, } y \\text{ goes down}'],
      ['Concave up', '\\text{slope is increasing} \\ (\\cup)'],
      ['Concave down', '\\text{slope is decreasing} \\ (\\cap)'],
      ['Inflection point', '\\text{where concavity changes}'],
    ],
    mistakes: [
      'Writing intervals with y-values. Intervals always use the **x-values**.',
      'Thinking concave up means going up. A graph can go DOWN and still be concave up.',
      'Including the turning point in an open interval. Use parentheses: $(1,3)$, not $[1,3]$.',
    ],
    lessons: [
      {
        t: 'Inputs, outputs, up and down',
        body: [
          ['p', 'The **input** is $x$ (left and right). The **output** is $y$ (up and down).'],
          ['key', '**Increasing:** as you move right, the graph goes UP.<br>**Decreasing:** as you move right, the graph goes DOWN.'],
          ['p', 'Read the graph like a book: always from **left to right**.'],
          ['graph', F1s],
          ['ex', 'Where is $f$ increasing or decreasing?', ['Start at the far left. The graph goes up until $x=1$. Increasing on $(-\\infty,1)$.', 'From $x=1$ to $x=3$ it goes down. Decreasing on $(1,3)$.', 'After $x=3$ it goes up forever. Increasing on $(3,\\infty)$.']],
          ['warn', 'Write intervals with the x-values where it changes, using parentheses ( ).'],
          ['sum', ['Read left to right', 'Up = increasing, down = decreasing', 'Use x-values in ( )']],
        ],
        check: [
          { ctx: 'Graph: $f(x)=x^3-6x^2+9x+1$. It has a high point at $x=1$ and a low point at $x=3$.', graph: F1s, q: 'On what interval is $f$ decreasing?', type: 'mc', c: ['$(1,3)$', '$(-\\infty,1)$', '$(3,\\infty)$', '$(1,5)$'], a: 0, ex: 'Between the high point ($x=1$) and the low point ($x=3$) the graph goes down.', tag: 'Increasing & decreasing' },
          { q: 'Intervals of increasing and decreasing are written using…', type: 'mc', c: ['x-values', 'y-values', 'both x and y', 'slopes'], a: 0, ex: 'Intervals always tell you WHERE (which x-values).', tag: 'Increasing & decreasing' },
        ],
      },
      {
        t: 'Concave up, concave down',
        body: [
          ['p', '**Concavity** is how the graph bends.'],
          ['key', '**Concave up** (∪, like a cup): the slope is getting BIGGER.<br>**Concave down** (∩, like a frown): the slope is getting SMALLER.'],
          ['graph', G([{ f: x => 0.4 * x * x, c: 1 }, { f: x => -0.4 * x * x + 6, c: 2 }], { x: [-4, 4], y: [-1, 7], cap: 'Blue: concave up (cup). Pink: concave down (frown).' })],
          ['p', 'From your notes: the **rate of the rate of change** tells the bend. Positive → concave up. Negative → concave down.'],
          ['key', '**Critical points** are where the graph changes. There are 3 kinds: **minimum**, **maximum**, and **point of inflection** (where the bend switches).'],
          ['graph', F1],
          ['ex', 'Concavity of $f(x)=x^3-6x^2+9x+1$', ['Left of $x=2$ it bends like a frown ∩. Concave down on $(-\\infty,2)$.', 'Right of $x=2$ it bends like a cup ∪. Concave up on $(2,\\infty)$.', 'The bend switches at $x=2$, so that is the point of inflection.']],
          ['warn', 'Concave up does NOT mean going up. On $(2,3)$ this graph is going down but bending like a cup.'],
        ],
        check: [
          { ctx: 'Graph: $f(x)=x^3-6x^2+9x+1$. Max at $x=1$, min at $x=3$, inflection point at $x=2$.', graph: F1, q: 'On what interval is $f$ concave up?', type: 'mc', c: ['$(2,\\infty)$', '$(-\\infty,2)$', '$(1,3)$', '$(3,\\infty)$'], a: 0, ex: 'After the inflection point at $x=2$ the graph bends like a cup.', tag: 'Concavity from a graph' },
          { q: 'A point of inflection is where…', type: 'mc', c: ['The concavity changes', 'The graph is highest', 'The graph crosses the x-axis', 'The slope is 0'], a: 0, ex: 'Inflection = the bend switches between ∪ and ∩.', tag: 'Concavity from a graph' },
        ],
      },
      {
        t: 'Putting both together',
        body: [
          ['p', 'Homework often asks for two things at once, like "increasing **and** concave down".'],
          ['key', 'Find the intervals for each part. Then keep only where they **overlap**.'],
          ['ex', 'For $f(x)=x^3-6x^2+9x+1$: increasing AND concave down', ['Increasing: $(-\\infty,1)$ and $(3,\\infty)$.', 'Concave down: $(-\\infty,2)$.', 'Overlap: $(-\\infty,1)$.']],
          ['ex', 'Same graph: decreasing AND concave up', ['Decreasing: $(1,3)$.', 'Concave up: $(2,\\infty)$.', 'Overlap: $(2,3)$.']],
          ['table', [['', 'concave up ∪', 'concave down ∩'], ['increasing', 'rising faster and faster', 'rising but slowing down'], ['decreasing', 'falling but slowing down', 'falling faster and faster']]],
        ],
        check: [
          { ctx: 'Graph: $f(x)=x^3-6x^2+9x+1$. Increasing on $(-\\infty,1)$ and $(3,\\infty)$. Decreasing on $(1,3)$. Concave down on $(-\\infty,2)$, concave up on $(2,\\infty)$.', q: 'On what interval is $f$ decreasing AND concave down?', type: 'mc', c: ['$(1,2)$', '$(2,3)$', '$(-\\infty,1)$', '$(3,\\infty)$'], a: 0, ex: 'Decreasing is $(1,3)$. Concave down is $(-\\infty,2)$. They overlap on $(1,2)$.', tag: 'Both at once' },
          { q: 'A graph that is increasing and concave down is…', type: 'mc', c: ['Rising but slowing down', 'Rising faster and faster', 'Falling faster and faster', 'Flat'], a: 0, ex: 'Going up, but the slope is getting smaller.', tag: 'Both at once' },
        ],
      },
    ],
    guided: [
      {
        title: 'Read a graph fully', tag: 'Both at once',
        problem: 'Use the graph of $g(x)=-x^3+3x$. Low point at $x=-1$, high point at $x=1$, the bend changes at $x=0$.',
        graph: GG,
        steps: [
          { q: 'Reading left to right, before $x=-1$ the graph goes…', type: 'mc', c: ['Down', 'Up'], a: 0, ex: 'It comes down from the top left to the low point. Decreasing on $(-\\infty,-1)$.' },
          { q: 'On what interval is $g$ increasing?', type: 'mc', c: ['$(-1,1)$', '$(-\\infty,-1)$', '$(1,\\infty)$', '$(-2,2)$'], a: 0, ex: 'From the low point to the high point it rises.' },
          { q: 'Left of $x=0$, the graph bends like…', type: 'mc', c: ['A cup ∪ (concave up)', 'A frown ∩ (concave down)'], a: 0, ex: 'Around the low point it is shaped like a cup.' },
          { q: 'On what interval is $g$ increasing AND concave up?', type: 'mc', c: ['$(-1,0)$', '$(0,1)$', '$(-\\infty,-1)$', '$(-1,1)$'], a: 0, ex: 'Increasing $(-1,1)$ overlaps concave up $(-\\infty,0)$ on $(-1,0)$.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Pick the graph', tag: 'Concavity from a graph',
        problem: 'A function is increasing on $(-\\infty,0)$, decreasing on $(0,\\infty)$, and concave down everywhere.',
        steps: [
          { q: 'At $x=0$ it switches from going up to going down. That is a…', type: 'mc', c: ['Maximum', 'Minimum', 'Point of inflection'], a: 0, ex: 'Up then down makes a peak.' },
          { q: 'Which graph matches?', type: 'mc', g: true, c: ['A', 'B', 'C'], gopts: [G([{ f: x => 4 - x * x, c: 1 }], { x: [-3, 3], y: [-5, 5], small: 1 }), G([{ f: x => x * x - 4, c: 1 }], { x: [-3, 3], y: [-5, 5], small: 1 }), G([{ f: x => x * x * x / 3, c: 1 }], { x: [-3, 3], y: [-5, 5], small: 1 })], a: 0, ex: 'A goes up, peaks at $x=0$, then goes down, and it is a frown shape the whole time.' },
        ],
      },
    ],
    independent: [
      { ctx: 'Graph: $g(x)=-x^3+3x$. Low point at $x=-1$, high point at $x=1$, inflection at $x=0$.', graph: GG, problem: 'On what interval is $g$ decreasing AND concave down?', type: 'mc', c: ['$(1,\\infty)$', '$(-\\infty,-1)$', '$(0,1)$', '$(-1,0)$'], a: 0, tip: 'Find each part separately, then overlap them.', h: ['Decreasing happens on $(-\\infty,-1)$ and $(1,\\infty)$.', 'Concave down is right of the inflection point: $(0,\\infty)$.', 'Where do they overlap?'], steps: ['Decreasing: $(-\\infty,-1)\\cup(1,\\infty)$', 'Concave down: $(0,\\infty)$', 'Overlap: $(1,\\infty)$'], tag: 'Both at once' },
      { problem: 'The slopes of a graph from left to right are $-6,-4,-1,0,2$. The graph is…', type: 'mc', c: ['Concave up', 'Concave down', 'Linear'], a: 0, tip: 'Are the slopes getting bigger or smaller?', h: ['List the slopes in order.', '−6 to 2 is going up.', 'Slopes increasing → concave up.'], steps: ['Slopes increase', 'So concave up'], tag: 'Concavity from a graph' },
    ],
    quiz: [
      { q: 'Increasing means as $x$ goes right, $y$…', type: 'mc', c: ['Goes up', 'Goes down', 'Stays the same'], a: 0, ex: 'Rising left to right.', tag: 'Increasing & decreasing' },
      { q: 'Concave down looks like…', type: 'mc', c: ['A frown ∩', 'A cup ∪', 'A straight line'], a: 0, ex: 'The slope is getting smaller.', tag: 'Concavity from a graph' },
      { q: 'Which is NOT one of the 3 critical points in your notes?', type: 'mc', c: ['y-intercept', 'Maximum', 'Minimum', 'Point of inflection'], a: 0, ex: 'Critical points: min, max, inflection.', tag: 'Concavity from a graph' },
      { q: 'True or false: a decreasing graph can be concave up.', type: 'tf', a: true, ex: 'If it falls more and more slowly, the slope is increasing.', tag: 'Concavity from a graph' },
      { ctx: 'Graph: $f(x)=x^3-6x^2+9x+1$ (max at $x=1$, min at $x=3$).', graph: F1s, q: 'Where is $f$ increasing?', type: 'mc', c: ['$(-\\infty,1)\\cup(3,\\infty)$', '$(1,3)$', '$(-\\infty,3)$', '$(1,\\infty)$'], a: 0, ex: 'Up before the max and after the min.', tag: 'Increasing & decreasing' },
      { q: 'Rising faster and faster is…', type: 'mc', c: ['Increasing, concave up', 'Increasing, concave down', 'Decreasing, concave up'], a: 0, ex: 'Going up with a growing slope.', tag: 'Both at once' },
      { q: 'If the rate of the rate of change is negative, the graph is…', type: 'mc', c: ['Concave down', 'Concave up', 'Decreasing'], a: 0, ex: 'Your notes: negative → concave down.', tag: 'Concavity from a graph' },
      { q: 'Which graph is decreasing and concave up?', type: 'mc', g: true, c: ['A', 'B', 'C'], gopts: [G([{ f: x => Math.pow(0.5, x), c: 1 }], { x: [-3, 3], y: [-1, 9], small: 1 }), G([{ f: x => 8 - Math.pow(2, x), c: 1 }], { x: [-3, 3], y: [-1, 9], small: 1 }), G([{ f: x => Math.pow(2, x), c: 1 }], { x: [-3, 3], y: [-1, 9], small: 1 })], a: 0, ex: 'A falls and flattens out, so it bends like a cup.', tag: 'Both at once' },
    ],
  });

  /* ============================ 1.2 ============================ */
  const TQ = T([['x', '0', '1', '2', '3', '4', '5', '6'], ['f(x)', '5', '0', '−3', '−4', '−3', '0', '5']]);
  S.push({
    id: '1.2',
    title: 'Rates of Change & Concavity from Tables',
    blurb: 'How fast a function changes, and how that tells you its shape.',
    formulas: [
      ['Average rate of change', '\\dfrac{f(b)-f(a)}{b-a}'],
      ['Linear', '\\text{change in AROC} = 0'],
      ['Quadratic', '\\text{change in AROC is constant}'],
      ['Concave up', '\\text{AROC increasing}'],
      ['Concave down', '\\text{AROC decreasing}'],
    ],
    mistakes: [
      'Mixing up the order: if you do $f(b)-f(a)$ on top, do $b-a$ on the bottom.',
      'Forgetting the "change in AROC" is a second subtraction: subtract neighbor AROCs.',
      'Saying "quadratic" just because it curves. It must have a CONSTANT change in AROC.',
    ],
    lessons: [
      {
        t: 'Average rate of change',
        body: [
          ['p', 'The **average rate of change** (AROC) is how much the output changes for each 1 step of input. It is slope.'],
          ['formula', '\\dfrac{f(b)-f(a)}{b-a}', 'change in output ÷ change in input'],
          ['key', '**Positive** rate: both go the same way. **Negative** rate: one goes up while the other goes down.'],
          ['p', 'To guess the rate at ONE point, use AROC over a very small interval around it.'],
          ['ex', 'AROC of $f(x)=x^2$ from $x=1$ to $x=4$', ['$f(4)=16$, $f(1)=1$.', 'Change in output: $16-1=15$.', 'Change in input: $4-1=3$.', 'AROC $=15\\div3=5$.']],
        ],
        check: [
          { q: 'Find the AROC of $f(x)=x^2+1$ from $x=0$ to $x=2$.', type: 'num', a: 2, ex: '$f(2)=5$, $f(0)=1$. $(5-1)\\div2=2$.', tag: 'AROC' },
          { q: 'To estimate the rate of change AT $x=3$, use AROC over…', type: 'mc', c: ['A very small interval around 3', 'A huge interval', 'Only $x=3$', 'The y-intercept'], a: 0, ex: 'Small intervals around the point give a good estimate.', tag: 'AROC' },
        ],
      },
      {
        t: 'How the rate changes (concavity from a table)',
        body: [
          ['p', 'Find the AROC between each pair of neighbors. Then see how those AROCs change.'],
          ['table', [['x', '0', '1', '2', '3', '4'], ['f(x)', '3', '1', '1', '3', '7']]],
          ['ex', 'Fill in the rates', ['AROCs: $1-3=-2$, $1-1=0$, $3-1=2$, $7-3=4$.', 'Change in AROC: $0-(-2)=2$, $2-0=2$, $4-2=2$.', 'The AROCs are INCREASING → **concave up**.', 'The change is always 2 (constant) → it could be **quadratic**.']],
          ['key', 'AROC increasing → concave up. AROC decreasing → concave down.<br>Linear: change in AROC is 0. Quadratic: change in AROC is constant (not 0).'],
          ['warn', 'Linear and quadratic functions do NOT have inflection points.'],
        ],
        check: [
          { ctx: T([['x', '0', '1', '2', '3'], ['f(x)', '1', '2', '4', '8']]), q: 'The AROCs are 1, 2, 4. On $(0,3)$ the function is…', type: 'mc', c: ['Concave up', 'Concave down', 'Linear'], a: 0, ex: 'The rates are increasing.', tag: 'Concavity from a table' },
          { ctx: T([['x', '0', '1', '2', '3'], ['f(x)', '1', '2', '4', '8']]), q: 'Could this function be quadratic?', type: 'mc', c: ['No: the change in AROC (1, 2) is not constant', 'Yes: it curves', 'Yes: the AROC is positive'], a: 0, ex: 'Quadratic needs a constant change in AROC. Here it is 1, then 2.', tag: 'Concavity from a table' },
        ],
      },
      {
        t: 'Finding an inflection point in a table',
        body: [
          ['p', 'If the AROCs go **down and then up** (or up then down), the concavity changes. That means there is an **inflection point**.'],
          ['table', [['x', '0', '1', '2', '3', '4', '5'], ['p(x)', '0', '7', '8', '9', '16', '35']]],
          ['ex', 'Look at the AROCs', ['AROCs: 7, 1, 1, 7, 19.', 'They go DOWN (7 → 1), then UP (1 → 7 → 19).', 'Concave down first, then concave up.', 'So there is an inflection point (around $x=2$).']],
          ['key', 'Rates going down then up (or up then down) → inflection point → NOT quadratic.'],
        ],
        check: [
          { ctx: 'AROCs for a function: 9, 5, 3, 3, 5, 9.', q: 'Does the function have an inflection point?', type: 'mc', c: ['Yes: the rates decrease, then increase', 'No: the rates are positive', 'No: it is linear'], a: 0, ex: 'Down then up means concave down, then concave up.', tag: 'Inflection from a table' },
        ],
      },
    ],
    guided: [
      {
        title: 'Table to concavity', tag: 'Concavity from a table',
        problem: 'Use the table:<br>' + TQ,
        steps: [
          { q: 'AROC from $x=0$ to $x=1$?', type: 'num', a: -5, ex: '$(0-5)\\div1=-5$.' },
          { q: 'The AROCs are $-5,-3,-1,1,3,5$. What is the change in AROC each time?', type: 'num', a: 2, ex: '$-3-(-5)=2$, $-1-(-3)=2$, and so on.' },
          { q: 'The AROCs are increasing. So on $(0,6)$, $f$ is…', type: 'mc', c: ['Concave up', 'Concave down'], a: 0, ex: 'Increasing rates → concave up.' },
          { q: 'Does $f$ have an inflection point?', type: 'mc', c: ['No: always concave up', 'Yes: at $x=3$'], a: 0, ex: 'The rates never switch from increasing to decreasing.' },
          { q: 'Could $f$ be quadratic?', type: 'mc', c: ['Yes: the change in AROC is constant (2)', 'No: it goes down then up'], a: 0, ex: 'Constant change in AROC is the sign of a quadratic.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Rates of a quadratic', tag: 'Concavity from a table',
        problem: '$m(x)=-(x-1)(x+5)$. Use $x=-6,-4,-2,0$.',
        steps: [
          { q: '$m(-6)=$', type: 'num', a: -7, ex: '$-(-7)(-1)=-7$.' },
          { q: '$m(-4)=$', type: 'num', a: 5, ex: '$-(-5)(1)=5$.' },
          { q: 'AROC from $x=-6$ to $x=-4$?', type: 'num', a: 6, ex: '$(5-(-7))\\div2=12\\div2=6$.' },
          { q: 'The next AROCs are 2 and −2. The change in AROC is −4 each time, so $m$ is…', type: 'mc', c: ['Concave down', 'Concave up', 'Linear'], a: 0, ex: 'The rates are decreasing → concave down. (A negative leading coefficient always makes a frown.)' },
        ],
      },
    ],
    independent: [
      { ctx: T([['x', '1', '2', '3', '4', '5'], ['h(x)', '10', '16', '18', '16', '10']]), problem: 'Is $h$ concave up or concave down on $(1,5)$?', type: 'mc', c: ['Concave down', 'Concave up', 'Neither'], a: 0, tip: 'Find the AROCs between neighbors.', h: ['AROCs: 6, 2, −2, −6.', 'Are they increasing or decreasing?', 'Decreasing rates → concave down.'], steps: ['AROCs: $6,2,-2,-6$', 'Decreasing', 'Concave down'], tag: 'Concavity from a table' },
      { ctx: T([['x', '0', '1', '2', '3', '4'], ['g(x)', '2', '5', '8', '11', '14']]), problem: 'What is the change in the AROC of $g$?', type: 'num', a: 0, tip: 'Find the AROCs, then subtract neighbors.', h: ['AROCs: 3, 3, 3, 3.', 'Subtract neighbor AROCs.', '3 − 3 = 0'], steps: ['AROCs are all 3', 'Change is 0, so $g$ is linear'], tag: 'Concavity from a table' },
    ],
    quiz: [
      { q: 'AROC is the same as…', type: 'mc', c: ['Slope', 'y-intercept', 'Domain'], a: 0, ex: 'Change in y over change in x.', tag: 'AROC' },
      { q: 'AROC of $f(x)=3x-2$ on any interval is…', type: 'num', a: 3, ex: 'A line has the same slope everywhere.', tag: 'AROC' },
      { q: 'Linear functions: the change in AROC is…', type: 'num', a: 0, ex: 'The rate never changes.', tag: 'Concavity from a table' },
      { q: 'Quadratic functions: the change in AROC is…', type: 'mc', c: ['Constant (not 0)', '0', 'Always growing'], a: 0, ex: 'Constant second change.', tag: 'Concavity from a table' },
      { q: 'AROCs 10, 7, 4, 1 mean the function is…', type: 'mc', c: ['Concave down', 'Concave up'], a: 0, ex: 'Rates decreasing.', tag: 'Concavity from a table' },
      { q: 'True or false: a quadratic can have an inflection point.', type: 'tf', a: false, ex: 'Your notes: linear and quadratic have no inflection points.', tag: 'Inflection from a table' },
      { q: 'A negative rate of change means…', type: 'mc', c: ['One goes up while the other goes down', 'Both go up', 'Nothing changes'], a: 0, ex: 'Opposite directions.', tag: 'AROC' },
      { q: 'AROC of $f(x)=x^2$ from $x=2$ to $x=6$?', type: 'num', a: 8, ex: '$(36-4)\\div4=8$.', tag: 'AROC' },
    ],
  });

  /* ============================ 1.3 ============================ */
  S.push({
    id: '1.3',
    title: 'Average Rate of Change in Context',
    blurb: 'Using AROC for speed, money, and population, and to make predictions.',
    formulas: [
      ['AROC', '\\dfrac{f(b)-f(a)}{b-a}'],
      ['Units', '\\dfrac{\\text{output units}}{\\text{input units}}\\ (\\text{e.g. feet per second})'],
      ['Estimate', 'f(\\text{new})\\approx f(a)+\\text{AROC}\\cdot(\\text{new}-a)'],
    ],
    mistakes: [
      'Forgetting the units. "−16" means nothing; "−16 feet per second" tells the story.',
      'Using the wrong interval: "the first 2 seconds" means from $t=0$ to $t=2$.',
      'Order of operations: $-16(3)^2$ is $-16\\cdot9=-144$, not $(-48)^2$.',
    ],
    lessons: [
      {
        t: 'AROC means slope, with units',
        body: [
          ['p', 'From your notes: the AROC is the **constant rate of change** $m$ over an interval. It is the slope of the line through the two points.'],
          ['formula', '\\dfrac{f(b)-f(a)}{b-a}', ''],
          ['key', 'Always say the units: (output units) **per** (input unit). Feet per second, dollars per year, people per decade.'],
          ['ex', 'Ball height $h(t)=-16t^2+48t+20$ (feet, $t$ seconds). Average velocity in the first second?', ['"First second" means $t=0$ to $t=1$.', '$h(0)=20$ and $h(1)=-16+48+20=52$.', 'AROC $=\\frac{52-20}{1-0}=32$.', 'The ball rises **32 feet per second** on average.']],
          ['ex', 'Same ball, from $t=1$ to $t=3$', ['$h(3)=-16(9)+48(3)+20=-144+144+20=20$.', 'AROC $=\\frac{20-52}{3-1}=\\frac{-32}{2}=-16$.', 'Negative: the ball is falling, **16 feet per second** on average.']],
        ],
        check: [
          { q: '$h(t)=-16t^2+48t+20$ (feet, seconds). Average velocity from $t=0$ to $t=2$?', type: 'num', a: 16, ex: '$h(2)=-64+96+20=52$. $(52-20)\\div2=16$ ft/s.', h: ['Find $h(2)$ and $h(0)$.', '$h(2)=52$ and $h(0)=20$.', '$(52-20)\\div2$'], tag: 'AROC in context' },
          { q: 'An AROC of −2,000 people per year means…', type: 'mc', c: ['The population drops by about 2,000 each year', 'There are 2,000 people', 'It grows 2,000 each year'], a: 0, ex: 'Negative rate → decreasing.', tag: 'AROC in context' },
        ],
      },
      {
        t: 'Using AROC to estimate',
        body: [
          ['p', 'You can use the AROC to guess a value in between two known points.'],
          ['table', [['Year', '2000', '2010'], ['Town population', '40,000', '46,000']]],
          ['ex', 'Estimate the population in 2004', ['AROC $=\\frac{46000-40000}{2010-2000}=600$ people per year.', '2004 is 4 years after 2000.', '$40000+600(4)=42{,}400$ people.']],
          ['ex', 'Linear table: $f(0)=15$, $f(1)=9$, $f(2)=3$. Find $f(-7)$', ['Each step right subtracts 6, so the slope is $-6$.', 'Going left 7 steps from 0 adds $7\\cdot6=42$.', '$f(-7)=15+42=57$.']],
          ['ex', 'Speed trap: 40 miles in 30 minutes', ['AROC $=40\\div0.5=80$ miles per hour.', 'If the limit is 70, the average was 80, so at some moment the car must have gone over 70.']],
        ],
        check: [
          { ctx: T([['Year', '2010', '2020'], ['Sales (\\$)', '5,000', '8,000']]), q: 'Use the AROC to estimate sales in 2013.', type: 'num', a: 5900, ex: 'AROC $=3000\\div10=300$ per year. $5000+300(3)=5900$.', tag: 'Estimate with AROC' },
        ],
      },
      {
        t: 'Patterns in a quadratic’s rates',
        body: [
          ['p', 'For a quadratic, the AROC over equal-width intervals changes by the **same amount** each time.'],
          ['ex', 'AROC is 1 on $[0,2]$ and 5 on $[2,4]$. Find the AROC on $[10,12]$.', ['The AROC goes up by $5-1=4$ each interval.', 'List them: $[0,2]$: 1, $[2,4]$: 5, $[4,6]$: 9, $[6,8]$: 13, $[8,10]$: 17, $[10,12]$: 21.', 'Answer: 21.']],
          ['key', 'Make a list. Keep adding the same change until you reach the interval you want.'],
        ],
        check: [
          { q: 'A quadratic has AROC −3 on $[0,1]$ and −1 on $[1,2]$. What is the AROC on $[3,4]$?', type: 'num', a: 3, ex: 'Change is +2 each time: −3, −1, 1, 3.', tag: 'Estimate with AROC' },
        ],
      },
    ],
    guided: [
      {
        title: 'Demand function', tag: 'AROC in context',
        problem: 'Demand: $p(x)=0.2x^2+x+3$, where $x$ is thousands of units. Find the AROC from 1 thousand to 3 thousand units.',
        steps: [
          { q: 'What are $a$ and $b$?', type: 'mc', c: ['$a=1$, $b=3$', '$a=1000$, $b=3000$', '$a=0$, $b=3$'], a: 0, ex: '$x$ is already in thousands, so use 1 and 3.' },
          { q: '$p(1)=$', type: 'num', a: 4.2, ex: '$0.2+1+3=4.2$.' },
          { q: '$p(3)=$', type: 'num', a: 7.8, ex: '$0.2(9)+3+3=1.8+6=7.8$.' },
          { q: 'AROC $=\\frac{7.8-4.2}{3-1}=$', type: 'num', a: 1.8, ex: '$3.6\\div2=1.8$ per thousand units.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Skydiver velocity', tag: 'Estimate with AROC',
        problem: 'Velocity (ft/s): at $t=10$ s it is 160, at $t=20$ s it is 200.',
        steps: [
          { q: 'AROC from 10 to 20 seconds?', type: 'num', a: 4, ex: '$(200-160)\\div10=4$ ft/s per second.' },
          { q: 'Estimate the velocity at $t=15$.', type: 'num', a: 180, ex: '$160+4(5)=180$ ft/s.' },
        ],
      },
    ],
    independent: [
      { ctx: T([['x', '0', '1', '2', '3'], ['f(x)', '12', '8', '4', '0']]), problem: '$f$ is linear. Find $f(-5)$.', type: 'num', a: 32, tip: 'Find the slope, then go left 5 steps.', h: ['Slope = −4 per step.', 'Going LEFT 5 steps adds $5\\cdot4=20$.', '$12+20$'], steps: ['Slope $=-4$', '$f(-5)=12+(-5)(-4)=32$'], tag: 'Estimate with AROC' },
      { problem: 'Find the AROC of $f(x)=x^2-2x$ on $[3,3.5]$.', type: 'num', a: 4.5, tip: 'Decimals are fine here.', h: ['$f(3)=9-6=3$', '$f(3.5)=12.25-7=5.25$', '$(5.25-3)\\div0.5$'], steps: ['$f(3)=3$', '$f(3.5)=5.25$', '$2.25\\div0.5=4.5$'], tag: 'AROC' },
    ],
    quiz: [
      { q: '"Average velocity in the first 3 seconds" uses which interval?', type: 'mc', c: ['$t=0$ to $t=3$', '$t=1$ to $t=3$', '$t=3$ only'], a: 0, ex: 'Starts at 0.', tag: 'AROC in context' },
      { q: 'A car goes 90 miles in 1.5 hours. Average speed (mph)?', type: 'num', a: 60, ex: '$90\\div1.5$.', tag: 'AROC in context' },
      { q: 'Units of AROC for dollars vs. years?', type: 'mc', c: ['Dollars per year', 'Years per dollar', 'Dollars'], a: 0, ex: 'Output per input.', tag: 'AROC in context' },
      { q: '$f(2)=10$, $f(6)=2$. AROC?', type: 'num', a: -2, ex: '$(2-10)\\div4=-2$.', tag: 'AROC' },
      { q: 'A town had 500 people in 2000 and 800 in 2010. Estimate 2005.', type: 'num', a: 650, ex: 'AROC 30/year; $500+30(5)=650$.', tag: 'Estimate with AROC' },
      { q: 'A quadratic has AROC 2 on $[0,1]$ and 6 on $[1,2]$. AROC on $[2,3]$?', type: 'num', a: 10, ex: 'Goes up 4 each time.', tag: 'Estimate with AROC' },
      { q: 'True or false: AROC is the slope between two points.', type: 'tf', a: true, ex: 'Yes.', tag: 'AROC' },
      { q: '$h(t)=-16t^2+64t$. Average velocity from $t=0$ to $t=4$?', type: 'num', a: 0, ex: '$h(4)=-256+256=0$ and $h(0)=0$. $0\\div4=0$.', tag: 'AROC in context' },
    ],
  });

  /* ============================ 1.4 ============================ */
  const QF = G([{ f: x => x ** 4 - 2 * x * x, c: 1 }], { x: [-2, 2], y: [-2, 3], pts: [[0, 0], [-1, -1], [1, -1]], cap: '$f(x)=x^4-2x^2$' });
  S.push({
    id: '1.4',
    title: 'Polynomial Functions & Extrema',
    blurb: 'Degree, leading coefficient, zeros, turning points, maximums and minimums.',
    flag: 'In your 1.4 notes, "Global minimum" is written twice. The second one should be **Global maximum**: the highest of all the maximums.',
    formulas: [
      ['Degree', '\\text{highest power of } x'],
      ['Leading coefficient', '\\text{number in front of the highest power}'],
      ['Zeros', '\\text{at most } n'],
      ['Turning points', '\\text{at most } n-1'],
    ],
    mistakes: [
      'Reading the degree from the FIRST term. $4x^3-2x^4$ has degree 4, not 3.',
      'Calling $3x^{-5}+17$ a polynomial. Polynomials only have whole-number powers (0, 1, 2, 3…).',
      'Mixing up relative (local) and global (absolute) extrema.',
    ],
    lessons: [
      {
        t: 'What is a polynomial?',
        body: [
          ['p', 'A **polynomial** is terms like $3x^4$ added together, where every power of $x$ is a whole number: 0, 1, 2, 3…'],
          ['key', 'NOT polynomials: negative powers ($x^{-2}$), fraction powers ($\\sqrt{x}$), $x$ in a denominator.'],
          ['p', 'The **leading term** is the term with the highest power. Its power is the **degree**. Its number is the **leading coefficient**.'],
          ['ex', '$f(x)=4x^3-2x^4+x^2-8$', ['Highest power is 4 (from $-2x^4$).', 'Degree: 4.', 'Leading coefficient: $-2$.']],
          ['warn', 'The leading term is not always first. Look for the biggest power.'],
        ],
        check: [
          { q: 'Degree and leading coefficient of $f(x)=-3x^5+2x^3+5$?', type: 'mc', c: ['Degree 5, LC −3', 'Degree 3, LC 2', 'Degree 5, LC 5', 'Degree 10, LC −3'], a: 0, ex: 'Highest power 5, its number is −3.', tag: 'Degree & leading coefficient' },
          { q: 'Which is NOT a polynomial?', type: 'mc', c: ['$3x^{-5}+17$', '$2x-6$', '$x^4+1$', '$7$'], a: 0, ex: 'A negative power is not allowed.', tag: 'Degree & leading coefficient' },
        ],
      },
      {
        t: 'Zeros and turning points',
        body: [
          ['key', 'A polynomial of degree $n$ has **at most $n$ zeros** and **at most $n-1$ turning points**.'],
          ['p', 'From your notes: turning points are the relative maximums and minimums, where the graph switches direction.'],
          ['ex', '$f(x)=6x^7+2x^3+5$', ['Degree 7.', 'At most 7 zeros.', 'At most $7-1=6$ turning points.']],
          ['graph', QF],
          ['ex', 'Check with the graph of $x^4-2x^2$', ['Degree 4 → at most 3 turning points.', 'The graph has exactly 3: two low points and one high point.']],
        ],
        check: [
          { q: 'A polynomial of degree 5 has at most how many turning points?', type: 'num', a: 4, ex: '$5-1=4$.', tag: 'Zeros & turning points' },
          { q: '$f(x)=-5x^3-3x^4+x^2-8$: at most how many zeros?', type: 'num', a: 4, ex: 'Degree is 4 (from $-3x^4$).', tag: 'Zeros & turning points' },
        ],
      },
      {
        t: 'Maximums and minimums',
        body: [
          ['key', '**Relative (local) min:** graph switches from decreasing to increasing.<br>**Relative (local) max:** switches from increasing to decreasing.'],
          ['key', '**Global (absolute) min:** the LOWEST point of the whole graph.<br>**Global (absolute) max:** the HIGHEST point of the whole graph.'],
          ['graph', QF],
          ['ex', '$f(x)=x^4-2x^2$', ['Relative max at $(0,0)$.', 'Relative mins at $(-1,-1)$ and $(1,-1)$.', 'Both mins are the lowest, so they are also global mins.', 'No global max: the ends go up forever.']],
          ['ex', 'On a TI-84', ['Graph it, then press **2nd → TRACE (CALC)**.', 'Choose **3: minimum** or **4: maximum**.', 'Move left of the point, press ENTER; move right, ENTER; then ENTER again.']],
          ['warn', 'Odd-degree polynomials (like $x^3$) never have a global max or global min.'],
        ],
        check: [
          { ctx: '$g(x)=x^3-3x$ has a relative max at $(-1,2)$ and a relative min at $(1,-2)$.', q: 'Does $g$ have a global maximum?', type: 'mc', c: ['No: the right end goes up forever', 'Yes: $(-1,2)$', 'Yes: $(1,-2)$'], a: 0, ex: 'Odd degree: one end goes to $\\infty$, so no highest point.', tag: 'Extrema' },
          { q: 'A relative minimum is where the graph switches from…', type: 'mc', c: ['Decreasing to increasing', 'Increasing to decreasing', 'Concave up to down'], a: 0, ex: 'Down then up makes a valley.', tag: 'Extrema' },
        ],
      },
    ],
    guided: [
      {
        title: 'Analyze a polynomial', tag: 'Extrema',
        problem: '$f(x)=x^4-2x^2$. Use the graph.',
        graph: QF,
        steps: [
          { q: 'Degree?', type: 'num', a: 4, ex: 'Highest power is 4.' },
          { q: 'At most how many turning points?', type: 'num', a: 3, ex: '$4-1=3$.' },
          { q: 'The point $(0,0)$ is a…', type: 'mc', c: ['Relative maximum', 'Relative minimum', 'Global maximum'], a: 0, ex: 'Up then down around $x=0$. Not global, since the ends go higher.' },
          { q: 'What is the global minimum VALUE (the y-value)?', type: 'num', a: -1, ex: 'Lowest y-value is −1, at $x=\\pm1$.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Is it a polynomial?', tag: 'Degree & leading coefficient',
        problem: '$f(x)=7x^5-2x^3-9x+10$',
        steps: [
          { q: 'Is it a polynomial?', type: 'mc', c: ['Yes', 'No'], a: 0, ex: 'All powers are whole numbers.' },
          { q: 'Degree?', type: 'num', a: 5, ex: 'Highest power 5.' },
          { q: 'Possible number of zeros (at most)?', type: 'num', a: 5, ex: 'At most the degree.' },
          { q: 'Possible turning points (at most)?', type: 'num', a: 4, ex: '$5-1$.' },
        ],
      },
    ],
    independent: [
      { problem: '$f(x)=-8x+63$. At most how many turning points?', type: 'num', a: 0, tip: 'What is the degree?', h: ['Degree is 1.', 'Turning points ≤ n − 1.', '1 − 1 = 0'], steps: ['Degree 1', 'At most 0 turning points (it is a line)'], tag: 'Zeros & turning points' },
      { ctx: '$m(x)=-2x^4+6x^2-11$ has relative maximums at about $(-1.22,-6.5)$ and $(1.22,-6.5)$, and a relative minimum at $(0,-11)$.', problem: 'What is the global maximum value of $m$?', type: 'num', a: -6.5, tip: 'Negative leading coefficient, even degree: both ends go down.', h: ['Both ends go to −∞.', 'So the highest point is one of the relative maximums.', 'Read its y-value.'], steps: ['Ends go down', 'Highest point: $y=-6.5$'], tag: 'Extrema' },
    ],
    quiz: [
      { q: 'Degree of $2x^3+5x^6-x$?', type: 'num', a: 6, ex: 'Biggest power.', tag: 'Degree & leading coefficient' },
      { q: 'Leading coefficient of $4x^2-9x^5+1$?', type: 'num', a: -9, ex: 'Number with $x^5$.', tag: 'Degree & leading coefficient' },
      { q: 'Degree 6 → at most ___ turning points', type: 'num', a: 5, ex: '$6-1$.', tag: 'Zeros & turning points' },
      { q: 'Degree 3 → at most ___ zeros', type: 'num', a: 3, ex: 'At most $n$.', tag: 'Zeros & turning points' },
      { q: 'The highest point of the whole graph is the…', type: 'mc', c: ['Global maximum', 'Relative minimum', 'Leading term'], a: 0, ex: 'Global = whole graph.', tag: 'Extrema' },
      { q: 'True or false: $\\sqrt{x}+2$ is a polynomial.', type: 'tf', a: false, ex: '$\\sqrt x=x^{1/2}$, a fraction power.', tag: 'Degree & leading coefficient' },
      { q: 'TI-84 menu for max/min?', type: 'mc', c: ['2nd → TRACE (CALC)', 'STAT → CALC', 'MATH'], a: 0, ex: 'CALC has minimum and maximum.', tag: 'Extrema' },
      { q: 'A relative max is where the graph goes from…', type: 'mc', c: ['Increasing to decreasing', 'Decreasing to increasing'], a: 0, ex: 'Up then down.', tag: 'Extrema' },
    ],
  });

  /* ============================ 1.5 ============================ */
  S.push({
    id: '1.5',
    title: 'Polynomials, Complex Zeros & Even/Odd',
    blurb: 'Multiplicity, imaginary zeros, even and odd functions, and polynomial inequalities.',
    flag: 'Your notes list $1/x$ as an odd function example (written "x^1/x"). That is right: $1/x$ is odd. Your Imaginary Numbers notes are used in Lesson 2.',
    formulas: [
      ['Imaginary unit', 'i=\\sqrt{-1}'],
      ['Conjugate pairs', 'a+bi \\ \\text{and}\\ a-bi'],
      ['Degree', '\\text{sum of multiplicities}'],
      ['Even', 'f(-x)=f(x)'],
      ['Odd', 'f(-x)=-f(x)'],
    ],
    mistakes: [
      'Forgetting the conjugate: if $2+3i$ is a zero, so is $2-3i$.',
      'Counting a zero with multiplicity 3 only once when finding the degree.',
      'Mixing up cross and bounce: ODD multiplicity crosses, EVEN multiplicity touches (tangent).',
      'Writing $\\sqrt{-4}=-2$. It is $2i$.',
    ],
    lessons: [
      {
        t: 'Zeros and multiplicity',
        body: [
          ['p', 'From your notes: **multiplicity** is how many times a factor shows up.'],
          ['ex', '$f(x)=4(x+3)^2(x-1)$', ['$(x+3)^2$ → zero $x=-3$ with multiplicity 2.', '$(x-1)$ → zero $x=1$ with multiplicity 1.', 'Degree = sum of multiplicities = $2+1=3$.']],
          ['key', '**Odd** multiplicity: the graph **crosses** the x-axis.<br>**Even** multiplicity: the graph **touches and bounces** (tangent).'],
          ['graph', G([{ f: x => 0.3 * (x + 3) ** 2 * (x - 1), c: 1 }], { x: [-5, 2.5], y: [-6, 4], pts: [[-3, 0], [1, 0]], cap: '$x=-3$ (mult. 2) bounces · $x=1$ (mult. 1) crosses' })],
          ['warn', 'Set each factor equal to 0. $(x+3)=0$ gives $x=-3$, not $3$.'],
        ],
        check: [
          { q: '$g(x)=-2x(x-5)^3(x+1)^2$. What is the degree?', type: 'num', a: 6, ex: '$1+3+2=6$.', h: ['Add up the powers on each factor.', 'x has power 1, (x − 5) has 3, (x + 1) has 2.', '1 + 3 + 2'], tag: 'Multiplicity' },
          { q: 'In $g(x)=-2x(x-5)^3(x+1)^2$, what does the graph do at $x=-1$?', type: 'mc', c: ['Touches and bounces (tangent)', 'Crosses'], a: 0, ex: 'Multiplicity 2 is even.', tag: 'Multiplicity' },
        ],
      },
      {
        t: 'Imaginary and complex zeros',
        body: [
          ['p', 'From your notes: you get an imaginary number by square-rooting a negative.'],
          ['formula', 'i=\\sqrt{-1}\\qquad\\sqrt{-4}=2i', ''],
          ['ex', 'Your example: zeros of $(x^2+4)(x-1)$', ['$x-1=0$ gives $x=1$.', '$x^2+4=0$ → $x^2=-4$.', 'Square root both sides: $x=\\pm2i$. The ± matters!', 'Degree 3 → 3 zeros: $1$, $2i$, $-2i$.']],
          ['key', '**Conjugate rule:** complex zeros come in pairs. If $a+bi$ is a zero, then $a-bi$ is too.'],
          ['ex', 'Least possible degree with zeros $3$ (mult. 2), $3i$, $4-i$', ['$3$ counts 2.', '$3i$ brings $-3i$: counts 2.', '$4-i$ brings $4+i$: counts 2.', 'Total: $2+2+2=6$.']],
        ],
        check: [
          { q: 'A polynomial has the zero $-4+6i$. Which must also be a zero?', type: 'mc', c: ['$-4-6i$', '$4+6i$', '$4-6i$', '$6i$'], a: 0, ex: 'Flip only the sign of the $i$ part.', tag: 'Complex zeros' },
          { q: 'Solve $x^2+9=0$.', type: 'mc', c: ['$x=\\pm3i$', '$x=\\pm3$', '$x=-3$', '$x=3i$ only'], a: 0, ex: '$x^2=-9$, so $x=\\pm\\sqrt{-9}=\\pm3i$.', tag: 'Complex zeros' },
        ],
      },
      {
        t: 'Even and odd functions',
        body: [
          ['formula', 'f(-x)=f(x)', 'EVEN: symmetric over the y-axis'],
          ['formula', 'f(-x)=-f(x)', 'ODD: symmetric about the origin'],
          ['p', 'From your notes: even means plugging in $-x$ changes nothing. Odd means it flips every sign.'],
          ['ex', 'Test $f(x)=x^3-16x$', ['$f(-x)=(-x)^3-16(-x)=-x^3+16x$.', 'That is $-(x^3-16x)=-f(x)$.', 'So it is **odd**.']],
          ['ex', 'Test $g(x)=6x^2-5x-4$', ['$g(-x)=6x^2+5x-4$.', 'Not the same, and not all signs flipped.', '**Neither**.']],
          ['key', 'Shortcut: all even powers (constants count as even) → even. All odd powers, no constant → odd.'],
        ],
        check: [
          { q: '$c(x)=-x^4+16$ is…', type: 'mc', c: ['Even', 'Odd', 'Neither'], a: 0, ex: 'Powers 4 and 0 are both even.', tag: 'Even & odd' },
          { q: '$j(x)=x^3+4x$ is…', type: 'mc', c: ['Odd', 'Even', 'Neither'], a: 0, ex: 'Powers 3 and 1 are odd, no constant.', tag: 'Even & odd' },
        ],
      },
      {
        t: 'Polynomial inequalities',
        body: [
          ['p', 'To solve something like $2x(x-3)(x+2)>0$, use a **sign chart**.'],
          ['ex', 'Solve $2x(x-3)(x+2)>0$', ['Zeros: $x=-2, 0, 3$. Mark them on a number line.', 'Test $x=-3$: $2(-3)(-6)(-1)=-36$, negative.', 'Test $x=-1$: $2(-1)(-4)(1)=8$, positive.', 'Test $x=1$: $2(1)(-2)(3)=-12$, negative. Test $x=4$: $48$, positive.', '"> 0" wants positive: $(-2,0)\\cup(3,\\infty)$.']],
          ['key', 'Use ( ) for < or >. Use [ ] for ≤ or ≥ (the zeros count).'],
        ],
        check: [
          { q: 'Solve $(x-1)(x-4)<0$.', type: 'mc', c: ['$(1,4)$', '$(-\\infty,1)\\cup(4,\\infty)$', '$[1,4]$', '$(4,\\infty)$'], a: 0, ex: 'Test $x=2$: $(1)(-2)=-2<0$. Only the middle section is negative.', tag: 'Polynomial inequalities' },
        ],
      },
    ],
    guided: [
      {
        title: 'Full zero analysis', tag: 'Complex zeros',
        problem: '$t(x)=x^3(x^2+9)(x-2)$',
        steps: [
          { q: 'Degree? (add the powers: 3 + 2 + 1)', type: 'num', a: 6, ex: '$3+2+1=6$.' },
          { q: 'Real zero at $x=0$ has multiplicity…', type: 'num', a: 3, ex: 'From $x^3$.' },
          { q: 'At $x=0$ the graph…', type: 'mc', c: ['Crosses', 'Bounces'], a: 0, ex: '3 is odd → crosses.' },
          { q: 'Zeros from $x^2+9=0$:', type: 'mc', c: ['$\\pm3i$', '$\\pm3$', '$\\pm9i$', 'None'], a: 0, ex: '$x^2=-9$ → $x=\\pm3i$.' },
          { q: 'Count all zeros with multiplicity: $3+2+1=$', type: 'num', a: 6, ex: 'Matches the degree.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Least degree', tag: 'Complex zeros',
        problem: 'A polynomial has zeros $2$, $-3$ (multiplicity 2), and $1+4i$.',
        steps: [
          { q: 'Which other zero must exist?', type: 'mc', c: ['$1-4i$', '$-1+4i$', '$4i$'], a: 0, ex: 'The conjugate.' },
          { q: 'Least possible degree: $1+2+2=$', type: 'num', a: 5, ex: '2 counts 1, −3 counts 2, the complex pair counts 2.' },
        ],
      },
    ],
    independent: [
      { problem: 'Solve $-(x+1)(x-5)\\ge0$.', type: 'mc', c: ['$[-1,5]$', '$(-1,5)$', '$(-\\infty,-1]\\cup[5,\\infty)$', '$[5,\\infty)$'], a: 0, tip: 'The negative in front flips the signs.', h: ['Zeros: −1 and 5.', 'Test x = 0: −(1)(−5) = 5, positive.', '≥ 0 includes the zeros, so use [ ].'], steps: ['Zeros: $-1$, $5$', 'Middle is positive', '$[-1,5]$'], tag: 'Polynomial inequalities' },
      { problem: 'Is $f(x)=x^5-2x^3+x$ even, odd, or neither?', type: 'mc', c: ['Odd', 'Even', 'Neither'], a: 0, tip: 'Look at every power.', h: ['Powers: 5, 3, 1.', 'All odd, no constant.', 'Odd.'], steps: ['All powers odd', 'Odd'], tag: 'Even & odd' },
    ],
    quiz: [
      { q: '$i=$', type: 'mc', c: ['$\\sqrt{-1}$', '$-1$', '$\\sqrt1$'], a: 0, ex: 'From your notes.', tag: 'Complex zeros' },
      { q: '$\\sqrt{-16}=$', type: 'mc', c: ['$4i$', '$-4$', '$16i$'], a: 0, ex: '$\\sqrt{16}\\cdot i$.', tag: 'Complex zeros' },
      { q: 'Conjugate of $5-2i$?', type: 'mc', c: ['$5+2i$', '$-5-2i$', '$-5+2i$'], a: 0, ex: 'Flip the i part.', tag: 'Complex zeros' },
      { q: 'Even multiplicity: the graph…', type: 'mc', c: ['Bounces off the x-axis', 'Crosses'], a: 0, ex: 'Tangent.', tag: 'Multiplicity' },
      { q: 'Degree of $(x-2)^3(x+1)^4$?', type: 'num', a: 7, ex: '$3+4$.', tag: 'Multiplicity' },
      { q: 'Even functions are symmetric over the…', type: 'mc', c: ['y-axis', 'origin', 'x-axis'], a: 0, ex: '$f(-x)=f(x)$.', tag: 'Even & odd' },
      { q: '$f(x)=x^2+x$ is…', type: 'mc', c: ['Neither', 'Even', 'Odd'], a: 0, ex: 'Mixed even and odd powers.', tag: 'Even & odd' },
      { q: 'Solve $x(x-2)>0$.', type: 'mc', c: ['$(-\\infty,0)\\cup(2,\\infty)$', '$(0,2)$', '$[0,2]$'], a: 0, ex: 'Test $x=1$: negative in the middle, so the outsides are positive.', tag: 'Polynomial inequalities' },
    ],
  });


  /* ============================ 1.6 ============================ */
  const EB = (f, x = [-3, 3], y = [-8, 8]) => G([{ f, c: 1 }], { x, y, small: 1 });
  S.push({
    id: '1.6',
    title: 'Polynomial End Behavior',
    blurb: 'What a polynomial does at the far left and far right, written with limits.',
    flag: 'Your notes say 1.6 is a repeat of 1.4, so this section focuses on the end-behavior part with limit statements, matching your 1.6 worksheet.',
    formulas: [
      ['Right end', '\\lim_{x\\to\\infty}f(x)'],
      ['Left end', '\\lim_{x\\to-\\infty}f(x)'],
      ['Only the leading term matters', 'a x^n'],
    ],
    mistakes: [
      'Using the first term instead of the leading (highest power) term.',
      'Forgetting to multiply leading terms in factored form: $2x(x-1)(x+6)$ acts like $2x^3$.',
      'Mixing up left and right: left is $x\\to-\\infty$.',
    ],
    lessons: [
      {
        t: 'The leading term is the boss',
        body: [
          ['p', 'Far out on the left and right, only the **leading term** (highest power) matters. The rest are too small to change anything.'],
          ['formula', '\\lim_{x\\to\\infty}f(x)\\ \\text{and}\\ \\lim_{x\\to-\\infty}f(x)', 'Read: "as x goes to infinity, f(x) goes to…"'],
          ['key', 'Two questions decide everything:<br>1. Is the degree **even** or **odd**?<br>2. Is the leading coefficient **positive** or **negative**?'],
        ],
        check: [
          { q: '$\\lim_{x\\to-\\infty}f(x)$ describes…', type: 'mc', c: ['The far LEFT end', 'The far RIGHT end', 'The y-intercept'], a: 0, ex: '$x\\to-\\infty$ means going left.', tag: 'Polynomial end behavior' },
        ],
      },
      {
        t: 'The four cases',
        body: [
          ['table', [['', 'leading coef. +', 'leading coef. −'], ['even degree', 'both ends UP: $\\infty$, $\\infty$', 'both ends DOWN: $-\\infty$, $-\\infty$'], ['odd degree', 'left DOWN, right UP', 'left UP, right DOWN']]],
          ['graph', G([{ f: x => x * x, c: 1 }, { f: x => -x * x, c: 2 }], { x: [-3, 3], y: [-8, 8], cap: 'Blue $x^2$: both up. Pink $-x^2$: both down.' })],
          ['graph', G([{ f: x => x * x * x, c: 1 }, { f: x => -x * x * x, c: 2 }], { x: [-2.2, 2.2], y: [-8, 8], cap: 'Blue $x^3$: left down, right up. Pink $-x^3$: left up, right down.' })],
          ['ex', '$f(x)=-4x^3$', ['Odd degree, negative.', 'Left up: $\\lim_{x\\to-\\infty}f(x)=\\infty$.', 'Right down: $\\lim_{x\\to\\infty}f(x)=-\\infty$.']],
        ],
        check: [
          { q: '$g(x)=3x^6$. $\\lim_{x\\to-\\infty}g(x)=$', type: 'mc', c: ['$\\infty$', '$-\\infty$', '0'], a: 0, ex: 'Even and positive: both ends up.', tag: 'Polynomial end behavior' },
          { q: '$f(x)=-x^5+2x$. $\\lim_{x\\to\\infty}f(x)=$', type: 'mc', c: ['$-\\infty$', '$\\infty$', '0'], a: 0, ex: 'Odd, negative: right end goes down.', tag: 'Polynomial end behavior' },
        ],
      },
      {
        t: 'Messy forms',
        body: [
          ['ex', 'Out of order: $k(x)=8x^2+4-x^5$', ['Leading term is $-x^5$ (highest power).', 'Odd, negative: left up, right down.', '$\\lim_{x\\to-\\infty}k(x)=\\infty$, $\\lim_{x\\to\\infty}k(x)=-\\infty$.']],
          ['ex', 'Factored: $m(x)=2x(x-1)(x+6)$', ['Multiply just the $x$ parts: $2x\\cdot x\\cdot x=2x^3$.', 'Odd, positive: left down, right up.']],
          ['ex', 'Power of a factor: $y=3(x-1)^5$', ['Acts like $3x^5$.', 'Odd, positive: left down, right up.']],
        ],
        check: [
          { q: 'End behavior of $p(x)=-(x+2)^2(x-1)^2$?', type: 'mc', c: ['Both ends go to $-\\infty$', 'Both ends go to $\\infty$', 'Left up, right down'], a: 0, ex: 'Acts like $-x^4$: even and negative.', tag: 'Polynomial end behavior' },
        ],
      },
    ],
    guided: [
      {
        title: 'Write the limit statements', tag: 'Polynomial end behavior',
        problem: '$f(x)=6x^3-3x^4+x^2+8$',
        steps: [
          { q: 'Leading term?', type: 'mc', c: ['$-3x^4$', '$6x^3$', '$8$', '$x^2$'], a: 0, ex: 'Highest power is 4.' },
          { q: 'Degree is even and the coefficient is negative, so both ends go…', type: 'mc', c: ['Down', 'Up', 'Opposite ways'], a: 0, ex: 'Like an upside-down U.' },
          { q: '$\\lim_{x\\to\\infty}f(x)=$', type: 'mc', c: ['$-\\infty$', '$\\infty$'], a: 0, ex: 'Right end down.' },
          { q: '$\\lim_{x\\to-\\infty}f(x)=$', type: 'mc', c: ['$-\\infty$', '$\\infty$'], a: 0, ex: 'Left end down too.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Match the graph', tag: 'Polynomial end behavior',
        problem: '$f(x)=x^5-8x^4+9x^3+58x^2-164x+69$',
        steps: [
          { q: 'Leading term is $x^5$: odd degree, positive. So…', type: 'mc', c: ['Left down, right up', 'Left up, right down', 'Both up'], a: 0, ex: 'Like $x^3$.' },
          { q: 'Which graph could it be?', type: 'mc', g: true, c: ['A', 'B', 'C'], gopts: [EB(x => 0.3 * (x + 2) * (x - 0.5) * (x - 2) * (x * x + 1) - 1), EB(x => -0.3 * (x + 2) * (x - 0.5) * (x - 2) * (x * x + 1)), EB(x => 0.4 * (x * x - 4) * (x * x - 1))], a: 0, ex: 'A starts at the bottom left and ends at the top right.' },
        ],
      },
    ],
    independent: [
      { problem: 'End behavior of $y=-2(x+3)^3$?', type: 'mc', c: ['Left up, right down', 'Left down, right up', 'Both down'], a: 0, tip: 'What does it act like far away?', h: ['It acts like $-2x^3$.', 'Odd degree, negative coefficient.', 'Left end up, right end down.'], steps: ['Like $-2x^3$', '$\\lim_{x\\to-\\infty}=\\infty$, $\\lim_{x\\to\\infty}=-\\infty$'], tag: 'Polynomial end behavior' },
      { problem: '$f(x)=x^6+3x^5-4$. What is $\\lim_{x\\to-\\infty}f(x)$?', type: 'mc', c: ['$\\infty$', '$-\\infty$', '−4'], a: 0, tip: 'Even degree, positive.', h: ['Leading term $x^6$.', 'Even and positive: both ends up.', 'Left end → ∞.'], steps: ['Leading term $x^6$', 'Both ends up'], tag: 'Polynomial end behavior' },
    ],
    quiz: [
      { q: 'Even degree, positive leading coefficient: ends go…', type: 'mc', c: ['Both up', 'Both down', 'Left down, right up'], a: 0, ex: 'Like $x^2$.', tag: 'Polynomial end behavior' },
      { q: 'Odd degree, negative: right end goes…', type: 'mc', c: ['Down', 'Up'], a: 0, ex: 'Like $-x^3$.', tag: 'Polynomial end behavior' },
      { q: '$\\lim_{x\\to\\infty}(2x^3-100x^2)=$', type: 'mc', c: ['$\\infty$', '$-\\infty$', '2'], a: 0, ex: 'Leading term $2x^3$ wins.', tag: 'Polynomial end behavior' },
      { q: 'Leading term of $5-3x+x^4$?', type: 'mc', c: ['$x^4$', '$5$', '$-3x$'], a: 0, ex: 'Highest power.', tag: 'Polynomial end behavior' },
      { q: '$x(x-2)(x+3)$ acts like…', type: 'mc', c: ['$x^3$', '$x^2$', '$3x$'], a: 0, ex: '$x\\cdot x\\cdot x$.', tag: 'Polynomial end behavior' },
      { q: 'Which graph has both ends going down?', type: 'mc', g: true, c: ['A', 'B', 'C'], gopts: [EB(x => -x * x + 3), EB(x => x * x * x), EB(x => x * x - 3)], a: 0, ex: 'A is like $-x^2$.', tag: 'Polynomial end behavior' },
      { q: 'True or false: $f(x)=-4x^3$ has $\\lim_{x\\to-\\infty}f(x)=\\infty$.', type: 'tf', a: true, ex: 'Odd, negative: left end up.', tag: 'Polynomial end behavior' },
      { q: '$y=3(x-1)^5$: left end goes…', type: 'mc', c: ['Down ($-\\infty$)', 'Up ($\\infty$)'], a: 0, ex: 'Like $3x^5$.', tag: 'Polynomial end behavior' },
    ],
  });

  /* ============================ 1.7 ============================ */
  S.push({
    id: '1.7',
    title: 'Rational Functions & End Behavior',
    blurb: 'Fractions of polynomials, horizontal asymptotes, and limits at the ends.',
    formulas: [
      ['Rational function', '\\dfrac{p(x)}{q(x)}'],
      ['Top heavy', '\\text{no HA; acts like } \\dfrac{\\text{top lead}}{\\text{bottom lead}}'],
      ['Equal degrees', 'y=\\dfrac{\\text{top LC}}{\\text{bottom LC}}'],
      ['Bottom heavy', 'y=0'],
    ],
    mistakes: [
      'Comparing the FIRST terms instead of the highest powers.',
      'For equal degrees, dividing the powers instead of the numbers in front.',
      'Saying "no end behavior" for top heavy. There is no HA, but the ends still go to $\\pm\\infty$.',
    ],
    lessons: [
      {
        t: 'What is a rational function?',
        body: [
          ['p', 'From your notes: a **rational function** is one polynomial divided by another, like $f(x)=\\dfrac{x-2}{x+1}$.'],
          ['p', 'At the far ends, only the **leading terms** of the top and bottom matter.'],
          ['key', 'Compare the **degree of the top** with the **degree of the bottom**.'],
          ['ex', '$\\dfrac{3x^2+1}{x^2-4}$', ['Top degree 2, bottom degree 2.', 'Equal degrees.']],
        ],
        check: [
          { q: '$\\dfrac{5x+2}{x^3-1}$: compare the degrees.', type: 'mc', c: ['Bottom is bigger (bottom heavy)', 'Top is bigger', 'Equal'], a: 0, ex: 'Top 1, bottom 3.', tag: 'Horizontal asymptotes' },
        ],
      },
      {
        t: 'Horizontal asymptotes (3 cases)',
        body: [
          ['table', [['Case', 'Example', 'HA'], ['Bottom heavy', '$\\frac{2x+1}{x^2+3}$', '$y=0$'], ['Equal', '$\\frac{6x^2-1}{2x^2+5}$', '$y=\\frac62=3$'], ['Top heavy', '$\\frac{x^3+1}{x-2}$', 'none']]],
          ['p', '**Why?** For bottom heavy, the bottom grows way faster, so the fraction gets tiny (close to 0). For equal, the leading terms cancel down to a number.'],
          ['graph', G([{ f: x => (2 * x * x) / (x * x + 1), c: 1 }], { x: [-8, 8], y: [-1, 3], asym: 2, cap: '$\\frac{2x^2}{x^2+1}$ gets close to $y=2$ on both ends' })],
          ['warn', 'For equal degrees, divide the leading COEFFICIENTS (numbers), not the powers.'],
        ],
        check: [
          { q: 'HA of $\\dfrac{6x^2-1}{3x^2+x}$?', type: 'mc', c: ['$y=2$', '$y=0$', 'none', '$y=6$'], a: 0, ex: 'Equal degrees: $6\\div3=2$.', tag: 'Horizontal asymptotes' },
          { q: 'HA of $\\dfrac{x^4}{x^2+7}$?', type: 'mc', c: ['None', '$y=1$', '$y=0$'], a: 0, ex: 'Top heavy.', tag: 'Horizontal asymptotes' },
        ],
      },
      {
        t: 'Limit statements at the ends',
        body: [
          ['ex', 'Equal degrees: $f(x)=\\dfrac{4x-1}{2x+3}$', ['HA: $y=\\frac42=2$.', '$\\lim_{x\\to\\infty}f(x)=2$ and $\\lim_{x\\to-\\infty}f(x)=2$.']],
          ['ex', 'Top heavy: $g(x)=\\dfrac{-2x^4}{x+1}$', ['Divide leading terms: $\\frac{-2x^4}{x}=-2x^3$.', 'Acts like $-2x^3$: left up, right down.', '$\\lim_{x\\to-\\infty}g(x)=\\infty$, $\\lim_{x\\to\\infty}g(x)=-\\infty$.']],
          ['key', 'Top heavy: divide the leading terms and use polynomial end behavior from 1.6.'],
        ],
        check: [
          { q: '$\\lim_{x\\to\\infty}\\dfrac{x^3+2}{x-5}=$', type: 'mc', c: ['$\\infty$', '$-\\infty$', '1', '0'], a: 0, ex: 'Acts like $x^2$: both ends up.', tag: 'Rational limits' },
          { q: '$\\lim_{x\\to-\\infty}\\dfrac{7}{x^2+1}=$', type: 'num', a: 0, ex: 'Bottom heavy → 0.', tag: 'Rational limits' },
        ],
      },
    ],
    guided: [
      {
        title: 'Find the end behavior', tag: 'Rational limits',
        problem: '$f(x)=\\dfrac{3x^2-5x}{-x^2+4}$',
        steps: [
          { q: 'Degree of top and bottom?', type: 'mc', c: ['Both 2', 'Top 2, bottom 0', 'Top 1, bottom 2'], a: 0, ex: 'Both have $x^2$.' },
          { q: 'Leading coefficients: top 3, bottom −1. HA?', type: 'mc', c: ['$y=-3$', '$y=3$', '$y=0$'], a: 0, ex: '$3\\div(-1)=-3$.' },
          { q: '$\\lim_{x\\to\\infty}f(x)=$', type: 'num', a: -3, ex: 'Approaches the HA.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Top heavy', tag: 'Rational limits',
        problem: '$h(x)=\\dfrac{x^5-1}{x^2+x}$',
        steps: [
          { q: 'Divide leading terms: $\\frac{x^5}{x^2}=$', type: 'mc', c: ['$x^3$', '$x^7$', '$x^{2.5}$'], a: 0, ex: 'Subtract powers: $5-2=3$.' },
          { q: '$\\lim_{x\\to-\\infty}h(x)=$', type: 'mc', c: ['$-\\infty$', '$\\infty$', '0'], a: 0, ex: 'Like $x^3$: left end down.' },
        ],
      },
    ],
    independent: [
      { problem: 'Does $\\dfrac{2x^3+x}{5x^3-4}$ have a horizontal asymptote? If so, what?', type: 'mc', c: ['Yes, $y=\\frac25$', 'Yes, $y=0$', 'No', 'Yes, $y=2$'], a: 0, tip: 'Compare degrees.', h: ['Both degrees are 3.', 'Equal → divide leading coefficients.', '2 ÷ 5'], steps: ['Equal degrees', '$y=\\frac25$'], tag: 'Horizontal asymptotes' },
      { problem: 'Write $\\lim_{x\\to\\infty}\\dfrac{9x}{3x^2+1}$.', type: 'num', a: 0, tip: 'Bottom heavy.', h: ['Top degree 1, bottom 2.', 'Bottom heavy → HA y = 0.', 'The limit is 0.'], steps: ['Bottom heavy', 'Limit $=0$'], tag: 'Rational limits' },
    ],
    quiz: [
      { q: 'Bottom heavy → HA is…', type: 'mc', c: ['$y=0$', 'none', '$y=1$'], a: 0, ex: 'Your notes.', tag: 'Horizontal asymptotes' },
      { q: 'Top heavy → HA is…', type: 'mc', c: ['None', '$y=0$', 'Ratio of LCs'], a: 0, ex: 'Your notes.', tag: 'Horizontal asymptotes' },
      { q: 'HA of $\\dfrac{8x^2}{4x^2-1}$?', type: 'num', a: 2, ex: '$8\\div4$.', tag: 'Horizontal asymptotes' },
      { q: 'HA of $\\dfrac{x+1}{x^2}$?', type: 'num', a: 0, ex: 'Bottom heavy.', tag: 'Horizontal asymptotes' },
      { q: '$\\lim_{x\\to\\infty}\\dfrac{-x^2+3}{2x^2}=$', type: 'num', a: -0.5, ex: '$-1\\div2$.', tag: 'Rational limits' },
      { q: '$\\dfrac{x^2}{x+1}$ acts like ___ at the ends', type: 'mc', c: ['$x$', '$x^2$', '1'], a: 0, ex: '$x^2\\div x=x$.', tag: 'Rational limits' },
      { q: 'True or false: a rational function is a polynomial divided by a polynomial.', type: 'tf', a: true, ex: 'Yes.', tag: 'Horizontal asymptotes' },
      { q: '$\\lim_{x\\to-\\infty}\\dfrac{x^3}{x+4}=$', type: 'mc', c: ['$\\infty$', '$-\\infty$', '0'], a: 0, ex: 'Like $x^2$: both ends up.', tag: 'Rational limits' },
    ],
  });

  /* ============================ 1.8 ============================ */
  S.push({
    id: '1.8',
    title: 'Rational Zeros & Inequalities',
    blurb: 'Where a rational function equals zero, and solving rational inequalities.',
    formulas: [
      ['Zeros', '\\text{top} = 0 \\ (\\text{after cancelling})'],
      ['Undefined', '\\text{bottom} = 0'],
      ['Critical values', '\\text{zeros of top and bottom}'],
    ],
    mistakes: [
      'Counting a cancelled factor as a zero. If it cancels, it is a hole, not a zero.',
      'Using [ ] on a value that makes the bottom 0. Those are NEVER included.',
      'Forgetting to move everything to one side so it is compared to 0.',
    ],
    lessons: [
      {
        t: 'Zeros of a rational function',
        body: [
          ['p', 'Steps from your notes:'],
          ['key', '1. Factor.<br>2. Simplify (cancel matching factors = holes).<br>3. Set the TOP factors equal to 0 and solve.'],
          ['ex', '$f(x)=\\dfrac{x^2+x-6}{x+5}$', ['Factor the top: $(x+3)(x-2)$.', 'Nothing cancels.', 'Zeros: $x=-3$ and $x=2$.']],
          ['ex', '$g(x)=\\dfrac{x^2-4}{x-2}$', ['Factor: $\\dfrac{(x-2)(x+2)}{x-2}$.', '$(x-2)$ cancels → hole at $x=2$.', 'Left with $x+2$. Zero: $x=-2$ only.']],
          ['warn', 'A fraction is 0 only when its TOP is 0.'],
        ],
        check: [
          { q: 'Zeros of $\\dfrac{(x-5)(x+1)}{x+4}$?', type: 'mc', c: ['$5$ and $-1$', '$-4$', '$-5$ and $1$', '$5,-1,-4$'], a: 0, ex: 'Top factors: $x=5$, $x=-1$.', tag: 'Rational zeros' },
          { q: 'Zeros of $\\dfrac{(x-3)(x+2)}{x-3}$?', type: 'mc', c: ['$-2$ only', '$3$ and $-2$', '$3$ only'], a: 0, ex: '$x-3$ cancels (hole), so only $x=-2$.', tag: 'Rational zeros' },
        ],
      },
      {
        t: 'Solving rational inequalities',
        body: [
          ['p', 'Steps from your notes:'],
          ['key', '1. Get 0 on one side.<br>2. Factor.<br>3. Critical values: top = 0 (zeros) and bottom = 0 (undefined).<br>4. Mark them on a number line.<br>5. Test a number in each section: + or −.<br>6. Pick the sections that match the symbol.'],
          ['ex', 'Solve $\\dfrac{x-3}{x+1}\\ge0$', ['Critical values: $x=3$ (top), $x=-1$ (bottom).', 'Test $x=-2$: $\\frac{-5}{-1}=5$, positive.', 'Test $x=0$: $\\frac{-3}{1}=-3$, negative. Test $x=4$: $\\frac15$, positive.', '$\\ge0$ wants positive (or 0): $(-\\infty,-1)\\cup[3,\\infty)$.', '$-1$ gets ( ) because it makes the bottom 0. $3$ gets [ ] because ≥ allows 0.']],
          ['warn', 'Bottom zeros always get parentheses, even with ≤ or ≥.'],
        ],
        check: [
          { q: 'Solve $\\dfrac{x+2}{x-4}<0$.', type: 'mc', c: ['$(-2,4)$', '$[-2,4)$', '$(-\\infty,-2)\\cup(4,\\infty)$', '$(-2,4]$'], a: 0, ex: 'Test $x=0$: $\\frac{2}{-4}<0$. Only the middle. Strict < means ( ).', tag: 'Rational inequalities' },
        ],
      },
    ],
    guided: [
      {
        title: 'Sign chart', tag: 'Rational inequalities',
        problem: 'Solve $\\dfrac{(x-1)(x+3)}{x-2}\\le0$.',
        steps: [
          { q: 'Critical values from the TOP:', type: 'mc', c: ['$1$ and $-3$', '$2$', '$-1$ and $3$'], a: 0, ex: 'Set each top factor to 0.' },
          { q: 'Critical value from the BOTTOM:', type: 'num', a: 2, ex: '$x-2=0$.' },
          { q: 'Test $x=-4$: $\\frac{(-5)(-1)}{-6}$ is…', type: 'mc', c: ['Negative', 'Positive'], a: 0, ex: '$5\\div(-6)<0$.' },
          { q: 'Test $x=0$: $\\frac{(-1)(3)}{-2}$ is…', type: 'mc', c: ['Positive', 'Negative'], a: 0, ex: '$-3\\div-2=1.5$.' },
          { q: 'Test $x=1.5$: $\\frac{(0.5)(4.5)}{-0.5}$ is…', type: 'mc', c: ['Negative', 'Positive'], a: 0, ex: '$2.25\\div(-0.5)=-4.5$.' },
          { q: 'Test $x=3$ gives positive. Answer for $\\le0$:', type: 'mc', c: ['$(-\\infty,-3]\\cup[1,2)$', '$[-3,1]\\cup(2,\\infty)$', '$(-\\infty,-3)\\cup(1,2)$'], a: 0, ex: 'Negative sections, include the top zeros, never include 2.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Zeros after cancelling', tag: 'Rational zeros',
        problem: '$f(x)=\\dfrac{x^2-x-12}{x^2-16}$',
        steps: [
          { q: 'Factor the top:', type: 'mc', c: ['$(x-4)(x+3)$', '$(x+4)(x-3)$', '$(x-6)(x+2)$'], a: 0, ex: '$-4\\cdot3=-12$, $-4+3=-1$.' },
          { q: 'Factor the bottom:', type: 'mc', c: ['$(x-4)(x+4)$', '$(x-16)(x+1)$'], a: 0, ex: 'Difference of squares.' },
          { q: 'Which factor cancels?', type: 'mc', c: ['$x-4$', '$x+3$', '$x+4$'], a: 0, ex: 'It is on top and bottom.' },
          { q: 'So the only zero is…', type: 'num', a: -3, ex: 'From $x+3$.' },
        ],
      },
    ],
    independent: [
      { problem: 'Zeros of $\\dfrac{2x^2-8}{x+1}$?', type: 'mc', c: ['$\\pm2$', '$-1$', '$\\pm4$', '$2$ only'], a: 0, tip: 'Factor out the 2 first.', h: ['$2x^2-8=2(x^2-4)$', '$=2(x-2)(x+2)$', 'Set top factors to 0.'], steps: ['$2(x-2)(x+2)$', 'Zeros $x=\\pm2$'], tag: 'Rational zeros' },
      { problem: 'Solve $\\dfrac{x}{x+5}>0$.', type: 'mc', c: ['$(-\\infty,-5)\\cup(0,\\infty)$', '$(-5,0)$', '$[-5,0]$'], a: 0, tip: 'Critical values are 0 and −5.', h: ['Test $x=-6$: $\\frac{-6}{-1}=6>0$.', 'Test $x=-1$: $\\frac{-1}{4}<0$.', 'Test $x=1$: positive.'], steps: ['Positive on the outsides', '$(-\\infty,-5)\\cup(0,\\infty)$'], tag: 'Rational inequalities' },
    ],
    quiz: [
      { q: 'A rational function is 0 when…', type: 'mc', c: ['Its top is 0', 'Its bottom is 0', 'x is 0'], a: 0, ex: 'Only the top.', tag: 'Rational zeros' },
      { q: 'A bottom zero in an inequality always gets…', type: 'mc', c: ['( )', '[ ]'], a: 0, ex: 'It is undefined there.', tag: 'Rational inequalities' },
      { q: 'Zero of $\\dfrac{x-7}{x+2}$?', type: 'num', a: 7, ex: 'Top = 0.', tag: 'Rational zeros' },
      { q: 'Zeros of $\\dfrac{x(x-1)}{x}$?', type: 'mc', c: ['$1$ only', '$0$ and $1$', '$0$ only'], a: 0, ex: '$x$ cancels (hole at 0).', tag: 'Rational zeros' },
      { q: 'First step for a rational inequality?', type: 'mc', c: ['Get 0 on one side', 'Multiply both sides by the bottom', 'Graph it'], a: 0, ex: 'Your notes, step 1.', tag: 'Rational inequalities' },
      { q: 'Solve $\\dfrac{1}{x-3}>0$.', type: 'mc', c: ['$(3,\\infty)$', '$(-\\infty,3)$', '$[3,\\infty)$'], a: 0, ex: 'Positive when $x-3>0$.', tag: 'Rational inequalities' },
      { q: 'True or false: $x=-2$ makes $\\dfrac{x+2}{x-1}$ equal to 0.', type: 'tf', a: true, ex: 'The top is 0 and the bottom is not.', tag: 'Rational zeros' },
      { q: '$\\dfrac{x-1}{x+4}\\le0$ includes which endpoint?', type: 'mc', c: ['$1$', '$-4$', 'both'], a: 0, ex: '1 makes it 0 (allowed). −4 makes it undefined.', tag: 'Rational inequalities' },
    ],
  });

  /* ============================ 1.9 ============================ */
  const HV = G([{ f: x => (x - 1) / (x + 2), c: 1 }], { x: [-7, 4], y: [-6, 8], vas: [-2], holes: [[-3, 4]], asym: 1, cap: '$\\frac{(x-1)(x+3)}{(x+2)(x+3)}$: hole at $(-3,4)$, VA $x=-2$' });
  S.push({
    id: '1.9',
    title: 'Vertical Asymptotes, Holes & Domain (1.9–1.10)',
    blurb: 'Where a rational function breaks: holes, vertical asymptotes, and writing the domain.',
    formulas: [
      ['Hole', '\\text{factor cancels from top and bottom}'],
      ['Vertical asymptote', '\\text{bottom}=0 \\ \\text{after cancelling}'],
      ['Domain', '(-\\infty,a)\\cup(a,\\infty)\\ \\text{skipping every hole and VA}'],
    ],
    mistakes: [
      'Calling a cancelled factor a vertical asymptote. Cancelled → hole.',
      'Forgetting holes in the domain. Holes are still NOT in the domain.',
      'Writing the domain out of order. Go left to right, smallest number first.',
    ],
    lessons: [
      {
        t: 'Holes vs. vertical asymptotes',
        body: [
          ['p', 'Factor the top and bottom first.'],
          ['key', '**Hole:** a factor cancels (on top AND bottom). Just one missing point.<br>**Vertical asymptote (VA):** a factor left in the bottom after cancelling. The graph shoots up or down.'],
          ['graph', HV],
          ['ex', 'Your example: $\\dfrac{(x-1)(x+3)}{(x+2)(x+3)}$', ['$(x+3)$ cancels → **hole** at $x=-3$.', '$(x+2)$ stays in the bottom → **VA** at $x=-2$.', 'Hole’s y-value: plug $-3$ into what is left, $\\frac{x-1}{x+2}=\\frac{-4}{-1}=4$. Hole at $(-3,4)$.']],
          ['warn', 'Find the hole’s y-value using the SIMPLIFIED function.'],
        ],
        check: [
          { q: '$\\dfrac{(x+1)(x-4)}{(x-4)(x-2)}$: where is the hole?', type: 'mc', c: ['$x=4$', '$x=2$', '$x=-1$'], a: 0, ex: '$x-4$ cancels.', tag: 'Holes & VAs' },
          { q: 'Same function $\\dfrac{(x+1)(x-4)}{(x-4)(x-2)}$: where is the VA?', type: 'mc', c: ['$x=2$', '$x=4$', '$x=-1$'], a: 0, ex: '$x-2$ stays in the bottom.', tag: 'Holes & VAs' },
        ],
      },
      {
        t: 'Writing the domain',
        body: [
          ['p', 'From your notes: the domain starts at $-\\infty$ and ends at $\\infty$, and skips every hole and VA. Join the pieces with $\\cup$ (union).'],
          ['ex', 'Your example: hole at $x=-3$, VA at $x=-2$', ['Go left to right: $-3$ comes first.', '$(-\\infty,-3)\\cup(-3,-2)\\cup(-2,\\infty)$.', 'Parentheses only, because the graph never reaches those x-values.']],
        ],
        check: [
          { q: 'Domain of $\\dfrac{x}{(x-5)(x+1)}$?', type: 'mc', c: ['$(-\\infty,-1)\\cup(-1,5)\\cup(5,\\infty)$', '$(-\\infty,5)\\cup(5,\\infty)$', '$[-1,5]$'], a: 0, ex: 'Skip $-1$ and $5$, left to right.', tag: 'Domain' },
        ],
      },
      {
        t: 'Limits near a vertical asymptote',
        body: [
          ['p', 'Near a VA the graph goes to $\\infty$ or $-\\infty$. Check the sign just to the left and just to the right.'],
          ['ex', '$f(x)=\\dfrac{1}{x-3}$ near $x=3$', ['Just left ($x=2.9$): $\\frac{1}{-0.1}=-10$, negative.', '$\\lim_{x\\to3^-}f(x)=-\\infty$.', 'Just right ($x=3.1$): $\\frac{1}{0.1}=10$, positive.', '$\\lim_{x\\to3^+}f(x)=\\infty$.']],
          ['ex', '$g(x)=\\dfrac{x+1}{(x-3)^2}$ near $x=3$', ['A square on the bottom is always positive.', 'The top near 3 is about 4, positive.', 'Both sides go to $\\infty$.']],
          ['key', '$x\\to3^-$ means from the LEFT (a little less than 3). $x\\to3^+$ means from the RIGHT.'],
        ],
        check: [
          { q: '$\\lim_{x\\to2^+}\\dfrac{5}{x-2}=$', type: 'mc', c: ['$\\infty$', '$-\\infty$', '0'], a: 0, ex: 'Just right of 2, the bottom is a tiny positive.', tag: 'Limits at a VA' },
        ],
      },
      {
        t: 'Build a function from clues',
        body: [
          ['p', 'Work backwards: each clue tells you a factor.'],
          ['key', 'Hole at $a$: put $(x-a)$ on top AND bottom.<br>VA at $b$: put $(x-b)$ on the bottom only.<br>Zero at $c$: put $(x-c)$ on top only.'],
          ['ex', 'Hole at $x=2$, VA at $x=-1$ and $x=4$', ['Hole: $(x-2)$ top and bottom.', 'VAs: $(x+1)(x-4)$ on the bottom.', '$f(x)=\\dfrac{x-2}{(x-2)(x+1)(x-4)}$.']],
        ],
        check: [
          { q: 'Which has a hole at $x=1$ and a VA at $x=-3$?', type: 'mc', c: ['$\\dfrac{x-1}{(x-1)(x+3)}$', '$\\dfrac{x+1}{(x+1)(x-3)}$', '$\\dfrac{x-1}{x+3}$', '$\\dfrac{x+3}{(x-1)(x+3)}$'], a: 0, ex: '$(x-1)$ cancels, $(x+3)$ stays on the bottom.', tag: 'Holes & VAs' },
        ],
      },
    ],
    guided: [
      {
        title: 'Full breakdown', tag: 'Holes & VAs',
        problem: '$f(x)=\\dfrac{x^2-x-6}{x^2-4}$',
        steps: [
          { q: 'Factor the top:', type: 'mc', c: ['$(x-3)(x+2)$', '$(x+3)(x-2)$', '$(x-6)(x+1)$'], a: 0, ex: '$-3\\cdot2=-6$ and $-3+2=-1$.' },
          { q: 'Factor the bottom:', type: 'mc', c: ['$(x-2)(x+2)$', '$(x-4)(x+1)$'], a: 0, ex: 'Difference of squares.' },
          { q: 'Hole at $x=$', type: 'num', a: -2, ex: '$(x+2)$ cancels.' },
          { q: 'Simplified: $\\frac{x-3}{x-2}$. The hole’s y-value is $\\frac{-2-3}{-2-2}=$ (fraction OK)', type: 'num', a: 1.25, ex: '$\\frac{-5}{-4}=\\frac54$.' },
          { q: 'Vertical asymptote at $x=$', type: 'num', a: 2, ex: '$(x-2)$ is left in the bottom.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Domain from the graph', tag: 'Domain',
        problem: 'The graph has a hole at $(-3,4)$ and a VA at $x=-2$.',
        graph: HV,
        steps: [
          { q: 'Which x-values are NOT in the domain?', type: 'mc', c: ['$-3$ and $-2$', 'only $-2$', '$4$ and $1$'], a: 0, ex: 'Both the hole and the VA are missing.' },
          { q: 'Domain:', type: 'mc', c: ['$(-\\infty,-3)\\cup(-3,-2)\\cup(-2,\\infty)$', '$(-\\infty,-2)\\cup(-2,\\infty)$', '$(-\\infty,-3]\\cup[-2,\\infty)$'], a: 0, ex: 'Skip both, use parentheses.' },
        ],
      },
    ],
    independent: [
      { problem: 'How many vertical asymptotes and holes does $\\dfrac{(x-1)(x+5)}{x(x-1)(x+2)}$ have?', type: 'mc', c: ['2 VAs, 1 hole', '3 VAs, 0 holes', '1 VA, 2 holes', '2 VAs, 0 holes'], a: 0, tip: 'Cancel first.', h: ['$(x-1)$ cancels → 1 hole.', 'Left in the bottom: $x$ and $(x+2)$.', '2 VAs.'], steps: ['Hole at $x=1$', 'VAs at $x=0$ and $x=-2$'], tag: 'Holes & VAs' },
      { problem: '$\\lim_{x\\to4^-}\\dfrac{2}{x-4}=$', type: 'mc', c: ['$-\\infty$', '$\\infty$', '0'], a: 0, tip: 'Try $x=3.9$.', h: ['$x=3.9$ makes the bottom $-0.1$.', '$2\\div(-0.1)=-20$', 'Negative and growing → $-\\infty$'], steps: ['Bottom is a tiny negative', '$-\\infty$'], tag: 'Limits at a VA' },
    ],
    quiz: [
      { q: 'A factor that cancels makes a…', type: 'mc', c: ['Hole', 'Vertical asymptote', 'Zero'], a: 0, ex: 'Your notes.', tag: 'Holes & VAs' },
      { q: 'VA of $\\dfrac{3}{x+7}$?', type: 'mc', c: ['$x=-7$', '$x=7$', '$y=3$'], a: 0, ex: 'Bottom = 0.', tag: 'Holes & VAs' },
      { q: 'Are holes in the domain?', type: 'mc', c: ['No', 'Yes'], a: 0, ex: 'The function is undefined there.', tag: 'Domain' },
      { q: 'Domain of $\\dfrac{1}{x-6}$?', type: 'mc', c: ['$(-\\infty,6)\\cup(6,\\infty)$', '$(6,\\infty)$', 'all reals'], a: 0, ex: 'Skip 6.', tag: 'Domain' },
      { q: 'Hole of $\\dfrac{x(x+2)}{x+2}$ is at $x=$', type: 'num', a: -2, ex: '$(x+2)$ cancels.', tag: 'Holes & VAs' },
      { q: 'y-value of that hole ($\\dfrac{x(x+2)}{x+2}$ at $x=-2$)?', type: 'num', a: -2, ex: 'Simplified is $x$, so $y=-2$.', tag: 'Holes & VAs' },
      { q: '$\\lim_{x\\to1}\\dfrac{1}{(x-1)^2}=$', type: 'mc', c: ['$\\infty$', '$-\\infty$', '0'], a: 0, ex: 'Squared bottom is always positive.', tag: 'Limits at a VA' },
      { q: '$x\\to5^+$ means coming from…', type: 'mc', c: ['The right', 'The left'], a: 0, ex: 'Numbers a bit bigger than 5.', tag: 'Limits at a VA' },
    ],
  });

  /* ============================ 1.11 ============================ */
  S.push({
    id: '1.11',
    title: 'Equivalent Forms: Division & Binomials',
    blurb: 'Slant asymptotes from long division, and expanding with the binomial theorem.',
    flag: 'Your 1.11 notes had the headings but no content for Binomial Theorem, so it is taught from your binomial worksheet.',
    formulas: [
      ['Slant asymptote', '\\text{top degree} = \\text{bottom degree} + 1'],
      ['Find it', '\\text{divide, ignore the remainder}'],
      ['Binomial term', '\\binom{n}{k}a^{\\,n-k}b^{\\,k}'],
      ['Pascal row 4', '1\\ \\ 4\\ \\ 6\\ \\ 4\\ \\ 1'],
    ],
    mistakes: [
      'Keeping the remainder in the slant asymptote. Ignore it.',
      'Forgetting to raise the number too: $(2x)^2=4x^2$, not $2x^2$.',
      'Losing the minus sign: $(x-1)^3$ has alternating signs.',
    ],
    lessons: [
      {
        t: 'Slant asymptotes',
        body: [
          ['p', 'From your notes: a **slant (oblique) asymptote** happens when the top degree is exactly **1 more** than the bottom.'],
          ['key', 'Divide the top by the bottom. The answer (ignore the remainder) is the slant asymptote $y=mx+b$.'],
          ['ex', '$f(x)=\\dfrac{x^2-3x+2}{x-3}$', ['How many times does $x$ go into $x^2$? $x$ times. $x(x-3)=x^2-3x$.', 'Subtract: $(x^2-3x+2)-(x^2-3x)=2$. Remainder 2.', 'Slant asymptote: $y=x$.']],
          ['ex', '$g(x)=\\dfrac{x^2+5x+7}{x+2}$', ['$x(x+2)=x^2+2x$. Subtract: $3x+7$.', '$3(x+2)=3x+6$. Subtract: remainder 1.', 'Quotient $x+3$. Slant asymptote: $y=x+3$.']],
          ['graph', G([{ f: x => (x * x + 5 * x + 7) / (x + 2), c: 1 }, { f: x => x + 3, c: 3 }], { x: [-8, 5], y: [-8, 10], vas: [-2], cap: 'The curve hugs the gold line $y=x+3$ at the ends' })],
        ],
        check: [
          { q: 'Slant asymptote of $\\dfrac{x^2+4x+1}{x+1}$?', type: 'mc', c: ['$y=x+3$', '$y=x+4$', '$y=x$', 'none'], a: 0, ex: '$x(x+1)=x^2+x$, left $3x+1$. $3(x+1)=3x+3$, remainder $-2$. Quotient $x+3$.', tag: 'Slant asymptotes' },
          { q: 'Does $\\dfrac{x^3+1}{x-1}$ have a slant asymptote?', type: 'mc', c: ['No: top is 2 more than the bottom', 'Yes'], a: 0, ex: 'It must be exactly 1 more.', tag: 'Slant asymptotes' },
        ],
      },
      {
        t: 'Pascal’s triangle',
        body: [
          ['p', 'Expanding $(a+b)^n$ by hand is slow. Pascal’s triangle gives the numbers (coefficients) fast.'],
          ['table', [['n = 0', '1'], ['n = 1', '1  1'], ['n = 2', '1  2  1'], ['n = 3', '1  3  3  1'], ['n = 4', '1  4  6  4  1']]],
          ['p', 'Each number is the sum of the two above it.'],
          ['ex', 'Expand $(x+2)^3$', ['Row 3: 1, 3, 3, 1.', 'Powers of $x$ go down: $x^3,x^2,x,1$. Powers of 2 go up: $1,2,4,8$.', '$1x^3+3(2)x^2+3(4)x+1(8)$', '$=x^3+6x^2+12x+8$.']],
        ],
        check: [
          { q: 'Row 4 of Pascal’s triangle?', type: 'mc', c: ['1 4 6 4 1', '1 3 3 1', '1 4 4 1', '1 5 10 10 5 1'], a: 0, ex: 'Add neighbors in row 3.', tag: 'Binomial theorem' },
        ],
      },
      {
        t: 'Finding one term',
        body: [
          ['formula', '\\binom{n}{k}a^{\\,n-k}b^{\\,k}', 'The term with $b^k$ in $(a+b)^n$'],
          ['ex', 'Coefficient of $x^2$ in $(2x-1)^4$', ['$a=2x$, $b=-1$, $n=4$. We need $a^2$, so $k=2$.', '$\\binom42=6$.', '$6\\cdot(2x)^2\\cdot(-1)^2=6\\cdot4x^2\\cdot1=24x^2$.', 'Coefficient: 24.']],
          ['warn', 'Put the WHOLE first part in parentheses before squaring: $(2x)^2=4x^2$.'],
        ],
        check: [
          { q: 'Coefficient of $x^2$ in $(x+3)^4$?', type: 'num', a: 54, ex: '$\\binom42x^2\\cdot3^2=6\\cdot9=54$.', tag: 'Binomial theorem' },
        ],
      },
      {
        t: 'Putting a rational function together',
        body: [
          ['p', 'Your slant-asymptote worksheet asks for everything at once. Do it in this order:'],
          ['ex', '$f(x)=\\dfrac{x^2-x-6}{x^2-4}$', ['Factor: $\\dfrac{(x-3)(x+2)}{(x-2)(x+2)}$.', 'Hole: $x=-2$ (y-value $\\frac{-5}{-4}=\\frac54$).', 'VA: $x=2$. Zero: $x=3$.', 'Domain: $(-\\infty,-2)\\cup(-2,2)\\cup(2,\\infty)$.', 'Degrees equal → HA $y=1$, no slant.']],
        ],
        check: [
          { q: '$f(x)=\\dfrac{x^2+6x+8}{x^2+4x+4}=\\dfrac{(x+2)(x+4)}{(x+2)^2}$. Is there a hole at $x=-2$?', type: 'mc', c: ['No: one $(x+2)$ is still on the bottom, so it is a VA', 'Yes'], a: 0, ex: 'After cancelling one copy, $(x+2)$ is still in the bottom.', tag: 'Slant asymptotes' },
        ],
      },
    ],
    guided: [
      {
        title: 'Long division', tag: 'Slant asymptotes',
        problem: 'Find the slant asymptote of $f(x)=\\dfrac{2x^2+3x-1}{x+2}$.',
        steps: [
          { q: 'Top degree 2, bottom degree 1. Slant asymptote?', type: 'mc', c: ['Yes', 'No'], a: 0, ex: 'Exactly 1 more.' },
          { q: '$2x^2\\div x=$', type: 'mc', c: ['$2x$', '$x$', '$2x^2$'], a: 0, ex: 'First part of the answer.' },
          { q: '$2x(x+2)=2x^2+4x$. Subtract from $2x^2+3x-1$:', type: 'mc', c: ['$-x-1$', '$7x-1$', '$-x+1$'], a: 0, ex: '$3x-4x=-x$.' },
          { q: '$-x\\div x=-1$. Full quotient:', type: 'mc', c: ['$2x-1$', '$2x+1$', '$2x-3$'], a: 0, ex: '$-1(x+2)=-x-2$; remainder $1$.' },
          { q: 'Slant asymptote:', type: 'mc', c: ['$y=2x-1$', '$y=2x$', '$y=1$'], a: 0, ex: 'Ignore the remainder.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Expand a binomial', tag: 'Binomial theorem',
        problem: 'Expand $(x-1)^3$.',
        steps: [
          { q: 'Pascal row 3:', type: 'mc', c: ['1 3 3 1', '1 2 1', '1 4 6 4 1'], a: 0, ex: 'n = 3.' },
          { q: 'Powers of $(-1)$: $1,-1,1,-1$. So the signs…', type: 'mc', c: ['Alternate: + − + −', 'Are all +', 'Are all −'], a: 0, ex: 'Odd powers of −1 are negative.' },
          { q: '$(x-1)^3=$', type: 'mc', c: ['$x^3-3x^2+3x-1$', '$x^3+3x^2+3x+1$', '$x^3-1$', '$x^3-3x^2-3x-1$'], a: 0, ex: '1, 3, 3, 1 with alternating signs.' },
        ],
      },
    ],
    independent: [
      { problem: 'Coefficient of $x^3$ in $(x+2)^5$?', type: 'num', a: 40, tip: 'Pascal row 5: 1 5 10 10 5 1.', h: ['$x^3$ means the 2 goes to the power 2.', '$\\binom52=10$.', '$10\\cdot2^2$'], steps: ['$\\binom52x^3\\cdot2^2$', '$10\\cdot4=40$'], tag: 'Binomial theorem' },
      { problem: 'Slant asymptote of $\\dfrac{x^2-1}{x+2}$?', type: 'mc', c: ['$y=x-2$', '$y=x+2$', '$y=x$', '$y=x-1$'], a: 0, tip: 'Divide.', h: ['$x(x+2)=x^2+2x$.', 'Left: $-2x-1$.', '$-2(x+2)=-2x-4$, remainder 3.'], steps: ['Quotient $x-2$', '$y=x-2$'], tag: 'Slant asymptotes' },
    ],
    quiz: [
      { q: 'Slant asymptote happens when top degree is…', type: 'mc', c: ['Exactly 1 more than bottom', 'Equal to bottom', 'Less than bottom'], a: 0, ex: 'Your notes.', tag: 'Slant asymptotes' },
      { q: 'To find the slant asymptote you…', type: 'mc', c: ['Divide and ignore the remainder', 'Set the bottom to 0', 'Divide the leading coefficients'], a: 0, ex: 'Your notes.', tag: 'Slant asymptotes' },
      { q: 'Slant asymptote of $\\dfrac{x^2+x}{x-1}$?', type: 'mc', c: ['$y=x+2$', '$y=x$', '$y=x+1$'], a: 0, ex: '$x(x-1)=x^2-x$; left $2x$; $2(x-1)$; remainder 2.', tag: 'Slant asymptotes' },
      { q: 'Row 3 of Pascal’s triangle?', type: 'mc', c: ['1 3 3 1', '1 2 1', '1 3 1'], a: 0, ex: 'Each number is the sum of the two above it: 1, 1+2, 2+1, 1.', tag: 'Binomial theorem' },
      { q: '$(x+1)^2=$', type: 'mc', c: ['$x^2+2x+1$', '$x^2+1$', '$x^2+x+1$'], a: 0, ex: 'Row 2: 1 2 1.', tag: 'Binomial theorem' },
      { q: 'Constant term of $(x+2)^3$?', type: 'num', a: 8, ex: '$2^3$.', tag: 'Binomial theorem' },
      { q: '$\\binom42=$', type: 'num', a: 6, ex: 'Middle of row 4.', tag: 'Binomial theorem' },
      { q: 'True or false: $(2x)^2=2x^2$.', type: 'tf', a: false, ex: '$(2x)^2=4x^2$.', tag: 'Binomial theorem' },
    ],
  });

  /* ============================ 1.12 ============================ */
  const FT = T([['x', '−2', '−1', '0', '1', '2', '3', '4'], ['f(x)', '4', '1', '0', '−2', '3', '5', '−1']]);
  S.push({
    id: '1.12',
    title: 'Transformations of Functions',
    blurb: 'Sliding, flipping, stretching and squishing graphs, and using tables.',
    flag: 'Careful: your notes have horizontal stretch and shrink swapped. $f(x/2)$ (dividing $x$ by a number BIGGER than 1) is a horizontal **stretch**. $f(2x)$ is a horizontal **shrink**. Also, for a vertical stretch you multiply the whole function, $a\\cdot f(x)$, not the x.',
    formulas: [
      ['Shift right $h$ / up $k$', 'f(x-h)+k'],
      ['Reflect over x-axis', '-f(x)'],
      ['Reflect over y-axis', 'f(-x)'],
      ['Vertical dilation by $a$', 'a\\cdot f(x)'],
      ['Horizontal dilation by $c$', 'f\\left(\\tfrac{x}{c}\\right)'],
    ],
    mistakes: [
      'Inside changes go the "wrong" way: $f(x-2)$ moves RIGHT 2, not left.',
      'Mixing up the order. For $g(x)=3f(x+2)-1$ with a table: find $f(x+2)$ first, then multiply, then subtract.',
      'Swapping stretch and shrink. $f(x/2)$ is twice as wide.',
    ],
    lessons: [
      {
        t: 'Slides (translations)',
        body: [
          ['p', 'A **translation** slides the whole graph without changing its shape.'],
          ['key', 'Outside: $f(x)+k$ moves UP $k$ (down if negative).<br>Inside: $f(x-h)$ moves RIGHT $h$. $f(x+h)$ moves LEFT $h$.'],
          ['graph', G([{ f: x => x * x, c: 1 }, { f: x => (x - 2) ** 2 + 1, c: 2 }], { x: [-3, 5], y: [-1, 8], cap: 'Blue $x^2$. Pink $(x-2)^2+1$: right 2, up 1.' })],
          ['p', '**Why is inside backwards?** In $(x-2)^2$ you need $x=2$ to get what $x^2$ had at 0. So everything happens 2 later, to the right.'],
          ['ex', 'Your notes: $y=x^2$ to $y=(x-2)^2$', ['The change is inside with $x$.', 'Moved 2 units RIGHT.']],
        ],
        check: [
          { q: '$y=(x+5)^2-3$ is $y=x^2$ moved…', type: 'mc', c: ['Left 5, down 3', 'Right 5, down 3', 'Left 5, up 3', 'Right 3, up 5'], a: 0, ex: '$+5$ inside → left. $-3$ outside → down.', tag: 'Translations' },
        ],
      },
      {
        t: 'Flips (reflections)',
        body: [
          ['key', '$-f(x)$: flip over the **x-axis** (upside down).<br>$f(-x)$: flip over the **y-axis** (left-right mirror).<br>$-f(-x)$: flip over the **origin** (both).'],
          ['graph', G([{ f: x => Math.sqrt(Math.max(x, 0)) * (x >= 0 ? 1 : NaN), c: 1 }, { f: x => -Math.sqrt(Math.max(x, 0)) * (x >= 0 ? 1 : NaN), c: 2 }, { f: x => Math.sqrt(Math.max(-x, 0)) * (x <= 0 ? 1 : NaN), c: 3 }], { x: [-5, 5], y: [-3, 3], cap: 'Blue $\\sqrt x$. Pink $-\\sqrt x$ (x-axis flip). Gold $\\sqrt{-x}$ (y-axis flip).' })],
        ],
        check: [
          { q: 'To reflect $f$ over the y-axis, write…', type: 'mc', c: ['$f(-x)$', '$-f(x)$', '$-f(-x)$'], a: 0, ex: 'Negative goes on the x.', tag: 'Reflections' },
        ],
      },
      {
        t: 'Stretches and shrinks (dilations)',
        body: [
          ['key', '**Vertical:** $a\\cdot f(x)$. If $a>1$ it stretches taller. If $0<a<1$ it squishes shorter.'],
          ['key', '**Horizontal:** $f\\left(\\frac{x}{c}\\right)$ is a horizontal dilation by factor $c$. $f\\left(\\frac x2\\right)$ is twice as WIDE. $f(2x)$ is half as wide.'],
          ['graph', G([{ f: x => x * x, c: 1 }, { f: x => (x / 2) ** 2, c: 2 }, { f: x => (2 * x) ** 2, c: 3 }], { x: [-4, 4], y: [-1, 8], cap: 'Blue $x^2$. Pink $(x/2)^2$: wider. Gold $(2x)^2$: narrower.' })],
          ['warn', 'Inside numbers do the opposite of what they look like: ×2 inside makes it narrower.'],
        ],
        check: [
          { q: '$g(x)=f(3x)$ is a horizontal…', type: 'mc', c: ['Shrink (1/3 as wide)', 'Stretch (3 times as wide)', 'Shift right 3'], a: 0, ex: 'Multiplying x inside squishes it.', tag: 'Dilations' },
        ],
      },
      {
        t: 'Using a table',
        body: [
          ['p', 'Homework gives a table of $f$ and asks for $g$ at a number. Work **inside first**.'],
          ['table', [['x', '−2', '−1', '0', '1', '2', '3', '4'], ['f(x)', '4', '1', '0', '−2', '3', '5', '−1']]],
          ['ex', '$g(x)=2f(x+1)-3$. Find $g(1)$.', ['Inside: $x+1=1+1=2$.', 'Look up $f(2)=3$.', 'Outside: $2(3)-3=3$.', '$g(1)=3$.']],
          ['ex', 'In words: horizontal dilation by 2, reflect over x-axis, then up 3. Find $p(4)$.', ['Write it: $p(x)=-f\\left(\\frac x2\\right)+3$.', 'Inside: $\\frac42=2$. $f(2)=3$.', '$p(4)=-3+3=0$.']],
          ['key', 'Zeros and asymptotes move the same way. If $f$ has zeros $-2,0,3$, then $f(x-4)$ has zeros $2,4,7$ (each +4).'],
        ],
        check: [
          { ctx: FT, q: '$h(x)=4-f(2x)$. Find $h(1)$.', type: 'num', a: 1, ex: 'Inside: $2(1)=2$. $f(2)=3$. $4-3=1$.', h: ['Inside first: 2x with x = 1.', 'Look up f(2) in the table.', '4 − f(2)'], tag: 'Transform with a table' },
          { q: '$f$ has zeros at $x=-2,0,3$. Zeros of $f(2x)$?', type: 'mc', c: ['$-1,0,1.5$', '$-4,0,6$', '$0,2,5$'], a: 0, ex: 'Solve $2x=-2,0,3$: divide each by 2.', tag: 'Transformed features' },
        ],
      },
    ],
    guided: [
      {
        title: 'Table transformation', tag: 'Transform with a table',
        problem: 'Use the table, with $g(x)=2f(x+1)-3$.<br>' + FT,
        steps: [
          { q: 'To find $g(-1)$, first compute the inside $x+1=$', type: 'num', a: 0, ex: '$-1+1=0$.' },
          { q: 'Look up $f(0)=$', type: 'num', a: 0, ex: 'From the table.' },
          { q: 'So $g(-1)=2(0)-3=$', type: 'num', a: -3, ex: 'Multiply, then subtract.' },
          { q: 'Now $g(3)$: inside $=4$, $f(4)=-1$. $g(3)=$', type: 'num', a: -5, ex: '$2(-1)-3=-5$.' },
        ],
      },
      {
        title: 'Words to equation', tag: 'Transform with a table',
        problem: '$p$ is $f$ after: horizontal dilation by factor 2, reflection over the x-axis, vertical translation up 3. Use the table.<br>' + FT,
        steps: [
          { q: 'Write $p(x)$:', type: 'mc', c: ['$-f\\left(\\frac x2\\right)+3$', '$-f(2x)+3$', '$f\\left(-\\frac x2\\right)+3$', '$-2f(x)+3$'], a: 0, ex: 'Horizontal dilation by 2 → $x/2$. x-axis flip → minus outside. Up 3 → $+3$.' },
          { q: '$p(6)$: inside $\\frac62=3$, $f(3)=5$. $p(6)=$', type: 'num', a: -2, ex: '$-5+3=-2$.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Move the asymptotes', tag: 'Transformed features',
        problem: '$f$ has a vertical asymptote $x=-2$ and horizontal asymptote $y=3$. Let $g(x)=2f(x+1)-3$.',
        steps: [
          { q: 'The inside $x+1$ shifts left 1. New VA:', type: 'mc', c: ['$x=-3$', '$x=-1$', '$x=-2$'], a: 0, ex: '$-2-1=-3$.' },
          { q: 'Outside: multiply by 2, then subtract 3. New HA: $y=2(3)-3=$', type: 'num', a: 3, ex: '$6-3=3$.' },
        ],
      },
    ],
    independent: [
      { ctx: FT, problem: '$h(x)=4-f(2x)$. Find $h(-1)$.', type: 'num', a: 0, tip: 'Inside first.', h: ['Inside: $2(-1)=-2$.', '$f(-2)=4$.', '$4-4$'], steps: ['$f(-2)=4$', '$h(-1)=4-4=0$'], tag: 'Transform with a table' },
      { problem: '$f(x)=x^2+4x+1$. Write $g(x)=f(x-2)$ simplified.', type: 'mc', c: ['$x^2-3$', '$x^2+4x-1$', '$x^2-4x+5$', '$x^2+3$'], a: 0, tip: 'Replace every x with (x − 2).', h: ['$(x-2)^2+4(x-2)+1$', '$x^2-4x+4+4x-8+1$', 'Combine like terms.'], steps: ['$(x-2)^2+4(x-2)+1$', '$=x^2-3$'], tag: 'Translations' },
    ],
    quiz: [
      { q: '$f(x-4)$ moves the graph…', type: 'mc', c: ['Right 4', 'Left 4', 'Down 4'], a: 0, ex: 'Inside is backwards.', tag: 'Translations' },
      { q: '$f(x)+6$ moves the graph…', type: 'mc', c: ['Up 6', 'Right 6', 'Down 6'], a: 0, ex: 'Outside = up/down.', tag: 'Translations' },
      { q: '$-f(x)$ reflects over the…', type: 'mc', c: ['x-axis', 'y-axis', 'origin'], a: 0, ex: 'Flips upside down.', tag: 'Reflections' },
      { q: '$-f(-x)$ reflects over the…', type: 'mc', c: ['Origin', 'x-axis', 'y-axis'], a: 0, ex: 'Both flips.', tag: 'Reflections' },
      { q: '$3f(x)$ is a vertical…', type: 'mc', c: ['Stretch', 'Shrink', 'Shift'], a: 0, ex: '$a>1$.', tag: 'Dilations' },
      { q: '$f\\left(\\frac x4\\right)$ makes the graph…', type: 'mc', c: ['4 times wider', '4 times narrower', '4 taller'], a: 0, ex: 'Horizontal dilation by 4.', tag: 'Dilations' },
      { ctx: FT, q: '$g(x)=2f(x+1)-3$. Find $g(1)$.', type: 'num', a: 3, ex: '$f(2)=3$; $2(3)-3=3$.', tag: 'Transform with a table' },
      { q: '$f$ has zeros $-2,0,3$. Zeros of $2f(x-4)$?', type: 'mc', c: ['$2,4,7$', '$-6,-4,-1$', '$-4,0,6$'], a: 0, ex: 'Add 4 to each. The 2 outside doesn’t move zeros.', tag: 'Transformed features' },
    ],
  });

  /* ============================ 1.13 ============================ */
  S.push({
    id: '1.13',
    title: 'Choosing a Model',
    blurb: 'Box problems, picking linear/quadratic/cubic, piecewise functions, and domain in context.',
    formulas: [
      ['Box volume', 'V=x(L-2x)(W-2x)'],
      ['Linear', '\\text{constant 1st differences}'],
      ['Quadratic', '\\text{constant 2nd differences}'],
      ['Cubic', '\\text{constant 3rd differences}'],
    ],
    mistakes: [
      'Box problem: forgetting it is $2x$ (a square is cut from BOTH ends).',
      'Box domain: $x$ must keep every side positive, so it is less than HALF the shorter side.',
      'Piecewise: using the wrong piece. Check which inequality the input fits.',
    ],
    lessons: [
      {
        t: 'The box problem',
        body: [
          ['p', 'From your notes: cut squares of side $x$ from each corner of a card, then fold up the sides.'],
          ['key', 'Height $=x$. Length $=L-2x$. Width $=W-2x$. (You lose $x$ on BOTH ends.)'],
          ['ex', 'A $20\\times12$ cm card', ['$V(x)=x(20-2x)(12-2x)$.', 'Domain: $x>0$ and $12-2x>0$ → $x<6$. So $0<x<6$.', 'Cut 2 cm squares: $V(2)=2\\cdot16\\cdot8=256$ cm³.']],
          ['p', 'For the biggest volume, graph it on a calculator and use **maximum**: about $x\\approx2.43$ cm, $V\\approx262.7$ cm³.'],
        ],
        check: [
          { q: 'A $14\\times10$ card. Which is the volume?', type: 'mc', c: ['$x(14-2x)(10-2x)$', '$x(14-x)(10-x)$', '$(14-2x)(10-2x)$', '$2x(14)(10)$'], a: 0, ex: 'From your notes.', tag: 'Box problem' },
          { q: 'Domain for the $14\\times10$ box?', type: 'mc', c: ['$0<x<5$', '$0<x<7$', '$0<x<10$', '$x>0$'], a: 0, ex: '$10-2x>0$ → $x<5$.', tag: 'Box problem' },
        ],
      },
      {
        t: 'Linear, quadratic or cubic?',
        body: [
          ['p', 'With equal x-steps, keep subtracting neighbors until the differences are the same.'],
          ['table', [['x', '1', '2', '3', '4', '5'], ['y', '3', '7', '15', '27', '43']]],
          ['ex', 'Find the model', ['1st differences: 4, 8, 12, 16 (not the same).', '2nd differences: 4, 4, 4 (same!).', '**Quadratic**.']],
          ['key', 'Same 1st differences → **linear**. Same 2nd → **quadratic**. Same 3rd → **cubic**.'],
          ['ex', 'Cubic check: $y$ = 2, 9, 28, 65, 126', ['1st: 7, 19, 37, 61.', '2nd: 12, 18, 24.', '3rd: 6, 6. Same → **cubic**.']],
        ],
        check: [
          { ctx: T([['x', '1', '2', '3', '4'], ['y', '49', '46', '43', '40']]), q: 'Which model fits?', type: 'mc', c: ['Linear', 'Quadratic', 'Cubic'], a: 0, ex: 'Always −3.', tag: 'Choose a model' },
          { ctx: T([['x', '1', '2', '3', '4', '5'], ['y', '119', '110', '95', '74', '47']]), q: 'Which model fits?', type: 'mc', c: ['Quadratic', 'Linear', 'Cubic'], a: 0, ex: '1st: −9, −15, −21, −27. 2nd: −6 each.', tag: 'Choose a model' },
        ],
      },
      {
        t: 'Piecewise functions in real life',
        body: [
          ['p', 'A **piecewise** function uses different rules for different inputs.'],
          ['formula', 'P(h)=\\begin{cases}3,&0<h\\le1\\\\3+2(h-1),&1<h\\le6\\\\15,&6<h\\le24\\end{cases}', 'Parking cost (\\$) for $h$ hours'],
          ['ex', 'Find $P(3)$ and explain', ['$3$ fits $1<h\\le6$.', '$P(3)=3+2(2)=7$.', 'Parking for 3 hours costs \\$7.']],
          ['ex', 'Why $0<h\\le24$?', ['You can’t park 0 or negative hours.', 'The lot only charges for up to one day (24 hours).']],
          ['key', 'Parent functions on $0<x<1$: $x^3<x^2<x$ (cubing a small number makes it even smaller).'],
        ],
        check: [
          { ctx: '$P(h)=\\begin{cases}3,&0<h\\le1\\\\3+2(h-1),&1<h\\le6\\\\15,&6<h\\le24\\end{cases}$', q: 'Find $P(8)$.', type: 'num', a: 15, ex: '8 fits $6<h\\le24$.', tag: 'Piecewise in context' },
        ],
      },
    ],
    guided: [
      {
        title: 'Box problem', tag: 'Box problem',
        problem: 'A $16\\times12$ cm card has squares of side $x$ cut from each corner and is folded into an open box.',
        steps: [
          { q: 'Length of the base:', type: 'mc', c: ['$16-2x$', '$16-x$', '$16x$'], a: 0, ex: 'Lose $x$ on both ends.' },
          { q: 'Volume:', type: 'mc', c: ['$V=x(16-2x)(12-2x)$', '$V=(16-2x)(12-2x)$', '$V=x(16-x)(12-x)$'], a: 0, ex: 'Height × length × width.' },
          { q: '$V(3)=3\\cdot10\\cdot6=$', type: 'num', a: 180, ex: '180 cm³.' },
          { q: 'Domain: $12-2x>0$ gives $x<$', type: 'num', a: 6, ex: 'So $0<x<6$.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Piecewise pizza', tag: 'Piecewise in context',
        problem: 'Pizza price $C(t)$ in dollars, $t$ days after a sale starts: $C(t)=\\begin{cases}6,&0\\le t\\le2\\\\5+t,&2<t\\le6\\\\15,&6<t\\le20\\end{cases}$',
        steps: [
          { q: '$C(4)=$', type: 'num', a: 9, ex: '4 fits $2<t\\le6$: $5+4=9$.' },
          { q: '$C(7)-C(6)=15-11=$', type: 'num', a: 4, ex: 'The price jumps \\$4 from day 6 to day 7.' },
          { q: 'Best days to buy?', type: 'mc', c: ['Days 0 to 2 (\\$6)', 'Day 6', 'Day 20'], a: 0, ex: 'Lowest price.' },
        ],
      },
    ],
    independent: [
      { ctx: T([['x', '1', '2', '3', '4', '5', '6'], ['y', '48', '81', '122', '171', '228', '293']]), problem: 'Linear, quadratic or cubic?', type: 'mc', c: ['Quadratic', 'Linear', 'Cubic'], a: 0, tip: 'Find the differences.', h: ['1st: 33, 41, 49, 57, 65.', '2nd: 8, 8, 8, 8.', 'Constant 2nd → quadratic.'], steps: ['1st differences change', '2nd differences all 8', 'Quadratic'], tag: 'Choose a model' },
      { problem: 'On $0<x<1$, which is smallest: $x$, $x^2$, or $x^3$?', type: 'mc', c: ['$x^3$', '$x^2$', '$x$'], a: 0, tip: 'Try $x=0.5$.', h: ['$0.5$, $0.25$, $0.125$', 'Which is least?', '$x^3$'], steps: ['Try $x=0.5$', '$x^3=0.125$ is smallest'], tag: 'Choose a model' },
    ],
    quiz: [
      { q: 'Box: height is…', type: 'mc', c: ['$x$', '$2x$', '$L-2x$'], a: 0, ex: 'The folded-up side.', tag: 'Box problem' },
      { q: '$20\\times12$ box: $V(2)=$', type: 'num', a: 256, ex: '$2\\cdot16\\cdot8$.', tag: 'Box problem' },
      { q: 'Constant 3rd differences → ', type: 'mc', c: ['Cubic', 'Quadratic', 'Linear'], a: 0, ex: 'It took 3 rounds of subtracting, so cubic.', tag: 'Choose a model' },
      { ctx: T([['x', '1', '2', '3', '4'], ['y', '5', '8', '11', '14']]), q: 'Model?', type: 'mc', c: ['Linear', 'Quadratic', 'Cubic'], a: 0, ex: 'Always +3.', tag: 'Choose a model' },
      { ctx: '$P(h)=\\begin{cases}3,&0<h\\le1\\\\3+2(h-1),&1<h\\le6\\\\15,&6<h\\le24\\end{cases}$', q: '$P(1)=$', type: 'num', a: 3, ex: '1 fits $0<h\\le1$.', tag: 'Piecewise in context' },
      { ctx: '$P(h)=\\begin{cases}3,&0<h\\le1\\\\3+2(h-1),&1<h\\le6\\\\15,&6<h\\le24\\end{cases}$', q: '$P(6)=$', type: 'num', a: 13, ex: '$3+2(5)=13$.', tag: 'Piecewise in context' },
      { q: 'True or false: a box can have $x=0$.', type: 'tf', a: false, ex: 'No cut → no sides → no box.', tag: 'Box problem' },
      { q: 'Domain of a $10\\times8$ box?', type: 'mc', c: ['$0<x<4$', '$0<x<5$', '$0<x<8$'], a: 0, ex: '$8-2x>0$.', tag: 'Box problem' },
    ],
  });

  /* ============================ 1.14 ============================ */
  S.push({
    id: '1.14',
    title: 'Building & Using Models',
    blurb: 'Regression on the calculator, inverse proportion, and piecewise cost models.',
    formulas: [
      ['Inverse proportion', 'y=\\dfrac{k}{x}'],
      ['Inverse to a square', 'y=\\dfrac{k}{x^2}'],
      ['Inverse to a square root', 'y=\\dfrac{k}{\\sqrt x}'],
      ['Find k', 'k=y\\cdot x\\ \\ (\\text{or } y\\cdot x^2,\\ y\\cdot\\sqrt x)'],
    ],
    mistakes: [
      'Inverse means one goes UP while the other goes DOWN. If your answer went the same way, check it.',
      'Forgetting to square (or square root) when the problem says "inversely proportional to the square".',
      'Piecewise cost: after the first 100 miles, only the EXTRA miles get the cheaper rate.',
    ],
    lessons: [
      {
        t: 'Regression on the calculator',
        body: [
          ['p', 'Real data is messy. **Regression** finds the best-fitting line or curve.'],
          ['ex', 'On a TI-84', ['STAT → EDIT: inputs in L1, outputs in L2.', 'STAT → CALC: **LinReg** (linear), **QuadReg** (quadratic), **CubicReg** (cubic).', 'Write the equation with the numbers it gives.']],
          ['ex', 'Salary model: $y=43.6+3.03x$ (thousands, $x$ years)', ['Predict 11 years: $43.6+3.03(11)=43.6+33.33$.', '$\\approx76.93$, so about \\$76,930.']],
          ['p', 'Pick the model by the scatterplot shape: straight → linear, one bend → quadratic, S-shape → cubic.'],
        ],
        check: [
          { q: 'Model $y=12+2.5x$. Predict at $x=8$.', type: 'num', a: 32, ex: '$12+20=32$.', tag: 'Regression' },
          { q: 'Scatterplot rises, levels, then rises again (S-shape). Best regression?', type: 'mc', c: ['CubicReg', 'LinReg', 'QuadReg'], a: 0, ex: 'Two bends → cubic.', tag: 'Regression' },
        ],
      },
      {
        t: 'Inverse proportion',
        body: [
          ['p', '**Inversely proportional:** when one doubles, the other halves.'],
          ['formula', 'y=\\dfrac{k}{x}', 'k is the constant'],
          ['ex', 'Mowing: 3 workers take 60 minutes. How long for 4 workers?', ['$t=\\frac kw$. Find $k$: $60=\\frac k3$ → $k=180$.', '4 workers: $t=\\frac{180}{4}=45$ minutes.']],
          ['ex', 'Price is inversely proportional to time squared. Day 2: \\$9. Day 3?', ['$P=\\frac{k}{t^2}$. $9=\\frac k4$ → $k=36$.', 'Day 3: $\\frac{36}{9}=\\$4$.']],
          ['ex', 'Cost inversely proportional to the square root of cookies. 4 cookies cost \\$3 each. 9 cookies?', ['$C=\\frac{k}{\\sqrt n}$. $3=\\frac k2$ → $k=6$.', '9 cookies: $\\frac{6}{3}=\\$2$ each.']],
        ],
        check: [
          { q: '$y$ is inversely proportional to $x$. $y=12$ when $x=2$. Find $y$ when $x=8$.', type: 'num', a: 3, ex: '$k=24$; $24\\div8=3$.', tag: 'Inverse proportion' },
        ],
      },
      {
        t: 'Piecewise cost models',
        body: [
          ['formula', 'c(m)=\\begin{cases}25+0.10m,&0\\le m\\le100\\\\35+0.05(m-100),&m>100\\end{cases}', 'Rental car: \\$25 plus 10¢ a mile for the first 100, then 5¢ a mile'],
          ['ex', 'Find $c(140)$', ['140 is more than 100: use the second piece.', '$35+0.05(40)=35+2=\\$37$.']],
          ['ex', 'A customer spent \\$30. How many miles?', ['\\$30 is less than \\$35, so they stayed in the first piece.', '$25+0.10m=30$ → $0.10m=5$ → $m=50$ miles.']],
          ['p', 'The 35 in the second piece is the cost of the first 100 miles: $25+0.10(100)=35$.'],
        ],
        check: [
          { ctx: '$c(m)=\\begin{cases}25+0.10m,&0\\le m\\le100\\\\35+0.05(m-100),&m>100\\end{cases}$', q: 'A customer spent \\$40. How many miles did they drive?', type: 'num', a: 200, ex: 'Over \\$35 → second piece: $35+0.05(m-100)=40$ → $m-100=100$ → $m=200$.', tag: 'Piecewise cost' },
        ],
      },
    ],
    guided: [
      {
        title: 'Inverse proportion step by step', tag: 'Inverse proportion',
        problem: 'Boiling time is inversely proportional to power. 2000 watts takes 240 seconds. How long at 1600 watts?',
        steps: [
          { q: 'Which equation?', type: 'mc', c: ['$t=\\frac kP$', '$t=kP$', '$t=\\frac{k}{P^2}$'], a: 0, ex: 'Plain inverse proportion.' },
          { q: '$k=240\\cdot2000=$', type: 'num', a: 480000, ex: 'Multiply.' },
          { q: '$t=\\frac{480000}{1600}=$', type: 'num', a: 300, ex: '300 seconds. Less power → more time.' },
        ],
      },
    ],
    interactive: [
      {
        title: 'Find a in the table', tag: 'Inverse proportion',
        problem: 'The data is inversely proportional.<br>' + T([['x', '2', '4', '8'], ['f(x)', '12', '6', 'a']]),
        steps: [
          { q: '$k=2\\cdot12=$', type: 'num', a: 24, ex: 'Check: $4\\cdot6=24$ too.' },
          { q: '$a=\\frac{24}{8}=$', type: 'num', a: 3, ex: '$24\\div8=3$. Check: $8\\cdot3=24$ ✓' },
        ],
      },
    ],
    independent: [
      { problem: 'Gym: \\$75 a month includes 10 classes; each extra class is \\$5. Cost for 14 classes?', type: 'num', a: 95, tip: 'Only the classes past 10 cost extra.', h: ['Extra classes: 14 − 10 = 4.', '4 × \\$5 = \\$20.', '\\$75 + \\$20'], steps: ['$14-10=4$ extra', '$75+5(4)=95$'], tag: 'Piecewise cost' },
      { problem: 'Price is inversely proportional to time squared. Day 2 price \\$4. Price on day 4?', type: 'num', a: 1, tip: 'Use $P=k/t^2$.', h: ['$4=k/4$ → $k=16$.', 'Day 4: $16/4^2$.', '$16/16$'], steps: ['$k=16$', '$P(4)=16\\div16=1$'], tag: 'Inverse proportion' },
    ],
    quiz: [
      { q: 'Inversely proportional means…', type: 'mc', c: ['One goes up, the other goes down', 'Both go up', 'They are equal'], a: 0, ex: '$y=k/x$.', tag: 'Inverse proportion' },
      { q: '$y=k/x$, $y=5$ when $x=4$. $k=$', type: 'num', a: 20, ex: '$5\\cdot4$.', tag: 'Inverse proportion' },
      { q: 'Command for a quadratic model on a TI-84?', type: 'mc', c: ['QuadReg', 'LinReg', 'ExpReg'], a: 0, ex: 'STAT → CALC.', tag: 'Regression' },
      { q: 'Model $y=50-1.5x$. Predict $x=10$.', type: 'num', a: 35, ex: '$50-15$.', tag: 'Regression' },
      { ctx: '$c(m)=\\begin{cases}25+0.10m,&0\\le m\\le100\\\\35+0.05(m-100),&m>100\\end{cases}$', q: '$c(140)=$', type: 'num', a: 37, ex: '$35+0.05(40)$.', tag: 'Piecewise cost' },
      { ctx: '$c(m)=\\begin{cases}25+0.10m,&0\\le m\\le100\\\\35+0.05(m-100),&m>100\\end{cases}$', q: '$c(60)=$', type: 'num', a: 31, ex: '$25+6$.', tag: 'Piecewise cost' },
      { q: '$y=\\frac{k}{\\sqrt x}$ with $y=3$ at $x=4$. $k=$', type: 'num', a: 6, ex: '$3\\cdot2$.', tag: 'Inverse proportion' },
      { q: 'True or false: if $y=k/x$ and $x$ doubles, $y$ doubles.', type: 'tf', a: false, ex: 'It halves.', tag: 'Inverse proportion' },
    ],
  });

  COURSE.addUnit({ id: 'u1', num: 1, title: 'Polynomial & Rational Functions', blurb: 'Rates of change, polynomials, rational functions, transformations and models.', sections: S });
})();

COURSE.addTips('u1', {
  'Increasing & decreasing': { s: 'Read the graph left to right. Going up = increasing. Going down = decreasing.', h: ['Put your finger on the far left of the graph and slide right.', 'Write down the x-values where it switches from up to down (high points and low points).', 'Write the intervals between those x-values with parentheses.'] },
  'Concavity from a graph': { s: 'Concave up bends like a cup ∪ (slope getting bigger). Concave down bends like a frown ∩ (slope getting smaller).', h: ['Look at the shape, not whether it goes up or down.', 'Cup ∪ = concave up. Frown ∩ = concave down. The switch point is the inflection point.', 'Write the x-intervals on each side of the inflection point.'] },
  'Both at once': { s: 'When a question asks for two things, find each one by itself, then keep only where they overlap.', h: ['First find where it is increasing (or decreasing).', 'Then find where it is concave up (or down).', 'Your answer is the part of the number line that is in BOTH.'] },
  'AROC': { s: 'Average rate of change = slope between two points = change in y ÷ change in x.', h: ['Find the two y-values first.', 'Subtract the y-values, then subtract the x-values in the same order.', 'Divide: $\\dfrac{f(b)-f(a)}{b-a}$.'] },
  'Concavity from a table': { s: 'Find the slopes between neighbor points. If those slopes go up, it is concave up. If they go down, concave down.', h: ['Find the AROC between each pair of neighbors.', 'Are those AROCs getting bigger or smaller?', 'Bigger → concave up. Smaller → concave down. Same change every time → quadratic.'] },
  'Inflection from a table': { s: 'If the slopes go down and then up (or up then down), the bend switches. That is an inflection point.', h: ['List the AROCs in order.', 'Do they change direction (shrink then grow, or grow then shrink)?', 'A change of direction means an inflection point.'] },
  'AROC in context': { s: 'AROC in a story is a rate: feet per second, dollars per year. Always say the units.', h: ['Which interval is it asking about? "First 2 seconds" means 0 to 2.', 'Plug both times into the function.', 'Subtract, divide, and add the units (output per input).'] },
  'Estimate with AROC': { s: 'Use the slope to walk from a known point to a new one: start value + slope × steps.', h: ['Find the AROC (slope) first.', 'How many steps from the known point to the new one?', 'Start value + slope × steps.'] },
  'Degree & leading coefficient': { s: 'Degree = the biggest power of x. Leading coefficient = the number in front of that biggest power.', h: ['Find the term with the biggest power (it might not be first).', 'That power is the degree.', 'The number in front of it (with its sign) is the leading coefficient.'] },
  'Zeros & turning points': { s: 'A degree-n polynomial has at most n zeros and at most n − 1 turning points.', h: ['What is the degree?', 'Zeros: at most the degree.', 'Turning points: at most the degree minus 1.'] },
  'Extrema': { s: 'Relative max/min = a local peak or valley. Global max/min = the very highest or lowest point of the whole graph.', h: ['Is it a peak (max) or a valley (min)?', 'Is it the highest/lowest of the WHOLE graph? Check where the ends go.', 'If an end goes to ±∞, there is no global extreme on that side.'] },
  'Multiplicity': { s: 'Multiplicity is the power on a factor. The powers add up to the degree. Odd power crosses; even power bounces.', h: ['Find the power on each factor.', 'Add the powers for the degree.', 'Odd → crosses the x-axis. Even → touches and bounces.'] },
  'Complex zeros': { s: '$i=\\sqrt{-1}$. Imaginary zeros always come in pairs: $a+bi$ and $a-bi$.', h: ['Is there a square root of a negative? Pull out an $i$.', 'Remember the ±, and remember the conjugate pair.', 'Count every zero (with multiplicity) to get the degree.'] },
  'Even & odd': { s: 'Even: $f(-x)=f(x)$, a mirror over the y-axis. Odd: $f(-x)=-f(x)$, a spin around the origin.', h: ['Look at every power of x (a plain number counts as power 0).', 'All even powers → even. All odd powers with no constant → odd.', 'Mixed → neither.'] },
  'Polynomial inequalities': { s: 'Find the zeros, mark them on a number line, and test a number in each section to see + or −.', h: ['Set each factor to 0 to find the zeros.', 'Pick a test number in each section and check its sign.', 'Keep the sections that match the symbol. ≤ or ≥ includes the zeros [ ].'] },
  'Polynomial end behavior': { s: 'Only the leading term matters at the ends. Even/odd degree and +/− coefficient decide where the ends go.', h: ['Find the leading term (biggest power). For factored form, multiply the x’s.', 'Even degree: both ends the same way. Odd: opposite ways.', 'Positive → right end up. Negative → right end down.'] },
  'Horizontal asymptotes': { s: 'Compare the top degree and bottom degree. Bottom bigger → y = 0. Same → divide the leading numbers. Top bigger → none.', h: ['Find the biggest power on top and on the bottom.', 'Which is bigger, or are they equal?', 'Bottom heavy → $y=0$. Equal → top number ÷ bottom number. Top heavy → no HA.'] },
  'Rational limits': { s: 'At the ends, a rational function heads to its horizontal asymptote, or to ±∞ if it is top heavy.', h: ['Is it bottom heavy, equal, or top heavy?', 'If there is an HA, the limit is that number.', 'Top heavy: divide the leading terms and use polynomial end behavior.'] },
  'Rational zeros': { s: 'A fraction is zero when its TOP is zero. But cancel matching factors first: those are holes, not zeros.', h: ['Factor the top and bottom.', 'Cross out any factor on both top and bottom.', 'Set the top factors that are left equal to 0.'] },
  'Rational inequalities': { s: 'Use a sign chart. Critical values come from the top (zeros) and bottom (undefined).', h: ['Find where the top = 0 and where the bottom = 0.', 'Test a number in each section for + or −.', 'Pick the sections that match. Bottom zeros always get ( ).'] },
  'Holes & VAs': { s: 'Factor first. A factor that cancels is a hole. A factor left on the bottom is a vertical asymptote.', h: ['Factor the top and the bottom.', 'Matching factors cancel → hole there.', 'Bottom factors left over → vertical asymptotes.'] },
  'Domain': { s: 'The domain is every x except holes and vertical asymptotes. Write it with ( ) and ∪.', h: ['List every x-value that makes the bottom 0.', 'Put them in order from smallest to biggest.', 'Write $(-\\infty,a)\\cup(a,b)\\cup(b,\\infty)$ skipping each one.'] },
  'Limits at a VA': { s: 'Near a vertical asymptote the graph shoots to $\\infty$ or $-\\infty$. Plug in a number just next to it to see which.', h: ['$x\\to a^-$ means a little LESS than a. $x\\to a^+$ means a little MORE.', 'Plug in a number very close (like 2.9 or 3.1).', 'Positive result → $\\infty$. Negative → $-\\infty$.'] },
  'Slant asymptotes': { s: 'When the top degree is exactly 1 more than the bottom, divide. The answer (no remainder) is the slant line.', h: ['Check: is the top degree exactly 1 more?', 'Long-divide the top by the bottom.', 'Write $y=$ (quotient), ignoring the remainder.'] },
  'Binomial theorem': { s: 'Pascal’s triangle gives the numbers when you expand $(a+b)^n$. Powers of a go down, powers of b go up.', h: ['Which row of Pascal’s triangle? Row n.', 'Pair each number with $a^{n-k}b^k$.', 'Raise the WHOLE part, like $(2x)^2=4x^2$, and keep minus signs.'] },
  'Translations': { s: '$f(x-h)+k$ slides right h and up k. Inside changes go the opposite way you would expect.', h: ['Is the change inside with x, or outside?', 'Inside $x-h$ → right h. $x+h$ → left h.', 'Outside $+k$ → up k. $-k$ → down k.'] },
  'Reflections': { s: '$-f(x)$ flips upside down (x-axis). $f(-x)$ flips left-right (y-axis).', h: ['Where is the negative: outside or with the x?', 'Outside → x-axis flip.', 'With x → y-axis flip. Both → origin.'] },
  'Dilations': { s: '$a\\cdot f(x)$ stretches up and down. $f(x/c)$ stretches sideways by c. $f(2x)$ squishes sideways.', h: ['Is the number outside (vertical) or inside (horizontal)?', 'Outside: bigger than 1 → taller.', 'Inside: dividing x by c → c times wider. Multiplying x → narrower.'] },
  'Transform with a table': { s: 'Work inside first: compute the inside x, look it up in the table, then do the outside math.', h: ['Plug the number into the INSIDE part (like x + 1 or 2x).', 'Look that value up in the table.', 'Now do the outside: multiply, add or subtract.'] },
  'Transformed features': { s: 'Zeros and asymptotes move with the graph. Inside changes move x-values; outside changes move y-values.', h: ['Which feature? x-values (zeros, VAs) or y-values (HAs)?', 'For x-values: solve inside = old value.', 'For y-values: apply the outside math to the old value.'] },
  'Box problem': { s: 'Cut a square of side x from each corner: height x, length L − 2x, width W − 2x. Multiply them.', h: ['Each side loses x at BOTH ends: L − 2x and W − 2x.', 'V = x(L − 2x)(W − 2x).', 'Domain: x > 0 and the short side minus 2x > 0.'] },
  'Choose a model': { s: 'Subtract neighbors. Same 1st differences → linear. Same 2nd → quadratic. Same 3rd → cubic.', h: ['Find the differences between neighbor y-values.', 'Not the same? Take differences of those.', 'Stop when they are all the same and count how many rounds it took.'] },
  'Piecewise in context': { s: 'A piecewise function has different rules for different inputs. First find which rule your input fits.', h: ['Check the inequalities on the right side.', 'Find the piece whose interval contains your input.', 'Plug into that piece only.'] },
  'Regression': { s: 'Regression is the calculator finding the best line or curve for data. Then you plug in to predict.', h: ['Which model fits the scatterplot shape?', 'Use the equation the calculator gives.', 'Plug in the x-value you want to predict.'] },
  'Inverse proportion': { s: 'Inversely proportional: $y=\\frac kx$. When one goes up, the other goes down.', h: ['Write the equation (watch for "square" or "square root").', 'Plug in the known pair to find k.', 'Plug k and the new value back in.'] },
  'Piecewise cost': { s: 'Cost models often charge one rate up to a limit, then a different rate for the extra.', h: ['Is the input past the limit?', 'If yes, only the EXTRA part gets the second rate.', 'Add the fixed part and the rate parts.'] },
});
