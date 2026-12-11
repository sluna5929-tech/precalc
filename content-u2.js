/* Unit 2 content. To add Unit 1 later: create content-u1.js that calls
   COURSE.addUnit({...}) with the same shape, and add a <script> tag for it. */
(function () {
  const G = (fns, o = {}) => Object.assign({ fns }, o);
  const GT = COURSE.tbl([['x', '−2', '0', '1', '3', '4'], ['g(x)', '5', '1', '−2', '0', '3']]);
  const HP = '$h(x)=\\begin{cases}2x+1,&x<0\\\\5,&x=0\\\\x^2,&x>0\\end{cases}$';

  COURSE.addUnit({
    id: 'u2',
    num: 2,
    title: 'Exponential & Linear Change',
    blurb: 'Sequences, exponential functions, rewriting exponentials, modeling, choosing the best model, composition, inverse functions, logarithms, and their inverses.',
    sections: [
      /* ============================ 2.0 ============================ */
      {
        id: '2.0',
        title: 'Warm-Up: Tools You Need',
        blurb: 'Rate of change, concavity, and exponent rules: the stuff Unit 2 is built on.',
        flag: 'There were no 2.0 notes in your uploads, so this warm-up reviews ideas from your Quarter 1 notes (1.1–1.3) and the exponent rules that 2.4 depends on.',
        formulas: [
          ['Average rate of change', '\\dfrac{f(b)-f(a)}{b-a}'],
          ['Product rule', 'b^m\\cdot b^n=b^{m+n}'],
          ['Power rule', '(b^m)^n=b^{mn}'],
          ['Negative exponent', 'b^{-n}=\\dfrac{1}{b^n}'],
          ['Fraction exponent', 'b^{1/n}=\\sqrt[n]{b}'],
        ],
        mistakes: [
          'Subtracting in different orders on top and bottom of the rate of change formula.',
          'Thinking "concave up" means "going up". It means the slope is getting bigger.',
          'Multiplying exponents when you should add them: b² · b³ is b⁵, not b⁶.',
        ],
        lessons: [
          {
            t: 'Inputs, outputs & rate of change',
            body: [
              ['p', 'A function takes an **input** (the $x$, from the domain) and gives an **output** (the $y$, from the range).'],
              ['p', 'The **average rate of change** tells you how fast the output changes compared to the input. It is the same thing as **slope**.'],
              ['formula', '\\text{AROC}=\\dfrac{f(b)-f(a)}{b-a}', 'Change in output ÷ change in input'],
              ['vars', [['a, b', 'the two input values (start and end of the interval)'], ['f(a), f(b)', 'the outputs at those inputs']]],
              ['key', 'Positive rate: both go up together. Negative rate: when one goes up, the other goes down.'],
              ['ex', 'Easy example: $f(x)=x^2$ from $x=1$ to $x=3$', ['Find the outputs: $f(3)=9$ and $f(1)=1$.', 'Subtract outputs: $9-1=8$.', 'Subtract inputs: $3-1=2$.', 'Divide: $8\\div2=4$. On average the function goes up 4 for every 1 step right.']],
              ['ex', 'Harder example: from a table', ['$x$: 2, 6 and $f(x)$: 20, 8.', 'Change in output: $8-20=-12$.', 'Change in input: $6-2=4$.', 'Rate: $-12\\div4=-3$. Negative, so the function is falling.']],
              ['warn', 'Keep the order the same: if you do $f(b)-f(a)$ on top, do $b-a$ on the bottom.'],
            ],
            check: [
              { q: 'Find the average rate of change of $f(x)=x^2$ from $x=2$ to $x=5$.', type: 'num', a: 7, ex: '$f(5)=25$, $f(2)=4$. $(25-4)\\div(5-2)=21\\div3=7$.', h: ['Find f(5) and f(2) first.', 'f(5)=25 and f(2)=4. Now subtract.', '(25 − 4) ÷ (5 − 2)'], tag: 'Rate of change' },
              { q: 'A negative rate of change means…', type: 'mc', c: ['As input goes up, output goes up', 'As input goes up, output goes down', 'The output never changes', 'The graph is concave down'], a: 1, ex: 'Negative rate means the two quantities move in opposite directions.', tag: 'Rate of change' },
            ],
          },
          {
            t: 'Concavity: how the slope changes',
            body: [
              ['p', 'Concavity is about whether the **slope is speeding up or slowing down**.'],
              ['key', '**Concave up**: the rate of change is increasing (graph bends like a cup ∪).<br>**Concave down**: the rate of change is decreasing (graph bends like a frown ∩).'],
              ['graph', G([{ f: x => 0.4 * x * x, c: 1 }], { x: [-4, 4], y: [-1, 7], cap: 'Concave up: slopes get bigger left to right' })],
              ['graph', G([{ f: x => -0.4 * x * x + 6, c: 2 }], { x: [-4, 4], y: [-1, 7], cap: 'Concave down: slopes get smaller left to right' })],
              ['p', 'A **point of inflection** is where the concavity switches.'],
              ['key', 'Linear: the rate of change never changes (no concavity).<br>Quadratic: the rate of change changes by a constant amount.<br>Linear and quadratic functions have **no** inflection points.'],
              ['warn', 'Concave up does not mean "increasing". A graph can be falling and still be concave up, as long as it is falling more and more slowly.'],
              ['sum', ['Concave up = slope increasing', 'Concave down = slope decreasing', 'Inflection point = concavity changes']],
            ],
            check: [
              { q: 'The slopes of a graph are $-5, -3, -1, 1$ from left to right. The graph is…', type: 'mc', c: ['Concave up', 'Concave down', 'Linear', 'Not enough info'], a: 0, ex: 'The slopes are getting bigger (−5 → 1), so the rate of change is increasing: concave up.', h: ['Are the slopes getting bigger or smaller?', '−5, −3, −1, 1 is going up.', 'Increasing slope = concave up.'], tag: 'Concavity' },
              { q: 'True or false: a decreasing graph can be concave up.', type: 'tf', a: true, ex: 'True. If it is decreasing more and more slowly, the slope is increasing (e.g. −5 to −1), so it is concave up.', tag: 'Concavity' },
            ],
          },
          {
            t: 'Exponent rules (your 2.4 toolkit)',
            body: [
              ['p', 'Unit 2 is all about exponents, so these rules come up again and again.'],
              ['formula', 'b^m\\cdot b^n=b^{m+n}', 'Same base multiplied: ADD exponents'],
              ['formula', '(b^m)^n=b^{mn}', 'Power of a power: MULTIPLY exponents'],
              ['formula', 'b^{-n}=\\dfrac{1}{b^n}\\qquad b^0=1', 'Negative means flip; anything to the 0 is 1'],
              ['formula', 'b^{1/n}=\\sqrt[n]{b}', 'A fraction exponent is a root'],
              ['ex', 'Why does the product rule work?', ['$2^3\\cdot2^2=(2\\cdot2\\cdot2)(2\\cdot2)$', 'That is five 2s multiplied: $2^5$.', 'So $3+2=5$. You add because you are counting how many copies.']],
              ['ex', 'Mixed example: simplify $(9)^{x/2}$', ['Rewrite as a power of a power: $9^{x/2}=(9^{1/2})^x$.', '$9^{1/2}=\\sqrt9=3$.', 'So $9^{x/2}=3^x$.']],
              ['warn', '$2^{-3}$ is NOT negative. It equals $\\frac18$, a small positive number.'],
            ],
            check: [
              { q: 'Simplify $5^2\\cdot5^4$.', type: 'mc', c: ['$5^6$', '$5^8$', '$25^6$', '$5^{2/4}$'], a: 0, ex: 'Same base, multiplying: add the exponents. $2+4=6$.', tag: 'Exponent rules' },
              { q: '$4^{-2}=$ ? (type a fraction or decimal)', type: 'num', a: 0.0625, ex: '$4^{-2}=\\frac{1}{4^2}=\\frac1{16}=0.0625$.', h: ['Negative exponent means flip.', '4⁻² = 1 / 4²', '1/16'], tag: 'Exponent rules' },
              { q: '$(2^3)^x$ equals…', type: 'mc', c: ['$8^x$', '$6^x$', '$2^{3+x}$', '$5^x$'], a: 0, ex: '$(2^3)^x=8^x$ because $2^3=8$.', tag: 'Exponent rules' },
            ],
          },
        ],
        guided: [
          {
            title: 'Rate of change from a table', tag: 'Concavity',
            problem: 'Use the table: $x$ = 0, 1, 2, 3 and $f(x)$ = 1, 2, 5, 10. Find the average rate of change on each interval and decide the concavity.',
            steps: [
              { q: 'What is the question asking for first?', type: 'mc', c: ['The rate of change between neighboring points', 'The y-intercept', 'The domain', 'The largest output'], a: 0, ex: 'We need the slope between each pair of neighboring points, then we compare those slopes.' },
              { q: 'Rate of change from $x=0$ to $x=1$?', type: 'num', a: 1, ex: '$(2-1)\\div(1-0)=1$.', h: ['Change in output ÷ change in input', '(2 − 1) ÷ (1 − 0)', '1 ÷ 1'] },
              { q: 'Rate of change from $x=1$ to $x=2$?', type: 'num', a: 3, ex: '$(5-2)\\div1=3$.' },
              { q: 'Rate of change from $x=2$ to $x=3$?', type: 'num', a: 5, ex: '$(10-5)\\div1=5$.' },
              { q: 'The rates are 1, 3, 5. So the function is…', type: 'mc', c: ['Concave up', 'Concave down', 'Linear'], a: 0, ex: 'The rates are increasing, so the function is concave up. (They go up by 2 each time, which is a constant second difference, so it acts like a quadratic.)' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Rewrite with exponent rules', tag: 'Exponent rules',
            problem: 'Rewrite $27^{x/3}$ as $b^x$.',
            steps: [
              { q: 'Which rule turns $27^{x/3}$ into something simpler?', type: 'mc', c: ['Power of a power: $(27^{1/3})^x$', 'Product rule: $27^x\\cdot27^3$', 'Negative exponent', 'Subtract the exponents'], a: 0, ex: '$x/3=\\frac13\\cdot x$, so $27^{x/3}=(27^{1/3})^x$.' },
              { q: 'What is $27^{1/3}$ (the cube root of 27)?', type: 'num', a: 3, ex: '$3\\cdot3\\cdot3=27$, so the cube root is 3.' },
              { q: 'So $27^{x/3}=$', type: 'mc', c: ['$3^x$', '$9^x$', '$27^x$', '$81^x$'], a: 0, ex: '$27^{x/3}=3^x$.' },
            ],
          },
        ],
        independent: [
          { problem: 'Find the average rate of change of $g(x)=2x^2-1$ from $x=-1$ to $x=3$.', type: 'num', a: 4, tip: 'Plug both x-values into g first. Watch the negative.', h: ['Find g(3) and g(−1).', 'g(3)=17 and g(−1)=1.', '(17 − 1) ÷ (3 − (−1)) = 16 ÷ 4'], steps: ['$g(3)=2(9)-1=17$', '$g(-1)=2(1)-1=1$', '$\\frac{17-1}{3-(-1)}=\\frac{16}{4}=4$'], tag: 'Rate of change' },
          { problem: 'Simplify $\\dfrac{3^{x+2}}{3^x}$ to a single number.', type: 'num', a: 9, tip: 'Dividing with the same base: subtract exponents.', h: ['Same base dividing → subtract exponents.', '(x+2) − x = 2', '3² = 9'], steps: ['$3^{(x+2)-x}=3^2$', '$3^2=9$'], tag: 'Exponent rules' },
        ],
        quiz: [
          { q: 'Rate of change is the same as…', type: 'mc', c: ['Slope', 'Y-intercept', 'Domain', 'Range'], a: 0, ex: 'Average rate of change = slope between two points.', tag: 'Rate of change' },
          { q: 'Concave down means the rate of change is…', type: 'mc', c: ['Decreasing', 'Increasing', 'Zero', 'Negative'], a: 0, ex: 'Concave down = slope is getting smaller.', tag: 'Concavity' },
          { q: 'AROC of $f(x)=3x+7$ on any interval is…', type: 'num', a: 3, ex: 'A line has the same slope everywhere: 3.', tag: 'Rate of change' },
          { q: '$7^0=$', type: 'num', a: 1, ex: 'Anything (except 0) to the zero power is 1.', tag: 'Exponent rules' },
          { q: '$(5^2)^3=$', type: 'mc', c: ['$5^6$', '$5^5$', '$5^8$', '$25^5$'], a: 0, ex: 'Power of a power: multiply, $2\\cdot3=6$.', tag: 'Exponent rules' },
          { q: 'Which has NO inflection point?', type: 'mc', c: ['$y=x^2$', '$y=x^3$', '$y=x^3-3x$', 'A curve that changes from ∪ to ∩'], a: 0, ex: 'Quadratics never change concavity.', tag: 'Concavity' },
          { q: '$16^{1/2}=$', type: 'num', a: 4, ex: '$16^{1/2}=\\sqrt{16}=4$.', tag: 'Exponent rules' },
          { q: 'Slopes 8, 5, 2, −1 (left to right). The graph is…', type: 'mc', c: ['Concave down', 'Concave up', 'Linear'], a: 0, ex: 'Slopes are decreasing → concave down.', tag: 'Concavity' },
        ],
      },

      /* ============================ 2.1 ============================ */
      {
        id: '2.1',
        title: 'Arithmetic & Geometric Sequences',
        blurb: 'Common differences, common ratios, and writing the rule for the nth term.',
        formulas: [
          ['Arithmetic', 'a_n=a_k+(n-k)d'],
          ['Geometric', 'a_n=a_k\\cdot r^{\\,n-k}'],
          ['Find d from two terms', 'd=\\dfrac{a_n-a_k}{n-k}'],
          ['Find r from two terms', 'r^{\\,n-k}=\\dfrac{a_n}{a_k}'],
        ],
        mistakes: [
          'Mixing up $n$ (the position) with $a_n$ (the value at that position).',
          'Finding $d$ by subtracting the values but forgetting to divide by how many steps apart they are.',
          'For geometric, dividing instead of taking a root: if $r^3=27$, then $r=3$, not 9.',
          'Connecting the dots. A sequence graph is only separate points.',
        ],
        lessons: [
          {
            t: 'What is a sequence?',
            body: [
              ['p', 'A **sequence** is a list of numbers that follows a pattern. Each number is a **term**.'],
              ['p', 'When we graph a sequence we get **separate points**. We do NOT connect them, because there is no "term 2.5".'],
              ['key', '**Arithmetic**: you ADD the same number each time. That number is the **common difference** $d$.<br>**Geometric**: you MULTIPLY by the same number each time. That number is the **common ratio** $r$.'],
              ['ex', 'Arithmetic: 12, 7, 2, −3, …', ['Subtract neighbors: $7-12=-5$, $2-7=-5$, $-3-2=-5$.', 'Always −5, so it is arithmetic with $d=-5$.']],
              ['ex', 'Geometric: 20, 10, 5, 5/2, …', ['Divide neighbors: $10\\div20=\\frac12$, $5\\div10=\\frac12$.', 'Always ½, so it is geometric with $r=\\frac12$.']],
              ['ex', 'Neither: 1, 1, 2, 3, 5, 8, …', ['Differences: 0, 1, 1, 2, 3, not the same.', 'Ratios: 1, 2, 1.5, … not the same.', 'So it is neither (this one is the Fibonacci sequence).']],
              ['key', 'On a graph, arithmetic looks like a **line** of dots. Geometric looks like an **exponential curve** of dots.'],
              ['graph', G([], { pts: [[1, 1], [2, 3], [3, 5], [4, 7], [5, 9]], pts2: [[1, 1], [2, 2], [3, 4], [4, 8]], x: [0, 6], y: [0, 10], cap: 'Blue dots: arithmetic (+2). Pink dots: geometric (×2).' })],
            ],
            check: [
              { q: 'Is $5, 10, 20, 40, \\dots$ arithmetic, geometric, or neither?', type: 'mc', c: ['Arithmetic', 'Geometric', 'Neither'], a: 1, ex: 'Each term is ×2 the last one. Constant ratio → geometric.', h: ['Try subtracting neighbors. Are they equal?', 'Now try dividing neighbors.', '10÷5 = 20÷10 = 2'], tag: 'Identify sequence' },
              { q: 'Is $\\tfrac13, 1, \\tfrac53, \\tfrac73, 3, \\dots$ arithmetic, geometric, or neither?', type: 'mc', c: ['Arithmetic', 'Geometric', 'Neither'], a: 0, ex: 'Rewrite 1 as $\\frac33$ and 3 as $\\frac93$: $\\frac13,\\frac33,\\frac53,\\frac73,\\frac93$. Each time add $\\frac23$. Arithmetic.', h: ['Give everything a denominator of 3.', '1 = 3/3, 3 = 9/3', 'The tops go 1, 3, 5, 7, 9'], tag: 'Identify sequence' },
              { q: 'The sequence $b_n=\\dfrac{n+3}{2}$ is…', type: 'mc', c: ['Arithmetic with d = ½', 'Geometric with r = ½', 'Arithmetic with d = 3', 'Neither'], a: 0, ex: '$b_1=2, b_2=2.5, b_3=3$. You add ½ each time → arithmetic, $d=\\frac12$.', h: ['Plug in n = 1, 2, 3.', 'You get 2, 2.5, 3.', 'What do you add each time?'], tag: 'Identify sequence' },
            ],
          },
          {
            t: 'The arithmetic formula',
            body: [
              ['formula', 'a_n=a_k+(n-k)d', 'Start at a term you know, then add d for every step'],
              ['vars', [['n', 'the position you want (1st, 2nd, 10th…)'], ['a_n', 'the VALUE at position n'], ['k', 'the position of a term you already know'], ['a_k', 'the VALUE of that known term'], ['d', 'the common difference']]],
              ['p', '**Why it works:** to get from term $k$ to term $n$ you take $(n-k)$ steps, and each step adds $d$.'],
              ['ex', 'Easy: 6, 10, 14, 18, … find a rule and $a_{10}$', ['$d=10-6=4$.', 'Use the 1st term: $k=1$, $a_1=6$.', 'Rule: $a_n=6+(n-1)(4)$.', '$a_{10}=6+(9)(4)=42$.']],
              ['ex', 'Homework style: $a_3=7$ and $a_8=17$. Find $a_n$ and $a_{11}$.', ['The terms are $8-3=5$ steps apart.', 'The value grew by $17-7=10$.', 'So $d=10\\div5=2$.', 'Rule (using $k=3$): $a_n=7+(n-3)(2)$.', '$a_{11}=7+(8)(2)=23$.']],
              ['warn', 'Divide by the number of STEPS between the terms, not by the term numbers themselves.'],
              ['sum', ['Find d (subtract, then divide by steps)', 'Pick any known term for $a_k$', 'Plug into $a_n=a_k+(n-k)d$']],
            ],
            check: [
              { q: '$a_2=-3$ and $a_6=-9$. What is $d$?', type: 'num', a: -1.5, ex: 'Change in value: $-9-(-3)=-6$. Steps: $6-2=4$. $d=-6\\div4=-1.5$.', h: ['How many steps from term 2 to term 6?', '4 steps. The value changed by −6.', '−6 ÷ 4'], tag: 'Arithmetic formula' },
              { q: '$a_5=7$ and $d=-4$. Find $a_{11}$.', type: 'num', a: -17, ex: '$a_{11}=7+(11-5)(-4)=7-24=-17$.', h: ['Use k = 5.', 'a₁₁ = 7 + (11 − 5)(−4)', '7 + 6(−4)'], tag: 'Arithmetic formula' },
              { q: 'In $a_n=a_k+(n-k)d$, what does $a_n$ stand for?', type: 'mc', c: ['The value of the nth term', 'The position n', 'The common difference', 'The number of terms'], a: 0, ex: '$a_n$ is the value sitting at position $n$.', tag: 'Arithmetic formula' },
            ],
          },
          {
            t: 'The geometric formula',
            body: [
              ['formula', 'a_n=a_k\\cdot r^{\\,n-k}', 'Start at a known term, then multiply by r for every step'],
              ['vars', [['r', 'the common ratio (what you multiply by)'], ['n-k', 'the number of steps between the terms']]],
              ['p', '**Why the exponent?** Multiplying by $r$ three times is $r\\cdot r\\cdot r=r^3$. So $(n-k)$ steps means $r^{n-k}$.'],
              ['ex', 'Easy: 2, 6, 18, 54, … rule and 8th term', ['$r=6\\div2=3$.', 'Rule: $a_n=2\\cdot3^{\\,n-1}$.', '$a_8=2\\cdot3^7=2\\cdot2187=4374$.']],
              ['ex', 'Homework style: $g_3=4$ and $g_6=108$', ['Steps between: $6-3=3$, so $r^3=108\\div4=27$.', 'Undo the cube with a cube root: $r=3$.', 'Rule: $g_n=4\\cdot3^{\\,n-3}$.', 'First term: $g_1=4\\cdot3^{-2}=\\frac49$.']],
              ['warn', 'If the power is EVEN (like $r^6=64$), $r$ could be positive or negative ($r=2$ or $r=-2$). Check which one fits the problem.'],
              ['ex', 'Alternating: −2, 2, −2, 2, …', ['$2\\div(-2)=-1$, so $r=-1$.', 'Rule: $a_n=-2(-1)^{n-1}$.', 'A negative ratio makes the signs flip back and forth.']],
            ],
            check: [
              { q: '$g_2=1$ and $g_5=27$. What is $r$?', type: 'num', a: 3, ex: '$r^3=27\\div1=27$, so $r=3$.', h: ['How many steps from g₂ to g₅?', '3 steps, so r³ = 27 ÷ 1', 'What number cubed is 27?'], tag: 'Geometric formula' },
              { q: '$g_1=5$ and $r=-2$. Find $g_6$.', type: 'num', a: -160, ex: '$g_6=5(-2)^5=5(-32)=-160$.', h: ['g₆ = 5·(−2)^(6−1)', '(−2)⁵ = −32', '5 × (−32)'], tag: 'Geometric formula' },
              { q: 'If $r^3=27$, then $r=$', type: 'mc', c: ['3', '9', '27', '81'], a: 0, ex: 'Take the cube root: $3^3=27$.', tag: 'Geometric formula' },
            ],
          },
          {
            t: 'Graphs & word problems',
            body: [
              ['p', 'Read points off a sequence graph as $(n, a_n)$: position first, value second.'],
              ['graph', G([], { pts: [[0, 10], [1, 7], [2, 4], [3, 1]], x: [-1, 6], y: [-1, 11], cap: 'Points (0,10), (1,7), (2,4), (3,1): drops 3 each step → arithmetic, d = −3' })],
              ['ex', 'Auditorium: 18 seats in row 1, 21 in row 2, 24 in row 3…', ['Adding 3 each row: arithmetic, $d=3$.', '$a_n=18+(n-1)(3)$.', 'Row 15: $18+14(3)=60$ seats.']],
              ['ex', 'Zoo visitors: 3 million now, ×1.4 each year (year 0 = now)', ['Multiplying each year: geometric, $r=1.4$.', 'Since we start at year 0: $a_n=3(1.4)^n$.', 'Year 6: $3(1.4)^6\\approx22.59$ million.']],
              ['warn', 'Check where the counting starts. If the table starts at year 0, the starting value is $a_0$, so the exponent is just $n$.'],
            ],
            check: [
              { q: 'A theater has 24 seats in row 1 and 2 more in each row after. How many seats in row 30?', type: 'num', a: 82, ex: '$24+(30-1)(2)=24+58=82$.', h: ['Arithmetic: d = 2.', 'a₃₀ = 24 + (30 − 1)(2)', '24 + 58'], tag: 'Sequence word problems' },
              { q: 'Visitors (millions) by year 0,1,2,3: 4, 6, 9, 13.5. What is the ratio?', type: 'num', a: 1.5, ex: '$6\\div4=1.5$, $9\\div6=1.5$. Geometric with $r=1.5$.', tag: 'Sequence word problems' },
            ],
          },
        ],
        guided: [
          {
            title: 'Arithmetic: two terms given', tag: 'Arithmetic formula',
            problem: 'The 5th and 9th terms of an arithmetic sequence are 2 and −14. Find the first term, an explicit rule, and $a_{11}$.',
            steps: [
              { q: 'What is the question really asking?', type: 'mc', c: ['Find d, then build the rule', 'Find the ratio r', 'Add 2 and −14', 'Graph the points'], a: 0, ex: 'Every arithmetic rule needs a starting term and $d$. We have terms, so first we find $d$.' },
              { q: 'How many steps from term 5 to term 9?', type: 'num', a: 4, ex: '$9-5=4$ steps.', h: ['Subtract the positions.', '9 − 5'] },
              { q: 'How much did the value change from $a_5$ to $a_9$?', type: 'num', a: -16, ex: '$-14-2=-16$.' },
              { q: 'So $d=$', type: 'num', a: -4, ex: '$-16\\div4=-4$. Each step subtracts 4.', h: ['change in value ÷ steps', '−16 ÷ 4'] },
              { q: 'Which rule is correct?', type: 'mc', c: ['$a_n=2+(n-5)(-4)$', '$a_n=2+(n-1)(-4)$', '$a_n=-14+(n-5)(-4)$', '$a_n=2(-4)^{n-5}$'], a: 0, ex: 'Use the known term $a_5=2$, so $k=5$: $a_n=2+(n-5)(-4)$. (The rule $2+(n-1)(-4)$ is wrong: it treats 2 as the FIRST term, but 2 is the 5th term.)' },
              { q: 'Find the first term $a_1$.', type: 'num', a: 18, ex: '$a_1=2+(1-5)(-4)=2+16=18$.', h: ['Plug n = 1 into the rule.', '2 + (−4)(−4)', '2 + 16'] },
              { q: 'Find $a_{11}$.', type: 'num', a: -22, ex: '$a_{11}=2+(6)(-4)=-22$.' },
            ],
          },
          {
            title: 'Geometric: two terms given', tag: 'Geometric formula',
            problem: 'The 2nd and 5th terms of a geometric sequence are 2 and 54. Find $r$, the first term, a rule, and $g_6$.',
            steps: [
              { q: 'First step?', type: 'mc', c: ['Divide the terms to find $r^{\\text{steps}}$', 'Subtract the terms', 'Average the terms', 'Multiply the terms'], a: 0, ex: 'Geometric means multiplying, so we divide the terms: $\\frac{g_5}{g_2}=r^{3}$.' },
              { q: '$r^3=54\\div2=$ ?', type: 'num', a: 27, ex: '$54\\div2=27$.' },
              { q: 'So $r=$', type: 'num', a: 3, ex: 'Cube root of 27 is 3.', h: ['What number times itself 3 times is 27?', '3 × 3 × 3'] },
              { q: 'First term $g_1$? (fraction OK)', type: 'num', a: 2 / 3, ex: 'Go back one step from $g_2$: $2\\div3=\\frac23$.', h: ['g₁ is one step BEFORE g₂.', 'Going back means divide by r.', '2 ÷ 3'] },
              { q: 'Find $g_6$.', type: 'num', a: 162, ex: '$g_6=g_5\\cdot r=54\\cdot3=162$.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Read it off the graph', tag: 'Arithmetic formula',
            problem: 'A sequence graph shows the points (1, 12), (2, 9), (3, 6), (4, 3).',
            graph: G([], { pts: [[1, 12], [2, 9], [3, 6], [4, 3]], x: [0, 6], y: [-1, 13] }),
            steps: [
              { q: 'Arithmetic or geometric?', type: 'mc', c: ['Arithmetic', 'Geometric'], a: 0, ex: 'It goes down 3 every time (adding −3).' },
              { q: '$d=$', type: 'num', a: -3, ex: '$9-12=-3$.' },
              { q: 'Pick the rule', type: 'mc', c: ['$a_n=12+(n-1)(-3)$', '$a_n=12(-3)^{n-1}$', '$a_n=-3+(n-1)(12)$'], a: 0, ex: 'Start value 12 at n = 1, add −3 each step.' },
              { q: 'Find $a_{11}$', type: 'num', a: -18, ex: '$12+10(-3)=-18$.' },
            ],
          },
          {
            title: 'Geometric from a graph', tag: 'Geometric formula',
            problem: 'A sequence graph shows (1, 1), (4, 3), (7, 9).',
            graph: G([], { pts: [[1, 1], [4, 3], [7, 9]], x: [0, 9], y: [0, 11] }),
            steps: [
              { q: 'From $n=1$ to $n=4$ the value is multiplied by…', type: 'num', a: 3, ex: '$3\\div1=3$.' },
              { q: 'That took 3 steps, so $r^3=3$. Then $r=$', type: 'mc', c: ['$\\sqrt[3]{3}$', '1', '3', '9'], a: 0, ex: 'Undo the cube: $r=\\sqrt[3]3\\approx1.442$.' },
              { q: 'Rule:', type: 'mc', c: ['$g_n=1\\cdot(\\sqrt[3]3)^{\\,n-1}$', '$g_n=3^{n-1}$', '$g_n=1+(n-1)\\sqrt[3]3$'], a: 0, ex: 'Start value 1 at n = 1, multiply by ∛3 each step.' },
            ],
          },
        ],
        independent: [
          { problem: '−7, −3, 1, 5, … Find $a_{20}$.', type: 'num', a: 69, tip: 'Find d first, then use k = 1.', h: ['d = −3 − (−7)', 'd = 4', 'a₂₀ = −7 + 19(4)'], steps: ['$d=4$', '$a_n=-7+(n-1)(4)$', '$a_{20}=-7+76=69$'], tag: 'Arithmetic formula' },
          { problem: 'Geometric: $g_3=-12$ and $g_6=96$. Find $g_8$.', type: 'num', a: 384, tip: 'r³ can be negative. An odd root of a negative is negative.', h: ['r³ = 96 ÷ (−12)', 'r³ = −8, so r = −2', 'g₈ = 96·(−2)²'], steps: ['$r^3=-8\\Rightarrow r=-2$', '$g_8=g_6\\cdot r^2=96\\cdot4$', '$g_8=384$'], tag: 'Geometric formula' },
          { problem: 'Visitors (millions) by year: 4, 6, 9, 13.5, 20.25. Projected visitors in year 7?', type: 'num', a: 68.34, tol: 0.05, tip: 'The table starts at year 0.', h: ['Ratio: 6 ÷ 4', 'r = 1.5, starting value 4 at year 0', '4(1.5)⁷'], steps: ['$r=1.5$', '$a_n=4(1.5)^n$', '$a_7=4(1.5)^7\\approx68.34$ million'], tag: 'Sequence word problems' },
        ],
        quiz: [
          { q: '3, 7, 11, 15, … is…', type: 'mc', c: ['Arithmetic', 'Geometric', 'Neither'], a: 0, ex: 'Add 4 each time.', tag: 'Identify sequence' },
          { q: '81, 27, 9, 3, … common ratio?', type: 'mc', c: ['$\\frac13$', '3', '−54', '−3'], a: 0, ex: '$27\\div81=\\frac13$.', tag: 'Identify sequence' },
          { q: '$a_1=4$, $d=5$. $a_{10}=$', type: 'num', a: 49, ex: '$4+9(5)=49$.', tag: 'Arithmetic formula' },
          { q: '$g_1=3$, $r=2$. $g_5=$', type: 'num', a: 48, ex: '$3\\cdot2^4=48$.', tag: 'Geometric formula' },
          { q: 'A geometric sequence graphed looks…', type: 'mc', c: ['Exponential (curved)', 'Linear', 'Like a parabola', 'Flat'], a: 0, ex: 'Multiplying → exponential shape.', tag: 'Identify sequence' },
          { q: 'True or false: we connect the points on a sequence graph.', type: 'tf', a: false, ex: 'False. Only whole-number positions exist.', tag: 'Identify sequence' },
          { q: '$a_4=10$, $a_9=35$. $d=$', type: 'num', a: 5, ex: '$(35-10)\\div5=5$.', tag: 'Arithmetic formula' },
          { q: '−2, 2, −2, 2, … the 12th term is', type: 'num', a: 2, ex: '$-2(-1)^{11}=2$. Even positions are 2.', tag: 'Geometric formula' },
          { q: 'Rows: 20, 22, 24, … seats in row 13?', type: 'num', a: 44, ex: '$20+12(2)=44$.', tag: 'Sequence word problems' },
        ],
      },

      /* ============================ 2.2 ============================ */
      {
        id: '2.2',
        title: 'Change in Linear & Exponential Functions',
        blurb: 'Adding the same amount vs. multiplying by the same amount.',
        flag: 'No 2.2 worksheet was uploaded, so the practice here follows your 2.2 notes and the matching AP Precalc topic.',
        formulas: [
          ['Linear', 'f(x)=mx+b'],
          ['Exponential', 'f(x)=a\\cdot b^x'],
          ['Growth / decay', 'b>1\\text{ growth},\\quad 0<b<1\\text{ decay}'],
          ['Percent rate', 'b=1+r\\ \\text{(growth)},\\quad b=1-r\\ \\text{(decay)}'],
        ],
        mistakes: [
          'Calling something exponential because it grows fast. Check: is it MULTIPLYING by the same number?',
          'Writing 6% growth as $b=6$ or $b=0.06$. It is $b=1.06$.',
          'Forgetting that $a$ (starting value) is the output when $x=0$, not $x=1$.',
        ],
        lessons: [
          {
            t: 'Two ways to change',
            body: [
              ['formula', 'f(x)=mx+b', 'Linear: m = slope (added each step), b = starting value'],
              ['formula', 'f(x)=a\\cdot b^x', 'Exponential: a = starting value, b = base (multiplied each step)'],
              ['key', 'Linear: every step right **ADDS** $m$.<br>Exponential: every step right **MULTIPLIES** by $b$.'],
              ['p', 'This connects to 2.1: **arithmetic sequence = linear**, **geometric sequence = exponential**.'],
              ['graph', G([{ f: x => 2 * x + 1, c: 1 }, { f: x => Math.pow(2, x), c: 2 }], { x: [-1, 5], y: [-1, 20], cap: 'Blue: 2x + 1 (adds 2). Pink: 2ˣ (doubles). Exponential eventually wins.' })],
              ['key', 'If $b>1$: **growth**. If $0<b<1$: **decay**.'],
            ],
            check: [
              { q: '$f(x)=5(0.8)^x$ shows…', type: 'mc', c: ['Exponential decay', 'Exponential growth', 'Linear growth', 'Linear decay'], a: 0, ex: '$b=0.8$ is between 0 and 1 → decay.', tag: 'Growth vs decay' },
              { q: 'Which matches a geometric sequence?', type: 'mc', c: ['Exponential function', 'Linear function', 'Quadratic function'], a: 0, ex: 'Both multiply by a constant each step.', tag: 'Linear vs exponential' },
            ],
          },
          {
            t: 'Spotting it in a table',
            body: [
              ['p', 'With equal steps in $x$: check **differences** (subtract) and **ratios** (divide).'],
              ['table', [['x', '0', '1', '2', '3'], ['f(x)', '5', '8', '11', '14'], ['g(x)', '5', '10', '20', '40'], ['h(x)', '64', '32', '16', '8']]],
              ['ex', 'Read the table', ['$f$: differences are all 3 → **linear**, $f(x)=3x+5$.', '$g$: ratios are all 2 → **exponential growth**, $g(x)=5\\cdot2^x$.', '$h$: ratios are all ½ → **exponential decay**, $h(x)=64\\left(\\frac12\\right)^x$.']],
              ['warn', 'The $x$-steps must be equal before you compare. If $x$ jumps by 2, the ratio you see is $b^2$, not $b$.'],
            ],
            check: [
              { q: 'x: 0,1,2,3 and y: 2, 6, 18, 54. The function is…', type: 'mc', c: ['Exponential, $y=2\\cdot3^x$', 'Linear, $y=4x+2$', 'Exponential, $y=3\\cdot2^x$'], a: 0, ex: 'Ratios are 3, starting value 2.', tag: 'Linear vs exponential' },
              { q: 'x: 0,1,2 and y: 10, 7, 4. The slope is…', type: 'num', a: -3, ex: 'Subtracts 3 each step.', tag: 'Linear vs exponential' },
            ],
          },
          {
            t: 'Writing the function from two points',
            body: [
              ['ex', 'Linear through $(0,4)$ and $(2,36)$', ['$m=\\frac{36-4}{2-0}=16$.', 'Starting value $b=4$.', '$f(x)=16x+4$.']],
              ['ex', 'Exponential through $(0,4)$ and $(2,36)$', ['Starting value $a=4$.', 'Two steps multiply by $36\\div4=9$, so $b^2=9$.', '$b=3$, so $f(x)=4\\cdot3^x$.']],
              ['p', '**Why a root?** Two steps means multiplying by $b$ twice: $b\\cdot b=b^2$. To undo squaring, take the square root.'],
              ['warn', 'For exponential, DIVIDE the outputs; for linear, SUBTRACT the outputs.'],
            ],
            check: [
              { q: 'Exponential: $f(0)=2$ and $f(3)=250$. Find $b$.', type: 'num', a: 5, ex: '$b^3=250\\div2=125$, so $b=5$.', h: ['Divide outputs: 250 ÷ 2', 'b³ = 125', 'Cube root of 125'], tag: 'Write function' },
              { q: 'Linear: $f(0)=2$ and $f(3)=250$. Find the slope (decimal OK).', type: 'num', a: 248 / 3, tol: 0.01, ex: '$(250-2)\\div3\\approx82.67$.', tag: 'Write function' },
            ],
          },
          {
            t: 'Percent growth and decay',
            body: [
              ['p', 'Growing by $r$% means you keep 100% and add $r$%, so you multiply by $1+r$.'],
              ['formula', 'b=1+r\\quad\\text{or}\\quad b=1-r', 'r written as a decimal'],
              ['ex', 'Examples', ['Grows 6% → $b=1.06$.', 'Decays 15% → $b=1-0.15=0.85$.', '$b=1.314$ means growing 31.4% per step.']],
              ['warn', '$b=0.85$ means you KEEP 85%, i.e. you LOSE 15% each step.'],
            ],
            check: [
              { q: 'A car loses 12% of its value per year. $b=$', type: 'num', a: 0.88, ex: '$1-0.12=0.88$.', tag: 'Growth vs decay' },
              { q: '$y=200(1.045)^t$ grows by what percent per step?', type: 'mc', c: ['4.5%', '45%', '104.5%', '0.045%'], a: 0, ex: '$1.045-1=0.045=4.5\\%$.', tag: 'Growth vs decay' },
            ],
          },
        ],
        guided: [
          {
            title: 'Linear or exponential?', tag: 'Linear vs exponential',
            problem: 'A table shows $x$ = 0, 2, 4, 6 and $y$ = 3, 12, 48, 192. Decide the type and write the function.',
            steps: [
              { q: 'Are the $x$-steps equal?', type: 'mc', c: ['Yes, each step is 2', 'No'], a: 0, ex: 'Each step is +2, so we can compare.' },
              { q: 'Differences: $12-3=9$, $48-12=36$… Equal?', type: 'mc', c: ['No, so not linear', 'Yes, linear'], a: 0, ex: '9 and 36 are different.' },
              { q: 'Ratio $12\\div3=$', type: 'num', a: 4, ex: 'And $48\\div12=4$, $192\\div48=4$. Constant ratio → exponential.' },
              { q: 'That ratio is for a step of 2. So $b^2=4$ and $b=$', type: 'num', a: 2, ex: '$\\sqrt4=2$.', h: ['Two x-steps = multiply by b twice.', 'b² = 4', 'Square root'] },
              { q: 'Function:', type: 'mc', c: ['$y=3\\cdot2^x$', '$y=3\\cdot4^x$', '$y=4\\cdot3^x$', '$y=9x+3$'], a: 0, ex: 'Starting value 3 (at $x=0$), $b=2$. Check: $3\\cdot2^2=12$ ✓.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Percent model', tag: 'Growth vs decay',
            problem: 'A town has 8,000 people and grows 3% per year.',
            steps: [
              { q: 'Starting value $a=$', type: 'num', a: 8000, ex: 'The population at year 0.' },
              { q: 'Growth factor $b=$', type: 'num', a: 1.03, ex: '$1+0.03$.' },
              { q: 'Model:', type: 'mc', c: ['$P=8000(1.03)^t$', '$P=8000(0.03)^t$', '$P=8000+0.03t$', '$P=8000(3)^t$'], a: 0, ex: 'Multiply by 1.03 each year.' },
              { q: 'Population after 10 years (nearest whole)?', type: 'num', a: 10751, tol: 1, ex: '$8000(1.03)^{10}\\approx10751$.' },
            ],
          },
        ],
        independent: [
          { problem: 'Exponential function with $f(0)=6$ and $f(2)=1.5$. Find $b$.', type: 'num', a: 0.5, tip: 'Divide outputs, then square root.', h: ['b² = 1.5 ÷ 6', 'b² = 0.25', 'b = 0.5'], steps: ['$b^2=0.25$', '$b=0.5$', '$f(x)=6(0.5)^x$ (decay)'], tag: 'Write function' },
          { problem: 'A phone worth \\$900 loses 20% each year. Value after 3 years (dollars)?', type: 'num', a: 460.8, tol: 0.01, tip: 'Losing 20% means keeping 80%.', h: ['b = 0.80', 'V = 900(0.8)ᵗ', '900(0.8)³'], steps: ['$b=0.8$', '$900(0.8)^3=900(0.512)$', '$=\\$460.80$'], tag: 'Growth vs decay' },
        ],
        quiz: [
          { q: 'Linear functions change by a constant…', type: 'mc', c: ['Difference', 'Ratio', 'Exponent', 'Percent'], a: 0, ex: 'Same amount added each step.', tag: 'Linear vs exponential' },
          { q: '$y=3(1.2)^x$ is…', type: 'mc', c: ['Growth', 'Decay'], a: 0, ex: '$1.2>1$.', tag: 'Growth vs decay' },
          { q: 'Decays 30% per hour. $b=$', type: 'num', a: 0.7, ex: '$1-0.3$.', tag: 'Growth vs decay' },
          { q: 'In $f(x)=ab^x$, $a$ is…', type: 'mc', c: ['Starting value (output at x = 0)', 'The base', 'The slope', 'The asymptote'], a: 0, ex: '$f(0)=a\\cdot b^0=a$.', tag: 'Write function' },
          { q: 'y: 1, 4, 16, 64 (x up by 1). Ratio?', type: 'num', a: 4, ex: 'Each is ×4.', tag: 'Linear vs exponential' },
          { q: 'Exponential through (0, 5) and (1, 15): $b=$', type: 'num', a: 3, ex: '$15\\div5=3$.', tag: 'Write function' },
          { q: 'True or false: $y=4(0.95)^x$ grows 95% each step.', type: 'tf', a: false, ex: 'False: it keeps 95%, so it LOSES 5% each step.', tag: 'Growth vs decay' },
          { q: 'Arithmetic sequences match which function type?', type: 'mc', c: ['Linear', 'Exponential', 'Quadratic'], a: 0, ex: 'Both add a constant.', tag: 'Linear vs exponential' },
        ],
      },

      /* ============================ 2.3 ============================ */
      {
        id: '2.3',
        title: 'Exponential Functions',
        blurb: 'Shape, increasing/decreasing, concavity, and end-behavior limits.',
        formulas: [
          ['Form', 'f(x)=a\\cdot b^x,\\ b>0,\\ b\\ne1'],
          ['y-intercept', '(0,\\ a)'],
          ['Asymptote', 'y=0'],
          ['Limit notation', '\\lim_{x\\to\\infty}f(x)\\ \\text{and}\\ \\lim_{x\\to-\\infty}f(x)'],
        ],
        mistakes: [
          'Forgetting the negative in front: $-6(1.5)^x$ heads DOWN to $-\\infty$.',
          'Thinking $\\pi/4$ is bigger than 1. It is about 0.785, so that base means decay.',
          'Writing "left" and "right" backwards: left is $x\\to-\\infty$.',
        ],
        lessons: [
          {
            t: 'The shape of an exponential',
            body: [
              ['p', 'In $f(x)=a\\cdot b^x$: $a$ is where it crosses the $y$-axis, $b$ decides growth or decay.'],
              ['graph', G([{ f: x => 2 * Math.pow(3, x), c: 1 }], { x: [-4, 2.5], y: [-1, 12], asym: 0, cap: 'f(x) = 2(3)ˣ: crosses at (0, 2), hugs y = 0 on the left' })],
              ['key', 'Domain: all real numbers. Horizontal asymptote: $y=0$. The graph never touches 0.'],
              ['key', '**Outputs change proportionally:** equal steps in $x$ always multiply $y$ by the same factor. That is the test for "exponential".'],
            ],
            check: [
              { q: 'Where does $f(x)=7(0.4)^x$ cross the $y$-axis?', type: 'num', a: 7, ex: '$f(0)=7\\cdot1=7$.', tag: 'Exponential features' },
              { q: 'The horizontal asymptote of $y=3\\cdot2^x$ is…', type: 'mc', c: ['$y=0$', '$y=3$', '$y=2$', 'none'], a: 0, ex: '$2^x$ gets super close to 0 on the left.', tag: 'Exponential features' },
            ],
          },
          {
            t: 'Increasing, decreasing & concavity',
            body: [
              ['p', 'Two questions: Is $a$ positive or negative? Is $b$ bigger or smaller than 1?'],
              ['table', [['', 'b > 1', '0 < b < 1'], ['a > 0', 'increasing, concave up', 'decreasing, concave up'], ['a < 0', 'decreasing, concave down', 'increasing, concave down']]],
              ['key', 'Shortcut: **the sign of $a$ decides concavity.** $a>0$ → concave up. $a<0$ → concave down.'],
              ['graph', G([{ f: x => Math.pow(2, x), c: 1 }, { f: x => Math.pow(0.5, x), c: 2 }, { f: x => -Math.pow(2, x), c: 3 }, { f: x => -Math.pow(0.5, x), c: 4 }], { x: [-3, 3], y: [-8, 8], asym: 0, cap: 'Blue 2ˣ (inc, up) · Pink 0.5ˣ (dec, up) · Gold −2ˣ (dec, down) · Green −0.5ˣ (inc, down)' })],
              ['p', '**Why?** A negative $a$ flips the graph upside down, which turns a ∪ bend into a ∩ bend and flips increasing into decreasing.'],
            ],
            check: [
              { q: '$f(x)=-4(1.3)^x$ is…', type: 'mc', c: ['Decreasing, concave down', 'Increasing, concave up', 'Decreasing, concave up', 'Increasing, concave down'], a: 0, ex: '$a<0$ → concave down. $b>1$ flipped → decreasing.', h: ['Look at the sign of a first.', 'a < 0 → concave down.', 'b > 1 but flipped → decreasing.'], tag: 'Inc/dec & concavity' },
              { q: 'Which graph is increasing and concave down?', type: 'mc', g: true, c: ['A', 'B', 'C', 'D'], gopts: [
                G([{ f: x => Math.pow(2, x), c: 1 }], { x: [-3, 3], y: [-6, 6], asym: 0, small: 1 }),
                G([{ f: x => -Math.pow(0.5, x), c: 1 }], { x: [-3, 3], y: [-6, 6], asym: 0, small: 1 }),
                G([{ f: x => -Math.pow(2, x), c: 1 }], { x: [-3, 3], y: [-6, 6], asym: 0, small: 1 }),
                G([{ f: x => Math.pow(0.5, x), c: 1 }], { x: [-3, 3], y: [-6, 6], asym: 0, small: 1 })], a: 1, ex: 'B is $-(0.5)^x$: it rises toward 0 and bends like ∩.', tag: 'Inc/dec & concavity' },
            ],
          },
          {
            t: 'End behavior with limits',
            body: [
              ['p', 'End behavior asks: what does $y$ do at the far **left** ($x\\to-\\infty$) and far **right** ($x\\to\\infty$)?'],
              ['formula', '\\lim_{x\\to\\infty}f(x)=\\ ?', 'Read: "as x goes to infinity, f(x) goes to…"'],
              ['ex', '$h(x)=2(3)^x$', ['$b=3>1$: big $x$ makes $3^x$ huge, so $\\lim_{x\\to\\infty}h(x)=\\infty$.', 'Very negative $x$ makes $3^x$ tiny, so $\\lim_{x\\to-\\infty}h(x)=0$.']],
              ['ex', '$k(x)=5\\left(\\frac38\\right)^x$', ['$b<1$: decay. Right side: $\\lim_{x\\to\\infty}k(x)=0$.', 'Left side: $\\lim_{x\\to-\\infty}k(x)=\\infty$.']],
              ['ex', '$m(x)=-6\\left(\\frac32\\right)^x$', ['Growth shape, but flipped by the negative.', 'Right: $\\lim_{x\\to\\infty}m(x)=-\\infty$. Left: $\\lim_{x\\to-\\infty}m(x)=0$.']],
              ['key', 'One side always goes to **0** (the asymptote). The other side goes to $\\infty$ (if $a>0$) or $-\\infty$ (if $a<0$).'],
            ],
            check: [
              { q: '$n(x)=-7\\left(\\frac{\\pi}{4}\\right)^x$. What is $\\lim_{x\\to\\infty}n(x)$?', type: 'mc', c: ['0', '$\\infty$', '$-\\infty$', '−7'], a: 0, ex: '$\\pi/4\\approx0.785<1$: decay, so it goes to 0 on the right.', h: ['Is π/4 bigger or smaller than 1?', 'π/4 ≈ 0.785', 'Decay → right side goes to 0'], tag: 'End behavior' },
              { q: '$n(x)=-7\\left(\\frac{\\pi}{4}\\right)^x$. What is $\\lim_{x\\to-\\infty}n(x)$?', type: 'mc', c: ['$-\\infty$', '$\\infty$', '0'], a: 0, ex: 'Left side blows up, and $a=-7$ makes it head down: $-\\infty$.', tag: 'End behavior' },
            ],
          },
        ],
        guided: [
          {
            title: 'Full analysis', tag: 'Inc/dec & concavity',
            problem: 'Describe $f(x)=-3(0.6)^x$: increasing/decreasing, concavity, and both end-behavior limits.',
            graph: G([{ f: x => -3 * Math.pow(0.6, x), c: 1 }], { x: [-4, 5], y: [-12, 2], asym: 0 }),
            steps: [
              { q: 'Is $a$ positive or negative?', type: 'mc', c: ['Negative', 'Positive'], a: 0, ex: '$a=-3$.' },
              { q: 'So the concavity is…', type: 'mc', c: ['Concave down', 'Concave up'], a: 0, ex: 'Negative $a$ → concave down.' },
              { q: '$b=0.6$ is…', type: 'mc', c: ['Less than 1 (decay shape)', 'Greater than 1'], a: 0, ex: '0.6 < 1.' },
              { q: 'Decay shape flipped upside down is…', type: 'mc', c: ['Increasing', 'Decreasing'], a: 0, ex: 'Decay falls; flipped, it rises. Look at the graph: it climbs toward 0.' },
              { q: '$\\lim_{x\\to\\infty}f(x)=$', type: 'mc', c: ['0', '$\\infty$', '$-\\infty$'], a: 0, ex: '$0.6^x\\to0$, so $-3\\cdot0\\to0$.' },
              { q: '$\\lim_{x\\to-\\infty}f(x)=$', type: 'mc', c: ['$-\\infty$', '$\\infty$', '0'], a: 0, ex: '$0.6^x$ gets huge on the left, times −3 → $-\\infty$.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Sketch from a description', tag: 'End behavior',
            problem: 'As $x$ decreases without bound, the output decreases without bound. As $x$ increases without bound, the output gets close to 0.',
            steps: [
              { q: '$\\lim_{x\\to-\\infty}f(x)=$', type: 'mc', c: ['$-\\infty$', '0', '$\\infty$'], a: 0, ex: '"Decreases without bound" means $-\\infty$.' },
              { q: '$\\lim_{x\\to\\infty}f(x)=$', type: 'mc', c: ['0', '$\\infty$', '$-\\infty$'], a: 0, ex: 'Gets close to 0.' },
              { q: 'Which function fits?', type: 'mc', c: ['$f(x)=-2(0.5)^x$', '$f(x)=2(0.5)^x$', '$f(x)=-2(3)^x$', '$f(x)=2(3)^x$'], a: 0, ex: 'Decay base (0 on the right) with negative $a$ (down to $-\\infty$ on the left).' },
            ],
          },
        ],
        independent: [
          { problem: '$g(x)=4\\left(\\frac54\\right)^x$. Is it increasing or decreasing, and which way is it concave?', type: 'mc', c: ['Increasing, concave up', 'Decreasing, concave up', 'Increasing, concave down', 'Decreasing, concave down'], a: 0, tip: 'Check a’s sign, then whether b > 1.', h: ['a = 4 > 0 → concave up', 'b = 5/4 = 1.25 > 1', 'growth'], steps: ['$a>0$ → concave up', '$b=1.25>1$ → increasing'], tag: 'Inc/dec & concavity' },
          { problem: '$p(x)=-0.5(4)^x$. $\\lim_{x\\to\\infty}p(x)=$ ?', type: 'mc', c: ['$-\\infty$', '$\\infty$', '0', '−0.5'], a: 0, tip: 'Big x makes 4ˣ huge. Then multiply by a negative.', h: ['4ˣ → ∞', '−0.5 × huge', '→ −∞'], steps: ['$4^x\\to\\infty$', '$-0.5\\cdot\\infty\\to-\\infty$'], tag: 'End behavior' },
        ],
        quiz: [
          { q: '$y=6(2)^x$: y-intercept?', type: 'num', a: 6, ex: '$a=6$.', tag: 'Exponential features' },
          { q: '$y=-(3)^x$ is concave…', type: 'mc', c: ['Down', 'Up'], a: 0, ex: '$a=-1<0$.', tag: 'Inc/dec & concavity' },
          { q: '$y=10(0.2)^x$ is…', type: 'mc', c: ['Decreasing', 'Increasing'], a: 0, ex: '$a>0$, $b<1$.', tag: 'Inc/dec & concavity' },
          { q: '$\\lim_{x\\to-\\infty}5(2)^x=$', type: 'mc', c: ['0', '$\\infty$', '$-\\infty$', '5'], a: 0, ex: 'Left side of growth → 0.', tag: 'End behavior' },
          { q: '$\\lim_{x\\to-\\infty}5(0.5)^x=$', type: 'mc', c: ['$\\infty$', '0', '$-\\infty$'], a: 0, ex: 'Left side of decay blows up.', tag: 'End behavior' },
          { q: 'True or false: an exponential $ab^x$ can cross $y=0$.', type: 'tf', a: false, ex: '$b^x$ is never 0, so $ab^x$ never equals 0.', tag: 'Exponential features' },
          { q: 'Which graph shows $f(x)=3^x$?', type: 'mc', g: true, c: ['A', 'B', 'C'], gopts: [
            G([{ f: x => Math.pow(3, x), c: 1 }], { x: [-3, 2.5], y: [-2, 10], asym: 0, small: 1 }),
            G([{ f: x => Math.pow(1 / 3, x), c: 1 }], { x: [-2.5, 3], y: [-2, 10], asym: 0, small: 1 }),
            G([{ f: x => 3 * x + 1, c: 1 }], { x: [-3, 3], y: [-2, 10], small: 1 })], a: 0, ex: 'A rises, passes (0, 1) and hugs 0 on the left.', tag: 'Exponential features' },
          { q: 'Outputs that change ________ mean the function is exponential.', type: 'mc', c: ['Proportionally (same ratio)', 'By the same amount', 'Randomly'], a: 0, ex: 'Your notes: proportional change → exponential.', tag: 'Exponential features' },
        ],
      },

      /* ============================ 2.4 ============================ */
      {
        id: '2.4',
        title: 'Exponential Function Manipulation',
        blurb: 'Rewriting exponentials into the form y = a·bˣ.',
        flag: 'Your 2.4 notes section was empty, so these lessons are built from the 2.4 worksheet.',
        formulas: [
          ['Product property', 'b^{x+k}=b^k\\cdot b^x'],
          ['Power property', 'b^{cx}=(b^c)^x'],
          ['Root form', 'b^{x/c}=\\left(\\sqrt[c]{b}\\right)^x'],
          ['Negative exponent', 'b^{-x}=\\left(\\tfrac1b\\right)^x'],
        ],
        mistakes: [
          '$7^{x+2}$ is NOT $7^x+7^2$. It is $7^2\\cdot7^x=49\\cdot7^x$.',
          '$5(3)^{x-2}$: the leftover is $5\\cdot3^{-2}=\\frac59$, not $5-9$.',
          'Multiplying the outside number into the base: $2\\cdot4^x$ is NOT $8^x$.',
        ],
        lessons: [
          {
            t: 'Goal: get to y = a·bˣ',
            body: [
              ['p', 'Every problem in 2.4 asks the same thing: **rewrite it so the exponent is just $x$**.'],
              ['key', 'Final form: $y=a\\cdot b^x$ where $a$ is a number in front and $b$ is the base.'],
              ['formula', 'b^{x+k}=b^k\\cdot b^x', 'Product property: split a sum in the exponent'],
              ['p', '**Why?** From the exponent rules: $b^x\\cdot b^k=b^{x+k}$. We are just running it backwards.'],
              ['ex', 'Easy: $f(x)=7^{x+2}$', ['Split: $7^{x+2}=7^2\\cdot7^x$.', '$7^2=49$.', 'Answer: $f(x)=49\\cdot7^x$.']],
              ['ex', 'Subtraction: $g(x)=5^{x-1}$', ['Split: $5^{-1}\\cdot5^x$.', '$5^{-1}=\\frac15$.', 'Answer: $g(x)=\\frac15\\cdot5^x$.']],
              ['key', 'Cool fact: shifting an exponential left/right is the same as stretching it up/down.'],
            ],
            check: [
              { q: 'Rewrite $h(x)=2^{x+3}$ as $a\\cdot2^x$. $a=$', type: 'num', a: 8, ex: '$2^3=8$, so $h(x)=8\\cdot2^x$.', h: ['Split the exponent.', '2^(x+3) = 2³·2ˣ', '2³ = 8'], tag: 'Product property' },
              { q: '$k(x)=3^{x-3}$ equals…', type: 'mc', c: ['$\\frac1{27}\\cdot3^x$', '$27\\cdot3^x$', '$3^x-27$', '$-27\\cdot3^x$'], a: 0, ex: '$3^{-3}=\\frac1{27}$.', tag: 'Product property' },
            ],
          },
          {
            t: 'Power property: multiplied exponents',
            body: [
              ['formula', 'b^{cx}=(b^c)^x', 'A number times x in the exponent goes INTO the base'],
              ['ex', '$m(x)=3^{2x}$', ['$3^{2x}=(3^2)^x$.', '$=9^x$.']],
              ['ex', '$s(x)=5(2)^{3x}$', ['Leave the 5 alone.', '$2^{3x}=(2^3)^x=8^x$.', 'Answer: $s(x)=5\\cdot8^x$.']],
              ['p', 'Division in the exponent is a **root**:'],
              ['formula', 'b^{x/c}=\\left(b^{1/c}\\right)^x=\\left(\\sqrt[c]{b}\\right)^x', ''],
              ['ex', '$r(x)=4^{x/2}$ and $n(x)=8^{x/3}$', ['$4^{1/2}=\\sqrt4=2$, so $r(x)=2^x$.', '$8^{1/3}=\\sqrt[3]8=2$, so $n(x)=2^x$.']],
              ['ex', 'When it is not a perfect root: $8\\cdot9^{x/3}$', ['$9^{1/3}=\\sqrt[3]9$ (not a whole number).', 'Answer: $8\\left(\\sqrt[3]9\\right)^x$.']],
            ],
            check: [
              { q: '$5\\cdot3^{2x}=$', type: 'mc', c: ['$5\\cdot9^x$', '$45^x$', '$15^{2x}$', '$5\\cdot6^x$'], a: 0, ex: '$3^{2x}=9^x$. The 5 stays out front.', tag: 'Power property' },
              { q: '$9\\cdot4^{x/2}=a\\cdot b^x$. What is $b$?', type: 'num', a: 2, ex: '$4^{1/2}=2$, so $9\\cdot2^x$.', tag: 'Power property' },
            ],
          },
          {
            t: 'Negative exponents & putting it together',
            body: [
              ['formula', 'b^{-x}=\\left(\\tfrac1b\\right)^x', ''],
              ['ex', '$p(x)=3^{-2x}$', ['$3^{-2x}=(3^{-2})^x$.', '$3^{-2}=\\frac19$.', '$p(x)=\\left(\\frac19\\right)^x$.']],
              ['ex', 'Combo: $p(x)=2(4)^{x-1}$', ['Split: $2\\cdot4^{-1}\\cdot4^x$.', '$2\\cdot\\frac14=\\frac12$.', '$p(x)=\\frac12\\cdot4^x$.']],
              ['ex', 'Multiple choice style: $f(x)=4\\cdot36^x$', ['Try making the base 6: $36=6^2$.', '$36^x=6^{2x}$.', 'So $f(x)=4\\cdot6^{2x}$.']],
              ['ex', 'Going backwards: $a^2\\cdot4^x$ with base 16', ['$16^{x/2}=(16^{1/2})^x=4^x$.', 'So $a^2\\cdot4^x=a^2\\cdot16^{x/2}$.']],
              ['sum', ['Sum in exponent → split (product property)', 'Number × x → into the base (power)', 'x ÷ number → root', 'Negative → flip the base']],
            ],
            check: [
              { q: '$5\\cdot3^{2x}$ is the same as…', type: 'mc', c: ['$5\\cdot9^x$', '$25\\cdot3^x$', '$45^x$', '$25\\cdot9^x$'], a: 0, ex: '$3^{2x}=9^x$.', tag: 'Combining' },
              { q: '$6\\cdot25^{x/2}=6\\cdot b^x$. $b=$', type: 'num', a: 5, ex: '$\\sqrt{25}=5$.', tag: 'Combining' },
            ],
          },
        ],
        guided: [
          {
            title: 'Two moves in one', tag: 'Product property',
            problem: 'Rewrite $f(x)=5(3)^{x-2}$ in the form $a\\cdot b^x$.',
            steps: [
              { q: 'What is the problem in the exponent?', type: 'mc', c: ['There is a −2 added to x', 'x is multiplied', 'x is divided', 'Nothing'], a: 0, ex: 'We want the exponent to be just $x$, so we need to split off the −2.' },
              { q: 'Which property?', type: 'mc', c: ['Product: $3^{x-2}=3^{-2}\\cdot3^x$', 'Power: $(3^x)^{-2}$', 'Subtract: $3^x-3^2$'], a: 0, ex: 'A sum/difference in the exponent splits into a product.' },
              { q: '$3^{-2}=$ (fraction OK)', type: 'num', a: 1 / 9, ex: '$\\frac1{3^2}=\\frac19$.' },
              { q: 'Now $a=5\\cdot\\frac19=$', type: 'num', a: 5 / 9, ex: '$\\frac59$.' },
              { q: 'Final answer:', type: 'mc', c: ['$f(x)=\\frac59\\cdot3^x$', '$f(x)=45\\cdot3^x$', '$f(x)=\\frac53\\cdot3^x$', '$f(x)=5\\cdot3^x-9$'], a: 0, ex: '$a=\\frac59$, $b=3$.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Rewrite with a root', tag: 'Power property',
            problem: 'Rewrite $m(x)=7\\cdot16^{x/4}$ as $a\\cdot b^x$.',
            steps: [
              { q: 'The $x/4$ means…', type: 'mc', c: ['A 4th root of the base', 'Multiply the base by 4', 'Divide the answer by 4'], a: 0, ex: '$16^{x/4}=(16^{1/4})^x$.' },
              { q: '$16^{1/4}=$', type: 'num', a: 2, ex: '$2^4=16$.' },
              { q: 'Answer:', type: 'mc', c: ['$7\\cdot2^x$', '$7\\cdot4^x$', '$28^x$', '$14^x$'], a: 0, ex: '$7\\cdot2^x$.' },
            ],
          },
          {
            title: 'Negative base flip', tag: 'Combining',
            problem: 'Which is equivalent to $p(x)=2^{-3x}$?',
            steps: [
              { q: 'First, move the $-3$ into the base: $2^{-3}=$', type: 'num', a: 0.125, ex: '$\\frac18=0.125$.' },
              { q: 'So $p(x)=$', type: 'mc', c: ['$\\left(\\frac18\\right)^x$', '$-8^x$', '$(-8)^x$', '$-\\left(\\frac18\\right)^x$'], a: 0, ex: 'Negative exponent flips; it does not make anything negative.' },
            ],
          },
        ],
        independent: [
          { problem: 'Rewrite $q(x)=3(2)^{x+4}$ as $a\\cdot2^x$. Find $a$.', type: 'num', a: 48, tip: 'Split off the +4, then multiply into the 3.', h: ['2^(x+4) = 2⁴·2ˣ', '2⁴ = 16', '3 × 16'], steps: ['$3\\cdot2^4\\cdot2^x$', '$=48\\cdot2^x$'], tag: 'Product property' },
          { problem: 'Which is equivalent to $h(x)=10\\cdot27^{x/3}$?', type: 'mc', c: ['$10\\cdot3^x$', '$10\\cdot9^x$', '$30^x$', '$\\frac{10}{3}\\cdot27^x$'], a: 0, tip: 'x/3 → cube root.', h: ['27^(x/3) = (∛27)ˣ', '∛27 = 3', '10·3ˣ'], steps: ['$27^{1/3}=3$', '$h(x)=10\\cdot3^x$'], tag: 'Power property' },
          { problem: 'Rewrite $w(x)=4\\cdot5^{2x-1}$ as $a\\cdot b^x$. Find $a$ (decimal OK).', type: 'num', a: 0.8, tip: 'Split first, then use the power property.', h: ['5^(2x−1) = 5^(−1)·5^(2x)', '= (1/5)·25ˣ', '4 × 1/5'], steps: ['$5^{2x-1}=5^{-1}\\cdot(5^2)^x$', '$=\\frac15\\cdot25^x$', '$w(x)=\\frac45\\cdot25^x$'], tag: 'Combining' },
        ],
        quiz: [
          { q: '$7^{x+1}=$', type: 'mc', c: ['$7\\cdot7^x$', '$7^x+7$', '$8^x$', '$49^x$'], a: 0, ex: 'Split: $7^1\\cdot7^x$.', tag: 'Product property' },
          { q: '$2^{4x}=$', type: 'mc', c: ['$16^x$', '$8^x$', '$6^x$', '$2\\cdot4^x$'], a: 0, ex: '$(2^4)^x$.', tag: 'Power property' },
          { q: '$100^{x/2}=b^x$. $b=$', type: 'num', a: 10, ex: '$\\sqrt{100}=10$.', tag: 'Power property' },
          { q: '$6\\cdot2^{x-1}=a\\cdot2^x$. $a=$', type: 'num', a: 3, ex: '$6\\cdot\\frac12=3$.', tag: 'Product property' },
          { q: '$5^{-x}=$', type: 'mc', c: ['$\\left(\\frac15\\right)^x$', '$-5^x$', '$(-5)^x$'], a: 0, ex: 'Flip the base.', tag: 'Combining' },
          { q: 'True or false: $2\\cdot3^x=6^x$.', type: 'tf', a: false, ex: 'False. Try $x=2$: $2\\cdot9=18$ but $6^2=36$.', tag: 'Combining' },
          { q: '$4\\cdot36^x$ is equivalent to…', type: 'mc', c: ['$4\\cdot6^{2x}$', '$4\\cdot6^{x/2}$', '$2\\cdot6^{2x}$', '$144^x$'], a: 0, ex: '$36=6^2$.', tag: 'Combining' },
          { q: '$3^{x+2}=a\\cdot3^x$. $a=$', type: 'num', a: 9, ex: '$3^2=9$.', tag: 'Product property' },
        ],
      },

      /* ============================ 2.5 ============================ */
      {
        id: '2.5',
        title: 'Exponential Context & Data Modeling',
        blurb: 'Using exponential models for real situations, changing units, and regression.',
        formulas: [
          ['General form', 'y=a\\cdot b^x+k'],
          ['y-intercept', 'a+k'],
          ['Asymptote', 'y=k'],
          ['Change units', 'b_{\\text{new}}=b^{\\,(\\text{old units per new unit})}'],
        ],
        mistakes: [
          'Saying the growth rate is 1.07%. $b=1.07$ means **7%**.',
          'Using minutes when the question gives hours. Convert first (2 hours = 120 minutes).',
          'When changing per-week to per-day, using $b\\cdot\\frac17$ instead of $b^{1/7}$.',
          'Your notes say "b < 1 is decay". Remember $b$ must also be positive: $0<b<1$.',
        ],
        lessons: [
          {
            t: 'Reading an exponential model',
            body: [
              ['formula', 'y=a\\cdot b^x+k', 'from your notes'],
              ['vars', [['a', 'starting / initial value'], ['b', 'growth factor (multiplied each period)'], ['x', 'number of periods'], ['k', 'shifts the graph up/down; it is the horizontal asymptote']]],
              ['p', 'Plug in $x=0$: $b^0=1$, so the y-intercept is $a+k$.'],
              ['ex', 'Video views: $y=2150(1.08)^m$, $m$ = minutes, $0\\le m\\le180$', ['$a=2150$: people who had seen it at the start.', '$b=1.08$: grows **8% per minute**.', 'Domain $0\\le m\\le180$: the model only works for the first 180 minutes (3 hours).']],
              ['warn', 'The growth RATE is $b-1$. The growth FACTOR is $b$.'],
            ],
            check: [
              { q: '$y=1391(1.07)^m$ grows at what rate per minute?', type: 'mc', c: ['7%', '1.07%', '107%', '0.07%'], a: 0, ex: '$1.07-1=0.07=7\\%$.', tag: 'Read a model' },
              { q: '$y=4(0.5)^x+3$. Horizontal asymptote?', type: 'mc', c: ['$y=3$', '$y=0$', '$y=4$', '$y=7$'], a: 0, ex: '$k=3$.', tag: 'Read a model' },
              { q: '$y=4(0.5)^x+3$. What is the y-intercept?', type: 'num', a: 7, ex: '$a+k=4+3=7$.', tag: 'Read a model' },
            ],
          },
          {
            t: 'Using the model: predict & solve',
            body: [
              ['ex', 'Predict: $y=2150(1.08)^m$ after 1.5 hours', ['Convert: 1.5 hours = 90 minutes.', '$2150(1.08)^{90}\\approx2{,}190{,}667$ people.']],
              ['ex', 'Solve: when does it reach 500,000?', ['Set up: $2150(1.08)^m=500000$.', 'On the calculator: graph $Y_1=2150(1.08)^X$ and $Y_2=500000$, then use **intersect**.', 'Answer: $m\\approx70.8$ minutes.']],
              ['p', 'You can check without a calculator graph by trying values: $m=70$ gives about 470,000 (too small), $m=71$ gives about 508,000. So between 70 and 71.'],
              ['warn', 'Make sure your answer is inside the domain. If the domain stops at 180 minutes, an answer of 300 minutes is not valid.'],
            ],
            check: [
              { q: '$y=500(1.1)^t$. Value at $t=5$ (nearest whole)?', type: 'num', a: 805, tol: 1, ex: '$500(1.1)^5\\approx805.26$.', tag: 'Use a model' },
              { q: 'To solve $500(1.1)^t=2000$ on a calculator you…', type: 'mc', c: ['Graph both sides and find the intersection', 'Divide 2000 by 1.1', 'Subtract 500', 'Multiply 1.1 by t'], a: 0, ex: 'Intersect $Y_1=500(1.1)^X$ with $Y_2=2000$.', tag: 'Use a model' },
            ],
          },
          {
            t: 'Changing the time units',
            body: [
              ['p', 'If the rate is per WEEK but you want time in DAYS, the exponent has to count weeks: $t$ days $=\\frac t7$ weeks.'],
              ['ex', 'Followers grow 25% per week, 80 followers at $t=0$ days', ['Per week: $F=80(1.25)^{w}$.', 'Weeks $=\\frac t7$, so $F(t)=80(1.25)^{t/7}$.', 'Same as $80\\left(1.25^{1/7}\\right)^t\\approx80(1.0324)^t$, about 3.24% per day.']],
              ['ex', 'Months → years: $V=24.6(0.934)^m$', ['12 months in a year, so $m=12t$.', '$V=24.6(0.934)^{12t}=24.6\\left(0.934^{12}\\right)^t$.', '$0.934^{12}\\approx0.4407$, so $V\\approx24.6(0.4407)^t$.']],
              ['key', 'Bigger unit (months → years): raise $b$ to a power. Smaller unit (minutes → seconds): take a root, $b^{1/60}$.'],
            ],
            check: [
              { q: '$y=2150(1.08)^m$ with $m$ in minutes. For seconds $s$, $y=2150(b)^s$. $b=$', type: 'mc', c: ['$1.08^{1/60}$', '$1.08^{60}$', '$1.08\\div60$', '$1.08\\cdot60$'], a: 0, ex: '1 minute = 60 seconds, so $m=\\frac s{60}$ and $b=1.08^{1/60}\\approx1.00128$.', tag: 'Change units' },
              { q: 'Grows 31.4% per week, 100 followers at $t=0$ days. $F(t)=$', type: 'mc', c: ['$100(1.314)^{t/7}$', '$100(1.314)^{7t}$', '$100(0.314)^{t/7}$', '$100(1.314)^t$'], a: 0, ex: 't days = t/7 weeks.', tag: 'Change units' },
            ],
          },
          {
            t: 'Exponential regression',
            body: [
              ['p', 'Real data never fits perfectly. **Regression** finds the exponential curve that fits the data **best**.'],
              ['ex', 'On a TI-84', ['STAT → EDIT: put inputs in L1, outputs in L2.', 'STAT → CALC → **ExpReg** (choice 0).', 'Read $a$ and $b$. Write $y=a\\cdot b^x$, rounding to 3 decimals.']],
              ['ex', 'Using the result: website visitors $y=24.6(0.934)^m$ (millions, $m$ months)', ['When below 1 million? Solve $24.6(0.934)^m=1$.', 'Intersect: $m\\approx46.9$ months.', 'So during the 47th month, nearly 4 years after the start.']],
              ['warn', 'You cannot run ExpReg on this website. In practice here we give you the calculator output, and you interpret and use it.'],
            ],
            check: [
              { q: 'ExpReg gave $y=590(0.938)^x$ for deaths (thousands), $x$ = years since 2006. What does 0.938 mean?', type: 'mc', c: ['Deaths drop about 6.2% per year', 'Deaths drop 93.8% per year', 'Deaths grow 0.938% per year', 'There were 0.938 thousand deaths'], a: 0, ex: '$1-0.938=0.062$ → about 6.2% decrease each year.', tag: 'Regression' },
            ],
          },
        ],
        guided: [
          {
            title: 'Viral video model', tag: 'Use a model',
            problem: 'Views: $y=2150(1.08)^m$, $m$ = minutes since posting, $0\\le m\\le180$.',
            steps: [
              { q: 'What does $0\\le m\\le180$ tell us?', type: 'mc', c: ['The model is only valid for the first 180 minutes', 'There are 180 views', 'It grows 180%', 'It stops at 180 people'], a: 0, ex: 'It is a domain restriction on time.' },
              { q: 'Growth rate per minute (as a percent number)?', type: 'num', a: 8, ex: '$1.08-1=0.08=8\\%$.' },
              { q: 'How many minutes are in 1.5 hours?', type: 'num', a: 90, ex: '$1.5\\times60=90$.' },
              { q: 'Views after 1.5 hours? (nearest thousand, e.g. 2190000)', type: 'num', a: 2190667, tol: 1000, ex: '$2150(1.08)^{90}\\approx2{,}190{,}667$.' },
              { q: 'Minutes to reach 500,000 views (1 decimal)?', type: 'num', a: 70.8, tol: 0.15, ex: 'Intersect $Y_1=2150(1.08)^X$ and $Y_2=500000$: $X\\approx70.8$.', h: ['Graph both and intersect.', 'Try m = 70 and m = 71.', '≈ 70.8'] },
              { q: 'For seconds $s$, $b=1.08^{1/60}\\approx$ (5 decimals)', type: 'num', a: 1.00128, tol: 0.00002, ex: '$1.08^{1/60}\\approx1.00128$.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Followers by the day', tag: 'Change units',
            problem: 'An account grows 25% per week. At $t=0$ days it has 80 followers.',
            steps: [
              { q: 'Weekly growth factor $b=$', type: 'num', a: 1.25, ex: '$1+0.25$.' },
              { q: 'Model in days:', type: 'mc', c: ['$F(t)=80(1.25)^{t/7}$', '$F(t)=80(1.25)^{7t}$', '$F(t)=80(0.25)^{t/7}$'], a: 0, ex: '$t/7$ counts weeks.' },
              { q: 'Days to reach 1,000,000 followers (nearest whole day)?', type: 'num', a: 296, tol: 1, ex: 'Intersect: $t\\approx295.9$, so about 296 days.' },
            ],
          },
          {
            title: 'Regression output', tag: 'Regression',
            problem: 'ExpReg on site visitors gave $y=24.6(0.934)^m$, millions, $m$ months.',
            steps: [
              { q: 'Monthly percent decrease (1 decimal)?', type: 'num', a: 6.6, tol: 0.05, ex: '$1-0.934=0.066=6.6\\%$.' },
              { q: 'Months until below 1 million (1 decimal)?', type: 'num', a: 46.9, tol: 0.15, ex: 'Solve $24.6(0.934)^m=1$: $m\\approx46.9$.' },
              { q: 'Yearly factor $0.934^{12}\\approx$ (3 decimals)', type: 'num', a: 0.441, tol: 0.001, ex: '$0.934^{12}\\approx0.441$.' },
            ],
          },
        ],
        independent: [
          { problem: 'Bacteria: $B=300(1.15)^h$, $h$ hours. Bacteria after one day (nearest whole)?', type: 'num', a: 8588, tol: 2, tip: 'One day = 24 hours.', h: ['h = 24', '300(1.15)²⁴', '≈ 8588'], steps: ['$h=24$', '$300(1.15)^{24}\\approx8588$'], tag: 'Use a model' },
          { problem: 'Tea cools: $T=70(0.95)^m+20$ °C. What temperature does it approach?', type: 'num', a: 20, tip: 'What happens to (0.95)ᵐ for big m?', h: ['(0.95)ᵐ → 0', '70·0 + 20', 'k is the asymptote'], steps: ['$(0.95)^m\\to0$', '$T\\to20$ °C (room temperature)'], tag: 'Read a model' },
          { problem: 'A model grows 2% per month: $y=50(1.02)^m$. What is the yearly growth factor? (3 decimals)', type: 'num', a: 1.268, tol: 0.001, tip: '12 months = 1 year.', h: ['b_year = 1.02¹²', '≈ 1.268', 'That is ≈ 26.8% per year'], steps: ['$1.02^{12}\\approx1.268$', 'About 26.8% per year, not 24%'], tag: 'Change units' },
        ],
        quiz: [
          { q: '$y=a\\cdot b^x$: $a$ is the…', type: 'mc', c: ['Initial value', 'Growth factor', 'Asymptote', 'Rate'], a: 0, ex: 'Value at $x=0$.', tag: 'Read a model' },
          { q: '$y=800(0.9)^t$ decreases by…', type: 'mc', c: ['10% per period', '90% per period', '0.9% per period'], a: 0, ex: '$1-0.9=0.1$.', tag: 'Read a model' },
          { q: '$y=2(3)^x+5$: y-intercept?', type: 'num', a: 7, ex: '$2+5$.', tag: 'Read a model' },
          { q: 'Weekly factor 1.4 → daily model uses exponent…', type: 'mc', c: ['$t/7$', '$7t$', '$t+7$'], a: 0, ex: 't days = t/7 weeks.', tag: 'Change units' },
          { q: '$y=100(2)^x$, value at $x=4$?', type: 'num', a: 1600, ex: '$100\\cdot16$.', tag: 'Use a model' },
          { q: 'The calculator command for an exponential regression is…', type: 'mc', c: ['ExpReg', 'LinReg', 'QuadReg', 'Intersect'], a: 0, ex: 'STAT → CALC → ExpReg.', tag: 'Regression' },
          { q: 'True or false: $y=3(1.5)^x-4$ has asymptote $y=-4$.', type: 'tf', a: true, ex: '$k=-4$.', tag: 'Read a model' },
          { q: 'Monthly factor 0.9 → yearly factor $0.9^{12}\\approx$ (3 decimals)', type: 'num', a: 0.282, tol: 0.001, ex: '$0.9^{12}\\approx0.282$.', tag: 'Change units' },
        ],
      },

      /* ============================ 2.6 ============================ */
      {
        id: '2.6',
        title: 'Competing Function Model Validation',
        blurb: 'Linear vs quadratic vs exponential, residuals, and residual plots.',
        flag: 'Your notes define error as "the gap from the actual value". The 2.6 Day 2 worksheet asks for error AND residual separately, so this site uses error = predicted − actual and residual = actual − predicted. Check with your teacher that this matches class.',
        formulas: [
          ['Residual', '\\text{residual}=\\text{actual}-\\text{predicted}'],
          ['Error', '\\text{error}=\\text{predicted}-\\text{actual}'],
          ['Linear test', '\\text{constant 1st differences}'],
          ['Quadratic test', '\\text{constant 2nd differences}'],
          ['Exponential test', '\\text{constant ratios}'],
        ],
        mistakes: [
          'Doing predicted − actual for the residual. It is ACTUAL − predicted.',
          'Thinking a negative residual means the model is too small. Negative residual → the model guessed too BIG (overestimate).',
          'Saying a model is good because the residual plot has a nice pattern. A good residual plot has NO pattern.',
        ],
        lessons: [
          {
            t: 'Which model fits?',
            body: [
              ['key', '**Linear**: constant change in $y$ (1st differences equal).<br>**Quadratic**: constant 2nd differences.<br>**Exponential**: constant ratio in $y$.'],
              ['table', [['x', '0', '1', '2', '3', '4'], ['y', '1', '4', '9', '16', '25']]],
              ['ex', 'Test the table', ['1st differences: 3, 5, 7, 9. Not equal.', '2nd differences: 2, 2, 2. Equal!', 'So **quadratic**.']],
              ['p', 'Context clues help too:'],
              ['key', 'Same AMOUNT each time (e.g. +\\$2 per hour) → linear.<br>Same PERCENT each time (e.g. 10.4% per year) → exponential.<br>Goes up then down (or down then up) → quadratic.'],
              ['graph', G([], { pts: [[1, 9], [3, 7.1], [5, 1], [7, 7.2], [9, 9.1]], x: [0, 10], y: [0, 10], cap: 'Down then up: a quadratic model fits this data best' })],
            ],
            check: [
              { q: 'An investment grows about 10.4% per year. Best model?', type: 'mc', c: ['Exponential', 'Linear', 'Quadratic'], a: 0, ex: 'Constant percent growth = constant ratio → exponential.', tag: 'Choose a model' },
              { q: 'y-values 10, 7, 4, 1 (equal x-steps). Model?', type: 'mc', c: ['Linear', 'Quadratic', 'Exponential'], a: 0, ex: 'Differences all −3.', tag: 'Choose a model' },
            ],
          },
          {
            t: 'Residuals & errors',
            body: [
              ['formula', '\\text{residual}=\\text{actual}-\\text{predicted}', 'The vertical gap between the data point and the model'],
              ['key', 'Residual **positive** → actual was higher → model **underestimated**.<br>Residual **negative** → actual was lower → model **overestimated**.'],
              ['ex', 'Salary model $y=30.2+1.85x$ (thousands), actual at $x=4$ is 38.1', ['Predicted: $30.2+1.85(4)=37.6$.', 'Residual: $38.1-37.6=0.5$.', 'Error: $37.6-38.1=-0.5$.', 'Positive residual → **underestimate**.']],
              ['ex', 'Sun angle $a=-0.9h^2+10.8h+2.1$, actual at $h=10$ is 15°', ['Predicted: $-90+108+2.1=20.1$.', 'Residual: $15-20.1=-5.1$.', 'Negative → **overestimate**.']],
            ],
            check: [
              { q: 'Actual 52, predicted 55. Residual?', type: 'num', a: -3, ex: '$52-55=-3$.', tag: 'Residuals' },
              { q: 'The actual value was 52, but the model predicted 55. So the model…', type: 'mc', c: ['Overestimated', 'Underestimated', 'Was exact'], a: 0, ex: 'Negative residual → predicted too high.', tag: 'Residuals' },
            ],
          },
          {
            t: 'Residual plots',
            body: [
              ['p', 'A **residual plot** graphs each input against its residual. The x-axis is "residual = 0" (perfect prediction).'],
              ['key', '**No pattern** (random scatter above and below) → model is **appropriate**.<br>**Clear pattern** (curve, U-shape, fan) → model is **not appropriate**.'],
              ['graph', G([], { pts: [[1, 0.4], [2, -0.6], [3, 0.2], [4, -0.3], [5, 0.7], [6, -0.5], [7, 0.1], [8, -0.2]], x: [0, 9], y: [-2, 2], cap: 'Random scatter → good model' })],
              ['graph', G([], { pts: [[1, 1.5], [2, 0.5], [3, -0.4], [4, -0.9], [5, -0.9], [6, -0.4], [7, 0.5], [8, 1.5]], x: [0, 9], y: [-2, 2], cap: 'U-shaped pattern → bad model (it missed a curve)' })],
              ['ex', 'Reading a point in context: (62, 4.7) on a free-throw residual plot', ['Input 62 = a student 62 inches tall.', 'Residual 4.7 = actual − predicted.', 'Meaning: that student made 4.7 MORE shots than the model predicted.']],
              ['warn', 'Having points above and below the axis is not enough. They must also have no pattern.'],
            ],
            check: [
              { q: 'A residual plot shows a clear U shape. The model is…', type: 'mc', c: ['Not appropriate', 'Appropriate', 'Exponential'], a: 0, ex: 'Any clear pattern means the model missed something.', tag: 'Residual plots' },
              { q: 'Point (10, 97.34) on an insurance residual plot (years, dollars) means…', type: 'mc', c: ['A driver with 10 years paid \\$97.34 more than predicted', 'A driver paid \\$97.34', 'The model predicted \\$97.34 too much', '10 drivers paid \\$97.34'], a: 0, ex: 'Positive residual: actual was \\$97.34 above predicted.', tag: 'Residual plots' },
            ],
          },
        ],
        guided: [
          {
            title: 'Linear model & residual', tag: 'Residuals',
            problem: 'Population (billions) $t$ years since 1950. A calculator gives $P=2.42+0.077t$. The actual 1990 population was 5.32.',
            steps: [
              { q: 'What is $t$ for 1990?', type: 'num', a: 40, ex: '$1990-1950=40$.' },
              { q: 'Predicted population (2 decimals)?', type: 'num', a: 5.5, tol: 0.005, ex: '$2.42+0.077(40)=2.42+3.08=5.50$.' },
              { q: 'Residual = actual − predicted = ?', type: 'num', a: -0.18, tol: 0.005, ex: '$5.32-5.50=-0.18$.', h: ['actual − predicted', '5.32 − 5.50'] },
              { q: 'So the model…', type: 'mc', c: ['Overestimated 1990', 'Underestimated 1990'], a: 0, ex: 'Negative residual → overestimate.' },
              { q: 'What was the error (predicted − actual)?', type: 'num', a: 0.18, tol: 0.005, ex: '$5.50-5.32=0.18$.' },
            ],
          },
          {
            title: 'Which model?', tag: 'Choose a model',
            problem: 'Table: $x$ = −2, 0, 2, 5, 7 and $g(x)$ = 0.5, 1, 2, 5.6, 11.3.',
            graph: G([], { pts: [[-2, 0.5], [0, 1], [2, 2], [5, 5.6], [7, 11.3]], x: [-3, 8], y: [-1, 12] }),
            steps: [
              { q: 'Look at $x=-2,0,2$: the outputs go 0.5, 1, 2. Each step of 2…', type: 'mc', c: ['Doubles the output', 'Adds 0.5', 'Adds 1'], a: 0, ex: '$1\\div0.5=2$ and $2\\div1=2$.' },
              { q: 'Constant ratio suggests…', type: 'mc', c: ['Exponential', 'Linear', 'Quadratic'], a: 0, ex: 'And the scatterplot curves upward faster and faster.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Residual in context', tag: 'Residuals',
            problem: 'Sun angle model $a=-0.9h^2+10.8h+2.1$. At $h=4$ the actual angle was 31°.',
            steps: [
              { q: 'Predicted angle at $h=4$ (1 decimal)?', type: 'num', a: 30.9, tol: 0.05, ex: '$-0.9(16)+10.8(4)+2.1=-14.4+43.2+2.1=30.9$.' },
              { q: 'Residual (1 decimal)?', type: 'num', a: 0.1, tol: 0.05, ex: '$31-30.9=0.1$.' },
              { q: 'Over- or underestimate?', type: 'mc', c: ['Underestimate', 'Overestimate'], a: 0, ex: 'Positive residual → model was a bit low.' },
            ],
          },
          {
            title: 'Judge the residual plot', tag: 'Residual plots',
            problem: 'An exponential model\'s residual plot is shown.',
            graph: G([], { pts: [[1, -1.2], [2, -0.3], [3, 0.5], [4, 0.9], [5, 0.9], [6, 0.4], [7, -0.4], [8, -1.3]], x: [0, 9], y: [-2, 2] }),
            steps: [
              { q: 'Do you see a pattern?', type: 'mc', c: ['Yes, an upside-down U', 'No, random'], a: 0, ex: 'The points rise then fall.' },
              { q: 'Conclusion:', type: 'mc', c: ['Not appropriate, because there is a clear pattern', 'Appropriate, because there is a clear pattern', 'Appropriate, because points are above and below'], a: 0, ex: 'A pattern = the model missed something.' },
            ],
          },
        ],
        independent: [
          { problem: 'Model $y=12.5+3.2x$. Actual at $x=6$ is 30. Find the residual.', type: 'num', a: -1.7, tol: 0.005, tip: 'Predict first, then actual − predicted.', h: ['Predicted = 12.5 + 3.2(6)', '= 31.7', '30 − 31.7'], steps: ['Predicted: $31.7$', 'Residual: $30-31.7=-1.7$', 'Overestimate'], tag: 'Residuals' },
          { problem: 'Data rises, levels off, then falls. Best model?', type: 'mc', c: ['Quadratic', 'Linear', 'Exponential'], a: 0, tip: 'Which type can go up and come back down?', h: ['Linear only goes one way.', 'Exponential only goes one way.', 'A parabola turns around.'], steps: ['Only a quadratic changes direction.'], tag: 'Choose a model' },
          { problem: 'If an exponential model is appropriate, its residual plot should look…', type: 'mc', c: ['Randomly scattered, no pattern', 'Like an exponential curve', 'Like a straight line going up', 'All above the axis'], a: 0, tip: 'Good model = nothing left over.', h: ['A pattern means something was missed.', 'So a good plot has…', 'no pattern'], steps: ['Random scatter → appropriate'], tag: 'Residual plots' },
        ],
        quiz: [
          { q: 'Residual = ', type: 'mc', c: ['actual − predicted', 'predicted − actual', 'actual + predicted'], a: 0, ex: 'Actual minus predicted.', tag: 'Residuals' },
          { q: 'Positive residual means the model…', type: 'mc', c: ['Underestimated', 'Overestimated'], a: 0, ex: 'Actual was higher.', tag: 'Residuals' },
          { q: 'Constant 2nd differences → ', type: 'mc', c: ['Quadratic', 'Linear', 'Exponential'], a: 0, ex: 'Your notes: quadratic = constant 2nd change.', tag: 'Choose a model' },
          { q: 'Actual 100, predicted 92. Residual?', type: 'num', a: 8, ex: '$100-92$.', tag: 'Residuals' },
          { q: 'Good residual plot:', type: 'mc', c: ['No pattern', 'U shape', 'Straight line up', 'Exponential curve'], a: 0, ex: 'Random scatter.', tag: 'Residual plots' },
          { q: 'Constant ratio in y → ', type: 'mc', c: ['Exponential', 'Linear', 'Quadratic'], a: 0, ex: 'Same multiplier each step.', tag: 'Choose a model' },
          { q: 'True or false: points above and below the axis always means the model is good.', type: 'tf', a: false, ex: 'They also need to have no pattern.', tag: 'Residual plots' },
          { q: 'Model $y=5+2x$, actual at $x=3$ is 9. Residual?', type: 'num', a: -2, ex: 'Predicted 11; $9-11=-2$.', tag: 'Residuals' },
        ],
      },

      /* ============================ 2.7 ============================ */
      {
        id: '2.7',
        title: 'Composition of Functions',
        blurb: 'Plugging one function into another, from the inside out, plus domain and decomposition.',
        formulas: [
          ['Notation', '(f\\circ g)(x)=f(g(x))'],
          ['Order', '\\text{start INSIDE: find } g(x)\\text{ first, then plug into } f'],
          ['Not commutative', 'f(g(x))\\ne g(f(x))\\ \\text{(usually)}'],
          ['Domain check', '\\text{inside input allowed AND outside input allowed}'],
        ],
        mistakes: [
          'Working outside-in. In $f(g(3))$ you find $g(3)$ FIRST.',
          'Multiplying instead of plugging in: $f(g(x))$ is NOT $f(x)\\cdot g(x)$.',
          'Forgetting parentheses when substituting: $f(x)=x^2+1$ with $x-3$ gives $(x-3)^2+1$, not $x-3^2+1$.',
          'Only checking the simplified answer for domain. $f(g(x))=x-1$ looks like "all reals", but if $g(x)=\\sqrt x$ the domain is still $[0,\\infty)$.',
          'Assuming $f\\circ g$ and $g\\circ f$ are the same. They usually are not.',
        ],
        lessons: [
          {
            t: 'What is a composite function?',
            body: [
              ['p', 'A **composite function** feeds the **output** of one function in as the **input** of another.'],
              ['formula', '(f\\circ g)(x)=f(g(x))', 'Read it as "f of g of x". The little circle means "composed with", NOT multiply.'],
              ['key', 'Think of a factory line: $x$ goes into machine $g$ first. What comes out goes into machine $f$.'],
              ['key', '**Always start on the INSIDE.**<br>1. Find $g(x)$ first.<br>2. Plug that answer into $f$.'],
              ['ex', 'Easy: $f(x)=3x-5$ and $g(x)=2x+1$. Find $f(g(3))$.', ['Inside first: $g(3)=2(3)+1=7$.', 'Now use 7 as the input of $f$: $f(7)=3(7)-5=16$.', 'So $f(g(3))=16$.']],
              ['ex', 'Same functions, opposite order: $g(f(3))$', ['Inside first: $f(3)=3(3)-5=4$.', 'Then $g(4)=2(4)+1=9$.', '$g(f(3))=9$, which is NOT 16. Order matters!']],
              ['ex', 'A function with itself: $f(f(4))$', ['$f(4)=3(4)-5=7$.', '$f(7)=3(7)-5=16$.']],
              ['warn', '$(f\\circ g)(x)$ is NOT $f(x)\\cdot g(x)$. You plug in, you do not multiply.'],
              ['sum', ['Inside first, then outside', '$f\\circ g$ means $f(g(x))$', 'Switching the order usually changes the answer']],
            ],
            check: [
              { q: '$f(x)=2x+3$ and $g(x)=x^2-1$. Find $f(g(2))$.', type: 'num', a: 9, ex: 'Inside: $g(2)=4-1=3$. Then $f(3)=2(3)+3=9$.', h: ['Start inside: find g(2).', 'g(2) = 2² − 1 = 3', 'Now find f(3) = 2(3) + 3'], tag: 'Evaluate compositions' },
              { q: '$f(x)=2x+3$ and $g(x)=x^2-1$. Find $g(f(2))$.', type: 'num', a: 48, ex: 'Inside: $f(2)=7$. Then $g(7)=49-1=48$.', h: ['Now the inside is f.', 'f(2) = 2(2) + 3 = 7', 'g(7) = 7² − 1'], tag: 'Evaluate compositions' },
              { q: 'To find $(h\\circ k)(5)$, what do you do FIRST?', type: 'mc', c: ['Find $k(5)$', 'Find $h(5)$', 'Multiply $h(5)\\cdot k(5)$', 'Add $h(5)+k(5)$'], a: 0, ex: '$(h\\circ k)(5)=h(k(5))$. $k$ is on the inside, so start there.', tag: 'Evaluate compositions' },
            ],
          },
          {
            t: 'Composing with x: building a new function',
            body: [
              ['p', 'Instead of a number, you can plug a whole expression in. You get a brand new function.'],
              ['key', 'To find $f(g(x))$: take the rule for $f$ and replace EVERY $x$ with $(g(x))$, in parentheses.'],
              ['ex', 'Easy: $f(x)=3x+1$ and $g(x)=2x-5$', ['$f(g(x))=3(2x-5)+1$.', 'Distribute: $6x-15+1$.', '$f(g(x))=6x-14$.', 'Other order: $g(f(x))=2(3x+1)-5=6x-3$. Different!']],
              ['ex', 'From your notes: $f(x)=x^2+1$ and $g(x)=x-3$', ['$f(g(x))=(x-3)^2+1$.', 'Expand: $(x-3)^2=x^2-6x+9$.', '$f(g(x))=x^2-6x+10$.', '$g(f(x))=(x^2+1)-3=x^2-2$.']],
              ['p', '**Why parentheses?** The whole output of $g$ is what gets squared, not just part of it.'],
              ['ex', 'Plugging in a variable expression: $f(x)=4x-5$, find $f(3c)$', ['Replace $x$ with $3c$: $f(3c)=4(3c)-5$.', '$=12c-5$.']],
              ['warn', '$(x-3)^2$ is NOT $x^2+9$. Write it out: $(x-3)(x-3)=x^2-6x+9$.'],
            ],
            check: [
              { q: '$f(x)=x^2+2$ and $g(x)=x-4$. Which is $f(g(x))$?', type: 'mc', c: ['$x^2-8x+18$', '$x^2-2$', '$x^2+18$', '$x^2-8x+14$'], a: 0, ex: '$(x-4)^2+2=x^2-8x+16+2=x^2-8x+18$. ($x^2-2$ is $g(f(x))$.)', h: ['Replace x in f with (x − 4).', '(x − 4)² + 2', '(x − 4)² = x² − 8x + 16'], tag: 'Compose expressions' },
              { q: '$f(x)=x^2+2$ and $g(x)=x-4$. Which is $g(f(x))$?', type: 'mc', c: ['$x^2-2$', '$x^2-8x+18$', '$x^2+6$', '$x^2-4x+2$'], a: 0, ex: '$g(f(x))=(x^2+2)-4=x^2-2$.', tag: 'Compose expressions' },
              { q: '$f(x)=4x-5$. Which is $f(2a+1)$?', type: 'mc', c: ['$8a-1$', '$8a-5$', '$2a-4$', '$8a+4$'], a: 0, ex: '$4(2a+1)-5=8a+4-5=8a-1$.', tag: 'Compose expressions' },
            ],
          },
          {
            t: 'Tables, graphs & words (multiple representations)',
            body: [
              ['p', 'The functions might come as a **table**, a **graph**, an **equation**, or a **description in words**. The rule is the same: inside first.'],
              ['table', [['x', '−2', '0', '1', '3', '4'], ['g(x)', '5', '1', '−2', '0', '3']]],
              ['ex', 'Using the table: find $g(g(4))$', ['Inside: $g(4)=3$ (find 4 in the top row, read below it).', 'Outside: $g(3)=0$.', '$g(g(4))=0$.']],
              ['ex', 'When it is NOT defined: find $g(g(0))$', ['$g(0)=1$.', '$g(1)=-2$. OK that works: $g(g(0))=-2$.', 'But $g(g(-2))$: $g(-2)=5$, and 5 is not in the table, so $g(g(-2))$ is **not defined**.']],
              ['ex', 'Words: $k$ is $y=x^2$ shifted left 1 and up 2. Find $k(1)$.', ['Write the rule (from 1.12): $k(x)=(x+1)^2+2$.', '$k(1)=(2)^2+2=6$.']],
              ['ex', 'Piecewise: $h(x)=\\begin{cases}2x+1,&x<0\\\\5,&x=0\\\\x^2,&x>0\\end{cases}$. Find $h(g(1))$.', ['Inside: $g(1)=-2$.', '$-2<0$, so use the top piece: $h(-2)=2(-2)+1=-3$.']],
              ['key', 'If an inside answer is not an allowed input for the outside function (not in the table, off the graph, outside the domain), the composition is **not defined**.'],
            ],
            check: [
              { ctx: GT, q: 'Use the table of $g$. Find $g(g(1))$.', type: 'num', a: 5, ex: '$g(1)=-2$, then $g(-2)=5$.', h: ['Inside: find 1 in the top row.', 'g(1) = −2', 'Now find g(−2)'], tag: 'Tables & piecewise' },
              { ctx: GT, q: 'Use the table of $g$. What is $g(g(-2))$?', type: 'mc', c: ['Not defined', '5', '−2', '0'], a: 0, ex: '$g(-2)=5$, but 5 is not in the input row, so we cannot go on.', tag: 'Tables & piecewise' },
              { ctx: GT+'<br>'+HP, q: 'Use the table of $g$ and the function $h$. Find $h(g(4))$.', type: 'num', a: 9, ex: '$g(4)=3$. $3>0$ so use $x^2$: $h(3)=9$.', tag: 'Tables & piecewise' },
            ],
          },
          {
            t: 'Domain of a composite function',
            body: [
              ['p', 'The domain of $f(g(x))$ is every $x$ where BOTH steps work:'],
              ['key', '1. $x$ must be allowed in the **inside** function $g$.<br>2. The output $g(x)$ must be allowed in the **outside** function $f$.'],
              ['p', 'Things that cause problems: **square roots** (inside must be $\\ge0$) and **fractions** (bottom cannot be 0).'],
              ['ex', 'From your notes: $f(x)=x^2-1$, $g(x)=\\sqrt x$', ['$f(g(x))=(\\sqrt x)^2-1=x-1$.', 'It LOOKS like all reals, but step 1 needs $\\sqrt x$ to work: $x\\ge0$.', 'Domain: $[0,\\infty)$.']],
              ['ex', 'Other order: $g(f(x))=\\sqrt{x^2-1}$', ['Step 1: $x^2-1$ works for every $x$.', 'Step 2: the square root needs $x^2-1\\ge0$, so $x\\le-1$ or $x\\ge1$.', 'Domain: $(-\\infty,-1]\\cup[1,\\infty)$.']],
              ['ex', 'Harder: $f(x)=\\frac{1}{x-2}$, $g(x)=\\sqrt x$, find the domain of $f(g(x))=\\frac{1}{\\sqrt x-2}$', ['Step 1: $\\sqrt x$ needs $x\\ge0$.', 'Step 2: the bottom $\\sqrt x-2\\ne0$, so $\\sqrt x\\ne2$, so $x\\ne4$.', 'Domain: $[0,4)\\cup(4,\\infty)$.']],
              ['warn', 'Find the domain BEFORE you simplify, or you might lose a restriction.'],
            ],
            check: [
              { q: '$f(x)=x^2+3$ and $g(x)=\\sqrt{x-2}$. Domain of $f(g(x))$?', type: 'mc', c: ['$[2,\\infty)$', 'All real numbers', '$(2,\\infty)$', '$[0,\\infty)$'], a: 0, ex: '$f(g(x))=x+1$, but the inside $\\sqrt{x-2}$ needs $x\\ge2$. Domain $[2,\\infty)$.', h: ['Check the inside function first.', '√(x − 2) needs x − 2 ≥ 0', 'x ≥ 2, and 2 is allowed'], tag: 'Composite domain' },
              { q: '$f(x)=x^2+3$ and $g(x)=\\sqrt{x-2}$. What is the domain of $g(f(x))=\\sqrt{x^2+1}$?', type: 'mc', c: ['All real numbers', '$[1,\\infty)$', '$[-1,1]$', '$[0,\\infty)$'], a: 0, ex: '$x^2+1$ is always at least 1, so the square root always works.', tag: 'Composite domain' },
            ],
          },
          {
            t: 'Decomposition: working backwards',
            body: [
              ['p', '**Decomposition** means starting with $h(x)$ and finding $f$ and $g$ so that $h(x)=f(g(x))$. You will use this a lot in calculus.'],
              ['key', 'Look for the "inside chunk". That chunk is $g(x)$. Whatever is done TO the chunk is $f$.'],
              ['ex', 'Easy: $h(x)=(2x-1)^4$', ['The chunk inside the parentheses: $g(x)=2x-1$.', 'It gets raised to the 4th power: $f(x)=x^4$.', 'Check: $f(g(x))=(2x-1)^4$ ✓']],
              ['ex', 'From your notes: $h(x)=(x+1)^2-3(x+1)+4$', ['The chunk $x+1$ shows up twice: $g(x)=x+1$.', 'Replace each chunk with $x$: $f(x)=x^2-3x+4$.']],
              ['ex', '$h(x)=\\sqrt{x^3+1}$', ['$g(x)=x^3+1$ and $f(x)=\\sqrt x$.', 'Another correct answer: $g(x)=x^3$ and $f(x)=\\sqrt{x+1}$.', 'More than one answer can be right, as long as $f(g(x))$ gives back $h(x)$.']],
              ['warn', 'Don\'t make $g(x)=x$ and $f=h$. That is technically true but it is not what the question wants.'],
            ],
            check: [
              { q: '$y=|3x-2|$. Which works as $f(g(x))$?', type: 'mc', c: ['$g(x)=3x-2$, $f(x)=|x|$', '$g(x)=|x|$, $f(x)=3x-2$', '$g(x)=3x$, $f(x)=|x|-2$', '$g(x)=x-2$, $f(x)=|3x|$'], a: 0, ex: 'The chunk inside the absolute value is $3x-2$. Then take $|\\ |$ of it. (Swapping them, $g(x)=|x|$ and $f(x)=3x-2$, would give $3|x|-2$.)', tag: 'Decomposition' },
              { q: '$y=(x-3)^5+2$. Which works?', type: 'mc', c: ['$g(x)=x-3$, $f(x)=x^5+2$', '$g(x)=x^5+2$, $f(x)=x-3$', '$g(x)=x-3$, $f(x)=x^5$', '$g(x)=(x-3)^5$, $f(x)=x$'], a: 0, ex: '$f(g(x))=(x-3)^5+2$ ✓. Using just $f(x)=x^5$ would forget the $+2$.', tag: 'Decomposition' },
            ],
          },
        ],
        guided: [
          {
            title: 'Evaluate both orders', tag: 'Evaluate compositions',
            problem: '$f(x)=3x-4$ and $g(x)=x^2+2x-1$. Find $(g\\circ f)(1)$ and $(f\\circ g)(-3)$.',
            steps: [
              { q: 'What does $(g\\circ f)(1)$ mean?', type: 'mc', c: ['$g(f(1))$', '$f(g(1))$', '$g(1)\\cdot f(1)$', '$g(1)+f(1)$'], a: 0, ex: 'The function written closest to the input goes first: $g(f(1))$, so $f$ is inside.' },
              { q: 'Inside first: $f(1)=$', type: 'num', a: -1, ex: '$3(1)-4=-1$.', h: ['Plug 1 into f.', '3(1) − 4'] },
              { q: 'Now $g(-1)=$', type: 'num', a: -2, ex: '$(-1)^2+2(-1)-1=1-2-1=-2$.', h: ['Plug −1 into g. Use parentheses!', '(−1)² = 1, and 2(−1) = −2', '1 − 2 − 1'] },
              { q: 'Next, $(f\\circ g)(-3)$. Inside first: $g(-3)=$', type: 'num', a: 2, ex: '$(-3)^2+2(-3)-1=9-6-1=2$.', h: ['(−3)² = 9 (positive!)', '2(−3) = −6', '9 − 6 − 1'] },
              { q: 'Then $f(2)=$', type: 'num', a: 2, ex: '$3(2)-4=2$. So $(f\\circ g)(-3)=2$ and $(g\\circ f)(1)=-2$.' },
            ],
          },
          {
            title: 'Compose and find the domain', tag: 'Composite domain',
            problem: '$f(x)=\\dfrac{1}{x-1}$ and $g(x)=\\sqrt x$. Find $f(g(x))$ and $g(f(x))$ and state each domain.',
            steps: [
              { q: '$f(g(x))=$', type: 'mc', c: ['$\\dfrac{1}{\\sqrt x-1}$', '$\\sqrt{\\dfrac{1}{x-1}}$', '$\\dfrac{\\sqrt x}{x-1}$', '$\\dfrac{1}{\\sqrt{x-1}}$'], a: 0, ex: 'Replace the $x$ in $f$ with $\\sqrt x$.' },
              { q: 'Step 1 for the domain: the inside $\\sqrt x$ needs…', type: 'mc', c: ['$x\\ge0$', '$x>1$', '$x\\ne1$', 'nothing'], a: 0, ex: 'You can only square root numbers that are 0 or more.' },
              { q: 'Step 2: the bottom $\\sqrt x-1$ can\'t be 0. Which $x$ is NOT allowed?', type: 'num', a: 1, ex: '$\\sqrt x=1$ when $x=1$.' },
              { q: 'Domain of $f(g(x))$:', type: 'mc', c: ['$[0,1)\\cup(1,\\infty)$', '$(1,\\infty)$', '$[0,\\infty)$', '$(-\\infty,1)\\cup(1,\\infty)$'], a: 0, ex: 'Start at 0 (included), skip 1.' },
              { q: '$g(f(x))=\\sqrt{\\dfrac{1}{x-1}}$. The inside fraction must be positive, so the domain is…', type: 'mc', c: ['$(1,\\infty)$', '$[1,\\infty)$', '$[0,\\infty)$', 'All reals except 1'], a: 0, ex: '$\\frac1{x-1}$ is positive only when $x-1>0$, and $x=1$ breaks the fraction. Domain $(1,\\infty)$.' },
            ],
          },
          {
            title: 'Decompose a function', tag: 'Decomposition',
            problem: 'Find $f(x)$ and $g(x)$ so that $y=\\sqrt{x^2-5x}=f(g(x))$.',
            steps: [
              { q: 'What is the "inside chunk"?', type: 'mc', c: ['$x^2-5x$', '$\\sqrt x$', '$5x$', '$x^2$'], a: 0, ex: 'Everything under the square root is the chunk being worked on.' },
              { q: 'So $g(x)=x^2-5x$. What is done to the chunk?', type: 'mc', c: ['Square root', 'Square it', 'Subtract 5', 'Multiply by x'], a: 0, ex: 'The chunk goes under a square root.' },
              { q: 'So $f(x)=$', type: 'mc', c: ['$\\sqrt x$', '$x^2-5x$', '$\\sqrt{x^2}$', '$x-5$'], a: 0, ex: '$f(g(x))=\\sqrt{x^2-5x}$ ✓' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Exponential inside a composition', tag: 'Evaluate compositions',
            problem: '$h(x)=2(3)^x$ and $k(x)=4-x$. Find $h(k(3))$ and $k(h(0))$.',
            steps: [
              { q: '$k(3)=$', type: 'num', a: 1, ex: '$4-3=1$.' },
              { q: '$h(1)=$', type: 'num', a: 6, ex: '$2(3)^1=6$. So $h(k(3))=6$.' },
              { q: '$h(0)=$', type: 'num', a: 2, ex: '$2(3)^0=2\\cdot1=2$.' },
              { q: '$k(2)=$', type: 'num', a: 2, ex: '$4-2=2$. So $k(h(0))=2$.' },
            ],
          },
          {
            title: 'Two tables', tag: 'Tables & piecewise',
            problem: COURSE.tbl([['x','−2','−1','0','1','3','5'],['f(x)','3','0','4','−2','1','0']])+'<br>'+GT,
            steps: [
              { q: '$f(g(0))$: first $g(0)=$', type: 'num', a: 1, ex: 'Read $g$ at 0: 1.' },
              { q: 'Then $f(1)=$', type: 'num', a: -2, ex: 'So $f(g(0))=-2$.' },
              { q: '$g(f(3))=$', type: 'num', a: -2, ex: '$f(3)=1$, then $g(1)=-2$.' },
              { q: '$f(f(0))$ is…', type: 'mc', c: ['Not defined', '4', '1', '0'], a: 0, ex: '$f(0)=4$, but 4 is not an input in the $f$ table.' },
            ],
          },
          {
            title: 'Build f(g(x))', tag: 'Compose expressions',
            problem: '$f(x)=2x^2$ and $g(x)=x+3$. Find $f(g(x))$.',
            steps: [
              { q: 'Substitute:', type: 'mc', c: ['$2(x+3)^2$', '$2x^2+3$', '$(2x+3)^2$', '$2x+3$'], a: 0, ex: 'Every $x$ in $f$ becomes $(x+3)$.' },
              { q: '$(x+3)^2=$', type: 'mc', c: ['$x^2+6x+9$', '$x^2+9$', '$x^2+3x+9$', '$2x+6$'], a: 0, ex: '$(x+3)(x+3)=x^2+3x+3x+9$.' },
              { q: 'So $f(g(x))=$', type: 'mc', c: ['$2x^2+12x+18$', '$2x^2+6x+9$', '$2x^2+18$', '$4x^2+12x+18$'], a: 0, ex: 'Multiply each term by 2.' },
            ],
          },
        ],
        independent: [
          { problem: '$f(x)=4x-1$ and $g(x)=x^2-3x+2$. Find $g(f(1))$.', type: 'num', a: 2, tip: 'Inside first.', h: ['f(1) = 4(1) − 1', 'f(1) = 3', 'g(3) = 9 − 9 + 2'], steps: ['$f(1)=3$', '$g(3)=9-9+2=2$'], tag: 'Evaluate compositions' },
          { problem: '$f(x)=x^2-2$ and $g(x)=\\sqrt{x+1}$. Which is $f(g(x))$ with its domain?', type: 'mc', c: ['$x-1$, domain $[-1,\\infty)$', '$x-1$, all real numbers', '$\\sqrt{x^2-1}$, domain $[1,\\infty)$', '$x+1$, domain $[-1,\\infty)$'], a: 0, tip: 'Simplify, but keep the inside function\'s restriction.', h: ['(√(x+1))² − 2', '= x + 1 − 2 = x − 1', 'Inside needs x + 1 ≥ 0'], steps: ['$f(g(x))=(\\sqrt{x+1})^2-2=x-1$', 'Inside: $x+1\\ge0\\Rightarrow x\\ge-1$', 'Domain $[-1,\\infty)$'], tag: 'Composite domain' },
          { problem: 'Decompose $y=(x^3+1)^2$ as $f(g(x))$.', type: 'mc', c: ['$g(x)=x^3+1$, $f(x)=x^2$', '$g(x)=x^2$, $f(x)=x^3+1$', '$g(x)=x^3$, $f(x)=x^2+1$', '$g(x)=x+1$, $f(x)=x^6$'], a: 0, tip: 'What is inside the parentheses?', h: ['Find the chunk in parentheses.', 'g(x) = x³ + 1', 'The chunk is squared'], steps: ['Chunk: $g(x)=x^3+1$', 'Then square it: $f(x)=x^2$'], tag: 'Decomposition' },
          { problem: GT+'<br>'+HP+'<br>Find $h(g(1))$.', type: 'num', a: -3, tip: 'Pick the right piece of h by checking the sign of the input.', h: ['g(1) = −2', '−2 < 0, use 2x + 1', '2(−2) + 1'], steps: ['$g(1)=-2$', '$-2<0$ → $h(-2)=2(-2)+1=-3$'], tag: 'Tables & piecewise' },
        ],
        quiz: [
          { q: '$(f\\circ g)(x)$ means…', type: 'mc', c: ['$f(g(x))$', '$g(f(x))$', '$f(x)\\cdot g(x)$', '$f(x)+g(x)$'], a: 0, ex: 'f of g of x.', tag: 'Evaluate compositions' },
          { q: '$f(x)=x+5$, $g(x)=2x$. $f(g(3))=$', type: 'num', a: 11, ex: '$g(3)=6$, $f(6)=11$.', tag: 'Evaluate compositions' },
          { q: '$f(x)=x+5$ and $g(x)=2x$. Find $g(f(3))$.', type: 'num', a: 16, ex: '$f(3)=8$, $g(8)=16$.', tag: 'Evaluate compositions' },
          { q: 'True or false: $f(g(x))$ always equals $g(f(x))$.', type: 'tf', a: false, ex: 'Composition is not commutative.', tag: 'Evaluate compositions' },
          { q: '$f(x)=x^2$, $g(x)=x-1$. $f(g(x))=$', type: 'mc', c: ['$(x-1)^2$', '$x^2-1$', '$x-1^2$', '$x^3-x^2$'], a: 0, ex: 'Replace $x$ in $f$ with $(x-1)$.', tag: 'Compose expressions' },
          { ctx: GT, q: 'Use the table of $g$. Find $g(g(3))$.', type: 'num', a: 1, ex: '$g(3)=0$, $g(0)=1$.', tag: 'Tables & piecewise' },
          { q: 'Domain of $f(g(x))$ if $g(x)=\\sqrt x$ and $f(x)=x+7$?', type: 'mc', c: ['$[0,\\infty)$', 'All reals', '$(-7,\\infty)$', '$(0,\\infty)$'], a: 0, ex: 'The inside square root needs $x\\ge0$.', tag: 'Composite domain' },
          { q: '$y=(4x+1)^3$: a good choice for $g(x)$ is…', type: 'mc', c: ['$4x+1$', '$x^3$', '$4x$', '$(4x)^3$'], a: 0, ex: 'The inside chunk.', tag: 'Decomposition' },
          { q: '$h(x)=3(2)^x$, $k(x)=3-2x$. $h(k(2))=$ (fraction OK)', type: 'num', a: 1.5, ex: '$k(2)=-1$, $h(-1)=3\\cdot\\frac12=1.5$.', tag: 'Evaluate compositions' },
        ],
      },

      /* ============================ 2.8 ============================ */
      {
        id: '2.8',
        title: 'Inverse Functions',
        blurb: 'Undoing a function: swapping x and y, reflecting over y = x, and finding inverse equations.',
        formulas: [
          ['Notation', 'f^{-1}(x)'],
          ['Swap', 'f(a)=b \\iff f^{-1}(b)=a'],
          ['Points', '(a,b)\\to(b,a)'],
          ['Graph', '\\text{reflect over } y=x'],
          ['Check', 'f(f^{-1}(x))=f^{-1}(f(x))=x'],
        ],
        mistakes: [
          '$f^{-1}(x)$ is NOT $\\dfrac{1}{f(x)}$. The $-1$ means "inverse", not "flip the fraction".',
          'Forgetting to SWAP $x$ and $y$ before solving.',
          'For rational inverses: moving $y$ terms the wrong way, or forgetting to factor out $y$.',
          'Checking only one composition. BOTH $f(g(x))$ and $g(f(x))$ must equal $x$.',
        ],
        lessons: [
          {
            t: 'What an inverse does',
            body: [
              ['p', 'An **inverse function** runs a function backwards. It takes the output and gives back the input.'],
              ['formula', 'f(a)=b \\iff f^{-1}(b)=a', 'From your notes: if $f(3)=5$ then $f^{-1}(5)=3$'],
              ['key', 'To make an inverse: **swap** every input and output. The point $(a,b)$ becomes $(b,a)$.'],
              ['ex', 'From a table', ['$f$: $x$ = 1, 3, 6, 10 and $y$ = 4, 0, −2, 7.', 'Swap the rows: $f^{-1}$ has $x$ = 4, 0, −2, 7 and $y$ = 1, 3, 6, 10.', 'So $f^{-1}(0)=3$, because $f(3)=0$.']],
              ['warn', '$f^{-1}$ does not mean $\\frac1f$. It is a name for "the inverse of $f$".'],
            ],
            check: [
              { q: '$f(4)=-7$. What is $f^{-1}(-7)$?', type: 'num', a: 4, ex: 'Swap: the inverse sends $-7$ back to $4$.', tag: 'Inverse pairs' },
              { q: 'The point $(2,-3)$ is on $f$. Which point is on $f^{-1}$?', type: 'mc', c: ['$(-3,2)$', '$(2,3)$', '$(-2,3)$', '$(3,-2)$'], a: 0, ex: 'Swap x and y.', tag: 'Inverse pairs' },
            ],
          },
          {
            t: 'When does an inverse exist?',
            body: [
              ['p', 'From your notes: a function is **invertible** if each output comes from only ONE input.'],
              ['key', 'Easy test: if the graph goes only up (or only down) the whole time, it is invertible. If it turns around, some y-values get hit twice, so it is NOT invertible.'],
              ['graph', G([{ f: x => x * x * x + 2, c: 1 }, { f: x => x * x * x - 2 * x, c: 2 }], { x: [-2.5, 2.5], y: [-5, 7], cap: 'Blue $x^3+2$: always increasing, invertible. Pink $x^3-2x$: turns around, not invertible.' })],
              ['p', 'You can **restrict the domain** to keep just one piece that only goes one way.'],
              ['ex', '$f(x)=x^2$', ['$f(2)=4$ and $f(-2)=4$. Two inputs give 4, so not invertible.', 'Keep only the right half: domain $[0,\\infty)$.', 'Now it only increases, so it is invertible there.']],
            ],
            check: [
              { q: 'Which function is invertible on all real numbers?', type: 'mc', c: ['$f(x)=x^3+1$', '$f(x)=x^2$', '$f(x)=|x|$', '$f(x)=x^2-4x$'], a: 0, ex: '$x^3+1$ always increases. The others turn around.', tag: 'Invertible' },
              { q: 'To make $f(x)=(x-2)^2$ invertible, restrict the domain to…', type: 'mc', c: ['$[2,\\infty)$', '$[0,\\infty)$', '$(-\\infty,0]$', 'all reals'], a: 0, ex: 'The turn is at $x=2$. Keep one side of it.', tag: 'Invertible' },
            ],
          },
          {
            t: 'Graphs of inverses',
            body: [
              ['key', 'The graph of $f^{-1}$ is the graph of $f$ **reflected over the line $y=x$**.'],
              ['graph', G([{ f: x => 2 * x + 1, c: 1 }, { f: x => (x - 1) / 2, c: 2 }, { f: x => x, c: 3 }], { x: [-4, 5], y: [-4, 5], cap: 'Blue $f(x)=2x+1$. Pink $f^{-1}(x)=\\frac{x-1}{2}$. Gold: the mirror line $y=x$.' })],
              ['p', 'Steps from your notes to sketch an inverse:'],
              ['ex', 'Key points', ['1. List the key points of $f$ in a table: $(-2,-1)$, $(-1,2)$, $(2,1)$, $(4,3)$.', '2. Switch $x$ and $y$: $(-1,-2)$, $(2,-1)$, $(1,2)$, $(3,4)$.', '3. Plot the new points and connect them in the same order.']],
            ],
            check: [
              { q: 'The graph of an inverse is a reflection over…', type: 'mc', c: ['The line $y=x$', 'The x-axis', 'The y-axis', 'The origin'], a: 0, ex: 'Swapping x and y mirrors across $y=x$.', tag: 'Inverse graphs' },
            ],
          },
          {
            t: 'Finding an inverse equation',
            body: [
              ['key', 'Steps from your notes:<br>1. **Switch** $x$ and $y$.<br>2. **Solve** for $y$.<br>3. Write it as $f^{-1}(x)=$.'],
              ['ex', 'Your example: $f(x)=3x-7$', ['$y=3x-7$.', 'Switch: $x=3y-7$.', 'Add 7: $x+7=3y$. Divide by 3: $y=\\frac{x+7}{3}$.', '$f^{-1}(x)=\\dfrac{x+7}{3}$.']],
              ['ex', 'Harder: $f(x)=-3x+2$', ['Switch: $x=-3y+2$.', 'Subtract 2: $x-2=-3y$.', 'Divide by $-3$: $y=\\frac{x-2}{-3}=\\frac{2-x}{3}$.']],
              ['p', '**Why does it work?** Each step undoes what $f$ did, in reverse order. $f$ multiplies by 3 then subtracts 7, so the inverse adds 7 then divides by 3.'],
            ],
            check: [
              { q: 'Inverse of $f(x)=4x-9$?', type: 'mc', c: ['$\\dfrac{x+9}{4}$', '$\\dfrac{x-9}{4}$', '$4x+9$', '$\\dfrac{1}{4x-9}$'], a: 0, ex: 'Switch: $x=4y-9$ → $x+9=4y$ → $y=\\frac{x+9}{4}$.', tag: 'Inverse equations' },
              { q: 'Inverse of $f(x)=x^3+1$?', type: 'mc', c: ['$\\sqrt[3]{x-1}$', '$\\sqrt[3]{x}-1$', '$x^3-1$', '$\\sqrt[3]{x+1}$'], a: 0, ex: 'Switch: $x=y^3+1$ → $x-1=y^3$ → $y=\\sqrt[3]{x-1}$.', tag: 'Inverse equations' },
            ],
          },
          {
            t: 'Inverses of rational functions',
            body: [
              ['p', 'When $x$ shows up on top AND bottom, there are a few more steps (from your notes):'],
              ['key', '1. Switch $x$ and $y$.<br>2. Multiply both sides by the bottom.<br>3. Move all $y$ terms to the left, everything else to the right.<br>4. Factor out $y$.<br>5. Divide.<br>6. Write $f^{-1}(x)=$.'],
              ['ex', '$f(x)=\\dfrac{2x+1}{x-3}$', ['Switch: $x=\\dfrac{2y+1}{y-3}$.', 'Multiply: $x(y-3)=2y+1$ → $xy-3x=2y+1$.', 'Move: $xy-2y=3x+1$.', 'Factor: $y(x-2)=3x+1$.', 'Divide: $f^{-1}(x)=\\dfrac{3x+1}{x-2}$.']],
              ['warn', 'When you move a term across the equals sign, change its sign.'],
            ],
            check: [
              { q: 'In $x(y+1)=y-4$, after distributing you get…', type: 'mc', c: ['$xy+x=y-4$', '$xy+1=y-4$', '$x+y=y-4$'], a: 0, ex: 'Multiply $x$ by both $y$ and $1$.', tag: 'Rational inverses' },
            ],
          },
          {
            t: 'Checking if two functions are inverses',
            body: [
              ['key', '$f$ and $g$ are inverses only if $f(g(x))=x$ AND $g(f(x))=x$. (This uses composition from 2.7!)'],
              ['ex', 'Your example: $f(x)=2x-3$, $g(x)=\\frac12x+\\frac32$', ['$f(g(x))=2\\left(\\frac12x+\\frac32\\right)-3=x+3-3=x$ ✓', '$g(f(x))=\\frac12(2x-3)+\\frac32=x-\\frac32+\\frac32=x$ ✓', 'Both give $x$, so they ARE inverses.']],
              ['ex', 'Not inverses: $f(x)=2x+1$, $g(x)=\\frac x2-1$', ['$f(g(x))=2\\left(\\frac x2-1\\right)+1=x-2+1=x-1$.', 'That is not $x$, so they are NOT inverses.']],
            ],
            check: [
              { q: 'Are $f(x)=3x+4$ and $g(x)=\\dfrac{x-4}{3}$ inverses?', type: 'mc', c: ['Yes', 'No'], a: 0, ex: '$f(g(x))=3\\cdot\\frac{x-4}{3}+4=x$ and $g(f(x))=\\frac{3x+4-4}{3}=x$.', tag: 'Verify inverses' },
            ],
          },
        ],
        guided: [
          {
            title: 'Rational inverse', tag: 'Rational inverses',
            problem: 'Find the inverse of $f(x)=\\dfrac{x-4}{x+1}$.',
            steps: [
              { q: 'Step 1, switch $x$ and $y$:', type: 'mc', c: ['$x=\\dfrac{y-4}{y+1}$', '$y=\\dfrac{x-4}{x+1}$', '$x=\\dfrac{y+1}{y-4}$'], a: 0, ex: 'Every $x$ becomes $y$, and $f(x)$ becomes $x$.' },
              { q: 'Step 2, multiply by the bottom:', type: 'mc', c: ['$xy+x=y-4$', '$xy+1=y-4$', '$x=y-4$'], a: 0, ex: '$x(y+1)=y-4$, then distribute.' },
              { q: 'Step 3, move $y$ terms left and the rest right:', type: 'mc', c: ['$xy-y=-x-4$', '$xy+y=x-4$', '$xy-y=x+4$'], a: 0, ex: 'Subtract $y$ from both sides and subtract $x$ from both sides.' },
              { q: 'Step 4, factor out $y$:', type: 'mc', c: ['$y(x-1)=-x-4$', '$y(x+1)=-x-4$', '$y(x-1)=x+4$'], a: 0, ex: '$xy-y=y(x-1)$.' },
              { q: 'Step 5, divide:', type: 'mc', c: ['$f^{-1}(x)=\\dfrac{-x-4}{x-1}$', '$f^{-1}(x)=\\dfrac{x+4}{x-1}$', '$f^{-1}(x)=\\dfrac{x-1}{-x-4}$'], a: 0, ex: 'Same as $-\\dfrac{x+4}{x-1}$.' },
            ],
          },
          {
            title: 'Linear inverse', tag: 'Inverse equations',
            problem: 'Find the inverse of $k(x)=\\frac34x+2$.',
            steps: [
              { q: 'Switch:', type: 'mc', c: ['$x=\\frac34y+2$', '$y=\\frac34x+2$', '$x=\\frac43y-2$'], a: 0, ex: 'Swap x and y.' },
              { q: 'Subtract 2:', type: 'mc', c: ['$x-2=\\frac34y$', '$x+2=\\frac34y$'], a: 0, ex: 'Undo the +2.' },
              { q: 'Multiply both sides by $\\frac43$:', type: 'mc', c: ['$k^{-1}(x)=\\frac43(x-2)$', '$k^{-1}(x)=\\frac34(x-2)$', '$k^{-1}(x)=\\frac43x-2$'], a: 0, ex: 'Multiplying by $\\frac43$ undoes multiplying by $\\frac34$. You can also write $\\frac43x-\\frac83$.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Inverse from a table', tag: 'Inverse pairs',
            problem: COURSE.tbl([['x', '−3', '0', '2', '7'], ['f(x)', '12', '8', '5', '0']]),
            steps: [
              { q: '$f^{-1}(8)=$', type: 'num', a: 0, ex: '$f(0)=8$, so $f^{-1}(8)=0$.' },
              { q: '$f^{-1}(0)=$', type: 'num', a: 7, ex: '$f(7)=0$.' },
              { q: '$f(f^{-1}(5))=$', type: 'num', a: 5, ex: 'A function and its inverse undo each other.' },
            ],
          },
          {
            title: 'Restrict the domain', tag: 'Invertible',
            problem: '$f(x)=x^2+3$',
            graph: G([{ f: x => x * x + 3, c: 1 }], { x: [-3, 3], y: [0, 12] }),
            steps: [
              { q: '$f(1)=4$ and $f(-1)=$', type: 'num', a: 4, ex: 'Two inputs give the same output.' },
              { q: 'So on all real numbers, $f$ is…', type: 'mc', c: ['Not invertible', 'Invertible'], a: 0, ex: 'An output came from two inputs.' },
              { q: 'Which domain makes it invertible?', type: 'mc', c: ['$[0,\\infty)$', '$[-3,3]$', '$(-\\infty,\\infty)$'], a: 0, ex: 'One side of the turn at $x=0$.' },
            ],
          },
        ],
        independent: [
          { problem: 'Find the inverse of $h(x)=\\dfrac{3x-2}{x+5}$.', type: 'mc', c: ['$\\dfrac{-5x-2}{x-3}$', '$\\dfrac{5x+2}{x-3}$', '$\\dfrac{x+5}{3x-2}$', '$\\dfrac{-5x+2}{x-3}$'], a: 0, tip: 'Use the 6 steps for rational inverses.', h: ['Switch: $x=\\frac{3y-2}{y+5}$, then $xy+5x=3y-2$.', 'Move: $xy-3y=-5x-2$.', 'Factor: $y(x-3)=-5x-2$, then divide.'], steps: ['$x(y+5)=3y-2$', '$xy-3y=-5x-2$', '$y(x-3)=-5x-2$', '$h^{-1}(x)=\\frac{-5x-2}{x-3}$'], tag: 'Rational inverses' },
          { problem: 'Are $f(x)=2x+1$ and $g(x)=\\frac x2-1$ inverses?', type: 'mc', c: ['No', 'Yes'], a: 0, tip: 'Find $f(g(x))$.', h: ['$f(g(x))=2\\left(\\frac x2-1\\right)+1$', '$=x-2+1$', '$=x-1$, not $x$'], steps: ['$f(g(x))=x-1\\ne x$', 'Not inverses'], tag: 'Verify inverses' },
          { problem: 'Find $f^{-1}(5)$ if $f(x)=-2x+7$.', type: 'num', a: 1, tip: 'Either find the inverse, or ask: what input gives 5?', h: ['Set $-2x+7=5$.', '$-2x=-2$', '$x=1$'], steps: ['Solve $-2x+7=5$', '$x=1$, so $f^{-1}(5)=1$'], tag: 'Inverse equations' },
        ],
        quiz: [
          { q: '$f(6)=2$. $f^{-1}(2)=$', type: 'num', a: 6, ex: 'Swap.', tag: 'Inverse pairs' },
          { q: '$(5,-1)$ on $f$ means ___ is on $f^{-1}$', type: 'mc', c: ['$(-1,5)$', '$(1,-5)$', '$(5,1)$'], a: 0, ex: 'Swap.', tag: 'Inverse pairs' },
          { q: 'Inverses reflect over…', type: 'mc', c: ['$y=x$', 'the x-axis', 'the y-axis'], a: 0, ex: 'Swapping x and y mirrors the graph across $y=x$.', tag: 'Inverse graphs' },
          { q: 'True or false: $f^{-1}(x)=\\dfrac{1}{f(x)}$.', type: 'tf', a: false, ex: 'The $-1$ means inverse, not reciprocal.', tag: 'Inverse pairs' },
          { q: 'Inverse of $f(x)=x+8$?', type: 'mc', c: ['$x-8$', '$\\frac x8$', '$8-x$'], a: 0, ex: 'Undo +8.', tag: 'Inverse equations' },
          { q: 'Inverse of $f(x)=5x$?', type: 'mc', c: ['$\\frac x5$', '$5x$', '$x-5$'], a: 0, ex: 'Undo ×5.', tag: 'Inverse equations' },
          { q: 'Is $f(x)=x^2$ invertible on all real numbers?', type: 'mc', c: ['No', 'Yes'], a: 0, ex: '$f(2)=f(-2)=4$.', tag: 'Invertible' },
          { q: '$f(f^{-1}(x))=$', type: 'mc', c: ['$x$', '$1$', '$f(x)^2$'], a: 0, ex: 'They undo each other.', tag: 'Verify inverses' },
          { q: 'Inverse of $\\dfrac{2x+1}{x-3}$?', type: 'mc', c: ['$\\dfrac{3x+1}{x-2}$', '$\\dfrac{x-3}{2x+1}$', '$\\dfrac{3x-1}{x+2}$'], a: 0, ex: 'Switch, multiply, move, factor, divide.', tag: 'Rational inverses' },
        ],
      },

      /* ============================ 2.9 ============================ */
      {
        id: '2.9',
        title: 'Logarithmic Expressions',
        blurb: 'What a log means, switching between log and exponential form, evaluating logs, and log scales.',
        formulas: [
          ['Log ↔ exponent', '\\log_b c=a \\iff b^a=c'],
          ['Common log', '\\log c=\\log_{10}c'],
          ['Natural log', '\\ln c=\\log_e c'],
          ['Always true', '\\log_b 1=0,\\quad \\log_b b=1'],
        ],
        mistakes: [
          'Mixing up which number is the answer. In $\\log_2 8=3$, the answer 3 is the EXPONENT.',
          'Thinking $\\log 100$ has no base. No written base means base 10.',
          'Thinking a log can’t be negative. $\\log_2\\frac18=-3$ is fine.',
          'Using the wrong calculator key: LOG is base 10, LN is base $e$.',
        ],
        lessons: [
          {
            t: 'What is a logarithm?',
            body: [
              ['p', 'From your notes: a **logarithm** is the inverse of an exponential function. (That connects to 2.8!)'],
              ['key', 'A log answers one question: **"What power do I raise the base to?"**<br>$\\log_2 8$ asks: 2 to what power is 8? Answer: 3.'],
              ['formula', '\\log_b c=a \\iff b^a=c', 'b = base, a = exponent (the answer), c = the result'],
              ['table', [['Log form', 'Exponential form'], ['$\\log_5 25=2$', '$5^2=25$'], ['$\\log_7 343=3$', '$7^3=343$'], ['$\\log_2 32=5$', '$2^5=32$']]],
              ['key', 'Trick: the base stays the base. Then “base to the answer equals the inside number.”'],
            ],
            check: [
              { q: '$\\log_3 81$ asks…', type: 'mc', c: ['3 to what power is 81?', '81 to what power is 3?', '3 times what is 81?', '81 divided by 3?'], a: 0, ex: 'The base is 3, and you want the power that makes 81. It is 4.', tag: 'Log meaning' },
              { q: 'In $\\log_5 25=2$, which number is the exponent?', type: 'num', a: 2, ex: '$5^2=25$, so 2 is the exponent.', tag: 'Log meaning' },
            ],
          },
          {
            t: 'Common log and natural log',
            body: [
              ['key', '**Common log:** no base written means base **10**. $\\log 3=\\log_{10}3$.<br>**Natural log:** $\\ln$ means base $e$ (about 2.718). $\\ln c=\\log_e c$.'],
              ['ex', 'Your example: $\\ln c=7$', ['$\\ln$ means base $e$.', 'So $\\log_e c=7$.', 'Exponential form: $e^7=c$.']],
              ['ex', '$\\log 1000=$ ?', ['No base, so base 10.', '10 to what power is 1000? $10^3=1000$.', 'Answer: 3.']],
            ],
            check: [
              { q: '$\\log 100$ means…', type: 'mc', c: ['$\\log_{10}100$', '$\\log_e 100$', '$\\log_1 100$', '$\\log_{100}10$'], a: 0, ex: 'No base written means base 10.', tag: 'Log meaning' },
              { q: 'Which is the exponential form of $\\ln c=5$?', type: 'mc', c: ['$e^5=c$', '$5^e=c$', '$10^5=c$', '$c^5=e$'], a: 0, ex: '$\\ln$ is base $e$.', tag: 'Converting forms' },
            ],
          },
          {
            t: 'Switching forms',
            body: [
              ['ex', 'Exponential → log', ['$3^4=81$ → $\\log_3 81=4$.', '$10^x=y$ → $\\log y=x$.', '$r^t=w$ → $\\log_r w=t$.', '$y=e^{3x}$ → $\\ln y=3x$.']],
              ['ex', 'Log → exponential', ['$\\log_7 x=2$ → $7^2=x$.', '$x=\\log_3 y$ → $3^x=y$.', '$\\log y=2$ → $10^2=y$.', '$\\ln c=4$ → $e^4=c$.']],
              ['key', 'The base of the exponent becomes the base of the log, and the exponent becomes the answer of the log.'],
            ],
            check: [
              { q: 'Write $2^5=32$ in log form.', type: 'mc', c: ['$\\log_2 32=5$', '$\\log_5 32=2$', '$\\log_{32}2=5$', '$\\log_2 5=32$'], a: 0, ex: 'Base 2, exponent 5, result 32.', tag: 'Converting forms' },
              { q: 'Write $\\log_2\\frac18=-3$ in exponential form.', type: 'mc', c: ['$2^{-3}=\\frac18$', '$(-3)^2=\\frac18$', '$\\left(\\frac18\\right)^2=-3$', '$2^{\\frac18}=-3$'], a: 0, ex: 'Base 2, exponent −3.', tag: 'Converting forms' },
              { q: '$\\log_9 y=\\frac12$. Find $y$.', type: 'num', a: 3, ex: '$y=9^{1/2}=\\sqrt9=3$.', h: ['Switch to exponential form.', '$9^{1/2}=y$', 'A ½ power is a square root.'], tag: 'Converting forms' },
            ],
          },
          {
            t: 'Evaluating logs without a calculator',
            body: [
              ['p', 'Turn the log into a question about powers.'],
              ['ex', 'Easy ones', ['$\\log_2 8$: $2^?=8$. $2^3=8$, so 3.', '$\\log 100$: $10^2=100$, so 2.', '$\\log_3 1$: $3^0=1$, so 0.', '$\\log 10$: $10^1=10$, so 1.']],
              ['ex', 'Fractions give negatives: $\\log_6\\frac1{36}$', ['$\\frac1{36}=6^{-2}$.', 'Answer: $-2$.']],
              ['ex', 'Your example: $\\log_{16}4$', ['Set it equal to $x$: $16^x=4$.', 'Write both as powers of 4: $(4^2)^x=4^1$, so $4^{2x}=4^1$.', '$2x=1$, so $x=\\frac12$.']],
              ['ex', 'Your example: $\\log_4 8$', ['$4^x=8$.', 'Both are powers of 2: $2^{2x}=2^3$.', '$2x=3$, so $x=\\frac32$.']],
              ['key', 'When the numbers don’t match nicely, write both as powers of the SAME smaller base, then set the exponents equal.'],
            ],
            check: [
              { q: '$\\log_2 64=$', type: 'num', a: 6, ex: '$2^6=64$.', tag: 'Evaluate logs' },
              { q: '$\\log_8 4=$ (fraction OK)', type: 'num', a: 2 / 3, ex: '$8=2^3$ and $4=2^2$: $2^{3x}=2^2$, so $x=\\frac23$.', h: ['Write 8 and 4 as powers of 2.', '$2^{3x}=2^2$', 'Set the exponents equal: $3x=2$.'], tag: 'Evaluate logs' },
              { q: '$\\log 0.01=$', type: 'num', a: -2, ex: '$0.01=\\frac1{100}=10^{-2}$.', tag: 'Evaluate logs' },
            ],
          },
          {
            t: 'Logs on a calculator',
            body: [
              ['key', '**LOG** key = base 10. **LN** key = base $e$.<br>For any other base, use **logBASE(** (TI-84: MATH → A) or divide: $\\log_b c=\\dfrac{\\log c}{\\log b}$.'],
              ['ex', 'Examples from your notes (4 decimals)', ['$\\log 9\\approx0.9542$', '$\\log 6125\\approx3.7871$', '$\\log_2 10=\\frac{\\log10}{\\log2}\\approx3.3219$', '$\\log_7 135\\approx2.5208$']],
              ['warn', 'Close the parentheses: type $\\log(10)/\\log(2)$, not $\\log(10/\\log(2$.'],
            ],
            check: [
              { q: '$\\log_2 20\\approx$ (4 decimals)', type: 'num', a: 4.3219, tol: 0.0002, ex: '$\\frac{\\log20}{\\log2}\\approx4.3219$.', tag: 'Calculator logs' },
              { q: 'Which calculator key is base $e$?', type: 'mc', c: ['LN', 'LOG', 'e^x', '10^x'], a: 0, ex: 'LN is the natural log.', tag: 'Calculator logs' },
            ],
          },
          {
            t: 'Log scales on graphs',
            body: [
              ['p', 'Exponential data gets huge fast. On a normal graph, the small values get squished at the bottom.'],
              ['graph', G([], { pts: [[0, 1], [1, 2], [2, 4], [3, 8], [4, 16], [5, 32], [6, 64]], x: [-0.5, 7], y: [-4, 70], cap: 'Normal scale: $2^x$. The first few points look flat.' })],
              ['p', 'A **log scale** spaces 1, 10, 100, 1000 the SAME distance apart. Each step up means ×10.'],
              ['graph', G([], { pts: [[0, 0], [1, 0.301], [2, 0.602], [3, 0.903], [4, 1.204], [5, 1.505], [6, 1.806]], x: [-0.5, 7], y: [-0.3, 2.5], labels: [[-0.2, 0, '1'], [-0.2, 1, '10'], [-0.2, 2, '100']], cap: 'Log scale: the same points line up in a straight line. Height 1 = 10, height 2 = 100.' })],
              ['key', 'On a log scale, **exponential data looks like a straight line**.'],
              ['ex', 'Where does 300 go?', ['300 is between 100 and 1000.', 'Its height is $\\log300\\approx2.48$, about halfway up that section.', 'On printed log grids, the lines 200, 300, … 900 get closer together as you go up.']],
            ],
            check: [
              { q: 'On a log scale, 500 is plotted between…', type: 'mc', c: ['100 and 1000', '10 and 100', '1000 and 10000', '0 and 100'], a: 0, ex: '$100<500<1000$.', tag: 'Log scales' },
              { q: 'Data makes a straight line on a log-scaled graph. The data is…', type: 'mc', c: ['Exponential', 'Linear', 'Quadratic'], a: 0, ex: 'Log scales straighten exponential growth.', tag: 'Log scales' },
            ],
          },
        ],
        guided: [
          {
            title: 'Evaluate a tricky log', tag: 'Evaluate logs',
            problem: 'Evaluate $\\log_4 32$ without a calculator.',
            steps: [
              { q: 'Write it as an equation:', type: 'mc', c: ['$4^x=32$', '$32^x=4$', '$x^4=32$'], a: 0, ex: 'Base to the answer equals the inside number.' },
              { q: '4 and 32 are both powers of…', type: 'num', a: 2, ex: '$4=2^2$, $32=2^5$.' },
              { q: 'Rewrite: $(2^2)^x=2^5$ becomes…', type: 'mc', c: ['$2^{2x}=2^5$', '$2^{x+2}=2^5$', '$4^{2x}=2^5$'], a: 0, ex: 'Power of a power: multiply.' },
              { q: 'Set exponents equal: $2x=5$, so $x=$', type: 'num', a: 2.5, ex: '$x=\\frac52$.' },
            ],
          },
          {
            title: 'Convert both ways', tag: 'Converting forms',
            problem: 'Convert $5^x=12$ to log form, and $\\log\\frac1{100}=-2$ to exponential form.',
            steps: [
              { q: '$5^x=12$ in log form:', type: 'mc', c: ['$\\log_5 12=x$', '$\\log_{12}5=x$', '$\\log_x 12=5$'], a: 0, ex: 'Base 5, exponent $x$, result 12.' },
              { q: '$\\log\\frac1{100}=-2$ has base…', type: 'num', a: 10, ex: 'No base written → 10.' },
              { q: 'Exponential form:', type: 'mc', c: ['$10^{-2}=\\frac1{100}$', '$(-2)^{10}=\\frac1{100}$', '$\\left(\\frac1{100}\\right)^{10}=-2$'], a: 0, ex: 'Base 10, exponent −2.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Read a log-scale graph', tag: 'Log scales',
            problem: 'A stock index in a log-scaled graph goes up in a straight line from 1940 to 2000.',
            steps: [
              { q: 'A straight line on a log scale means the index grew…', type: 'mc', c: ['Exponentially', 'Linearly', 'Not at all'], a: 0, ex: 'Straight on a log scale = exponential.' },
              { q: 'So each 10 years, the index was multiplied by about the…', type: 'mc', c: ['Same factor', 'Same amount added'], a: 0, ex: 'Exponential means the same percent (factor) each period.' },
              { q: 'Height for the value 1000 on a log scale is $\\log1000=$', type: 'num', a: 3, ex: '$10^3=1000$.' },
            ],
          },
        ],
        independent: [
          { problem: 'Evaluate $\\log_{27}9$.', type: 'num', a: 2 / 3, tip: 'Use powers of 3.', h: ['$27=3^3$ and $9=3^2$.', '$3^{3x}=3^2$', '$3x=2$'], steps: ['$27^x=9$', '$3^{3x}=3^2$', '$x=\\frac23$'], tag: 'Evaluate logs' },
          { problem: 'Write $y=e^{2x}$ in log form.', type: 'mc', c: ['$\\ln y=2x$', '$\\log y=2x$', '$\\ln 2x=y$', '$e^y=2x$'], a: 0, tip: 'Base $e$ means $\\ln$.', h: ['Base is $e$.', 'Exponent is $2x$, result is $y$.', '$\\ln(\\text{result})=\\text{exponent}$'], steps: ['Base $e$ → $\\ln$', '$\\ln y=2x$'], tag: 'Converting forms' },
          { problem: 'Use a calculator: $\\log_3 50\\approx$ (4 decimals)', type: 'num', a: 3.5609, tol: 0.0002, tip: 'Divide: log 50 ÷ log 3.', h: ['$\\log_3 50=\\frac{\\log50}{\\log3}$', '$1.6990\\div0.4771$', '≈ 3.5609'], steps: ['$\\frac{\\log 50}{\\log 3}\\approx3.5609$'], tag: 'Calculator logs' },
        ],
        quiz: [
          { q: '$\\log_5 125=$', type: 'num', a: 3, ex: '$5^3=125$.', tag: 'Evaluate logs' },
          { q: '$\\log 1000=$', type: 'num', a: 3, ex: '$10^3$.', tag: 'Evaluate logs' },
          { q: '$\\log_7 7=$', type: 'num', a: 1, ex: '$7^1=7$.', tag: 'Evaluate logs' },
          { q: '$\\log_4 1=$', type: 'num', a: 0, ex: '$4^0=1$.', tag: 'Evaluate logs' },
          { q: '$\\log_2\\frac1{16}=$', type: 'num', a: -4, ex: '$2^{-4}=\\frac1{16}$.', tag: 'Evaluate logs' },
          { q: '$\\ln e^4=$', type: 'num', a: 4, ex: '$e^?=e^4$.', tag: 'Evaluate logs' },
          { q: '$10^3=1000$ in log form:', type: 'mc', c: ['$\\log 1000=3$', '$\\log_3 1000=10$', '$\\log 3=1000$'], a: 0, ex: 'Base 10 is not written.', tag: 'Converting forms' },
          { q: 'A logarithm is the inverse of…', type: 'mc', c: ['An exponential function', 'A linear function', 'A square root'], a: 0, ex: 'Your notes.', tag: 'Log meaning' },
          { q: 'True or false: $\\ln$ means base 10.', type: 'tf', a: false, ex: '$\\ln$ is base $e$. Plain $\\log$ is base 10.', tag: 'Log meaning' },
          { q: 'On a log axis, 1 → 10 and 100 → 1000 are…', type: 'mc', c: ['The same distance apart', 'Different distances apart'], a: 0, ex: 'Each is one ×10 step.', tag: 'Log scales' },
        ],
      },

      /* ============================ 2.10 ============================ */
      {
        id: '2.10',
        title: 'Inverses of Exponential Functions',
        blurb: 'Logs and exponentials undo each other: tables, graphs, and finding the inverse.',
        formulas: [
          ['Log function', 'f(x)=a\\log_b x,\\ \\ b>0,\\ b\\ne1,\\ a\\ne0'],
          ['Undo each other', 'b^{\\log_b x}=x \\quad \\log_b(b^x)=x'],
          ['Exponential table', 'x \\text{ adds},\\ y \\text{ multiplies}'],
          ['Log table', 'x \\text{ multiplies},\\ y \\text{ adds}'],
          ['Graph', '\\text{reflect over } y=x'],
        ],
        mistakes: [
          'Mixing up the tables: exponential has EVENLY spaced x-values; log has evenly spaced y-values.',
          'When finding an inverse, forgetting to swap $x$ and $y$ first.',
          'For $f(x)=5\\log_2 x$: dividing by 5 must happen BEFORE switching to exponential form.',
          'Forgetting the domain of a log: only $x>0$ is allowed.',
        ],
        lessons: [
          {
            t: 'Logs and exponentials are inverses',
            body: [
              ['p', 'From your notes: exponential functions and logarithmic functions are **inverses**. Their graphs reflect over the line $y=x$.'],
              ['graph', G([{ f: x => Math.pow(2, x), c: 1 }, { f: x => (x > 0 ? Math.log2(x) : NaN), c: 2 }, { f: x => x, c: 3 }], { x: [-4, 6], y: [-4, 6], pts: [[0, 1], [1, 2]], pts2: [[1, 0], [2, 1]], cap: 'Blue $2^x$. Pink $\\log_2 x$. Gold: the mirror line $y=x$.' })],
              ['formula', 'f(x)=a\\log_b x', '$b$ is the base (10 if none is shown), $b>0$, $b\\ne1$, and $a\\ne0$'],
              ['key', '$2^x$ goes through $(0,1)$ and $(1,2)$. Swap them: $\\log_2 x$ goes through $(1,0)$ and $(2,1)$.<br>$2^x$ has a horizontal asymptote $y=0$. So $\\log_2 x$ has a **vertical** asymptote $x=0$.'],
              ['warn', 'You can only take the log of a positive number. Domain of $\\log_b x$: $x>0$.'],
            ],
            check: [
              { q: 'The graph of $y=\\log_3 x$ is the graph of $y=3^x$ reflected over…', type: 'mc', c: ['$y=x$', 'the x-axis', 'the y-axis', '$y=3$'], a: 0, ex: 'Inverses reflect over $y=x$.', tag: 'Log graphs' },
              { q: '$y=5^x$ passes through $(1,5)$. Which point is on $y=\\log_5 x$?', type: 'mc', c: ['$(5,1)$', '$(1,5)$', '$(-1,5)$', '$(5,5)$'], a: 0, ex: 'Swap x and y.', tag: 'Log graphs' },
            ],
          },
          {
            t: 'Spot it in a table',
            body: [
              ['key', '**Exponential:** inputs change by ADDING the same amount, outputs change by MULTIPLYING.<br>**Logarithmic:** inputs change by MULTIPLYING, outputs change by ADDING.'],
              ['table', [['x', '1', '3', '5', '7'], ['f(x)', '2', '4', '8', '16']]],
              ['p', 'Exponential: $x$ goes +2 each time, $f(x)$ goes ×2 each time.'],
              ['table', [['x', '2', '4', '8', '16'], ['g(x)', '1', '3', '5', '7']]],
              ['p', 'Logarithmic: $x$ goes ×2 each time, $g(x)$ goes +2 each time. (It is the first table with x and y swapped!)'],
              ['ex', 'Neither: $x$ = 0, 3, 6, 9 and $y$ = 1, 4, 9, 16', ['Inputs add 3 each time (good for exponential).', 'Outputs: $4\\div1=4$, $9\\div4=2.25$. Not the same ratio.', 'Outputs also don’t add the same amount. So **neither**.']],
            ],
            check: [
              { ctx: COURSE.tbl([['x', '1', '3', '9', '27'], ['y', '0', '1', '2', '3']]), q: 'Exponential, logarithmic, or neither?', type: 'mc', c: ['Logarithmic', 'Exponential', 'Neither'], a: 0, ex: 'Inputs ×3, outputs +1.', h: ['How do the x-values change: adding or multiplying?', 'x: ×3 each time. y: +1 each time.', 'x multiplies and y adds → logarithmic.'], tag: 'Log vs exponential tables' },
              { ctx: COURSE.tbl([['x', '0', '2', '4', '6'], ['y', '3', '6', '12', '24']]), q: 'Exponential, logarithmic, or neither?', type: 'mc', c: ['Exponential', 'Logarithmic', 'Neither'], a: 0, ex: 'Inputs +2, outputs ×2.', tag: 'Log vs exponential tables' },
            ],
          },
          {
            t: 'Showing they are inverses',
            body: [
              ['p', 'Like 2.8: two functions are inverses if composing them gives back just $x$.'],
              ['ex', 'Your example: $f(x)=3^x$ and $g(x)=\\log_3 x$', ['$f(g(x))=3^{\\log_3 x}=x$.', '$g(f(x))=\\log_3(3^x)=x$.', 'Both are $x$, so they are inverses.']],
              ['key', 'A log and an exponential with the SAME base cancel: $b^{\\log_b x}=x$ and $\\log_b(b^x)=x$.'],
              ['ex', 'Check: $f(x)=3\\log_2 x$ and $g(x)=2^{x/3}$', ['$f(g(x))=3\\log_2\\left(2^{x/3}\\right)=3\\cdot\\frac x3=x$ ✓', '$g(f(x))=2^{(3\\log_2 x)/3}=2^{\\log_2 x}=x$ ✓', 'Inverses!']],
            ],
            check: [
              { q: '$\\log_7(7^x)=$', type: 'mc', c: ['$x$', '$7x$', '$7$', '$1$'], a: 0, ex: 'Same base: they cancel.', tag: 'Exp-log inverses' },
              { q: 'Are $f(x)=2\\log_5 x$ and $g(x)=5^{2x}$ inverses?', type: 'mc', c: ['No', 'Yes'], a: 0, ex: '$f(g(x))=2\\log_5(5^{2x})=2\\cdot2x=4x$, not $x$.', h: ['Find $f(g(x))$.', '$\\log_5(5^{2x})=2x$', 'Then multiply by 2. Is it $x$?'], tag: 'Exp-log inverses' },
            ],
          },
          {
            t: 'Finding the inverse',
            body: [
              ['p', 'Same steps as 2.8: switch $x$ and $y$, then solve for $y$. Use log form ↔ exponential form from 2.9 to undo.'],
              ['ex', 'Exponential → log: $h(x)=4^{5x}$', ['Switch: $x=4^{5y}$.', 'Log form: $\\log_4 x=5y$.', 'Divide by 5: $h^{-1}(x)=\\frac15\\log_4 x$.']],
              ['ex', 'Log → exponential: $m(x)=5\\log_2 x$', ['Switch: $x=5\\log_2 y$.', 'Divide by 5 first: $\\frac x5=\\log_2 y$.', 'Exponential form: $m^{-1}(x)=2^{x/5}$.']],
              ['ex', 'Two layers: $f(x)=\\log_6(\\log_7 x)$', ['Switch: $x=\\log_6(\\log_7 y)$.', 'Undo the outside log: $6^x=\\log_7 y$.', 'Undo the inside log: $f^{-1}(x)=7^{6^x}$.']],
            ],
            check: [
              { q: 'Inverse of $f(x)=3^x$?', type: 'mc', c: ['$\\log_3 x$', '$x^3$', '$\\sqrt[3]x$', '$\\frac{1}{3^x}$'], a: 0, ex: 'The log with the same base.', tag: 'Find exp/log inverses' },
              { q: 'Inverse of $m(x)=2\\log x$?', type: 'mc', c: ['$10^{x/2}$', '$10^{2x}$', '$2^{10x}$', '$\\frac{\\log x}{2}$'], a: 0, ex: 'Switch: $x=2\\log y$ → $\\frac x2=\\log y$ → $y=10^{x/2}$.', tag: 'Find exp/log inverses' },
            ],
          },
          {
            t: 'Rate of change using the inverse',
            body: [
              ['p', 'If you know points on an exponential, you instantly know points on its inverse log: just swap them.'],
              ['ex', 'Your example: $h(x)=a^x$ has $(2,3)$ and $(6,27)$. AROC of $y=\\log_a x$ on $[3,27]$?', ['The log has the swapped points: $(3,2)$ and $(27,6)$.', 'AROC $=\\frac{6-2}{27-3}=\\frac{4}{24}=\\frac16$.']],
              ['key', 'You never needed to find $a$! Swapping the points was enough.'],
            ],
            check: [
              { q: '$h(x)=a^x$ has points $(1,4)$ and $(3,64)$. AROC of $y=\\log_a x$ on $[4,64]$? (fraction OK)', type: 'num', a: 1 / 30, ex: 'Swapped points $(4,1)$ and $(64,3)$: $\\frac{3-1}{64-4}=\\frac{2}{60}=\\frac1{30}$.', h: ['Swap the points for the log.', '$(4,1)$ and $(64,3)$', '$\\frac{3-1}{64-4}$'], tag: 'Log AROC' },
            ],
          },
        ],
        guided: [
          {
            title: 'Find a log inverse', tag: 'Find exp/log inverses',
            problem: 'Find the inverse of $m(x)=5\\log_2 x$.',
            steps: [
              { q: 'Step 1, switch:', type: 'mc', c: ['$x=5\\log_2 y$', '$y=5\\log_2 x$', '$x=\\log_2(5y)$'], a: 0, ex: 'Swap x and y.' },
              { q: 'Step 2, get the log alone:', type: 'mc', c: ['$\\frac x5=\\log_2 y$', '$x-5=\\log_2 y$', '$5x=\\log_2 y$'], a: 0, ex: 'Divide both sides by 5.' },
              { q: 'Step 3, exponential form:', type: 'mc', c: ['$y=2^{x/5}$', '$y=\\left(\\frac x5\\right)^2$', '$y=5^{x/2}$'], a: 0, ex: 'Base 2, exponent $\\frac x5$.' },
              { q: 'Check: $m(32)=5\\log_2 32=$', type: 'num', a: 25, ex: '$\\log_2 32=5$, times 5 is 25.' },
              { q: 'And $m^{-1}(25)=2^{25/5}=$', type: 'num', a: 32, ex: '$2^5=32$. It undid $m$! ✓' },
            ],
          },
          {
            title: 'Are they inverses?', tag: 'Exp-log inverses',
            problem: '$f(x)=4\\log x$ and $g(x)=10^{0.25x}$. Are they inverses?',
            steps: [
              { q: '$f(g(x))=4\\log\\left(10^{0.25x}\\right)$. What is $\\log(10^{0.25x})$?', type: 'mc', c: ['$0.25x$', '$10$', '$x$'], a: 0, ex: 'Base 10 log and $10^{\\ \\cdot}$ cancel.' },
              { q: 'So $f(g(x))=4(0.25x)=$', type: 'mc', c: ['$x$', '$4x$', '$0.25x$'], a: 0, ex: '$4\\cdot0.25=1$.' },
              { q: '$g(f(x))=10^{0.25\\cdot4\\log x}=10^{\\log x}=$', type: 'mc', c: ['$x$', '$10x$', '$\\log x$'], a: 0, ex: 'They cancel.' },
              { q: 'Conclusion:', type: 'mc', c: ['They are inverses', 'They are not inverses'], a: 0, ex: 'Both compositions give $x$.' },
            ],
          },
        ],
        interactive: [
          {
            title: 'Exponential, log, or neither?', tag: 'Log vs exponential tables',
            problem: COURSE.tbl([['x', '64', '16', '4', '1'], ['y', '9', '7', '5', '3']]),
            steps: [
              { q: 'How do the x-values change?', type: 'mc', c: ['Multiply by $\\frac14$ each time', 'Subtract 48', 'Add the same amount'], a: 0, ex: '$64\\to16\\to4\\to1$.' },
              { q: 'How do the y-values change?', type: 'mc', c: ['Subtract 2 each time', 'Divide by 2', 'Random'], a: 0, ex: '$9\\to7\\to5\\to3$.' },
              { q: 'So the function could be…', type: 'mc', c: ['Logarithmic', 'Exponential', 'Neither'], a: 0, ex: 'Inputs multiply, outputs add → logarithmic.' },
            ],
          },
          {
            title: 'Read the inverse from a graph', tag: 'Log graphs',
            problem: 'The graph of $g(x)=b^x$ passes through $(2,4)$ and $(0,1)$.',
            graph: G([{ f: x => Math.pow(2, x), c: 1 }, { f: x => x, c: 3 }], { x: [-3, 5], y: [-3, 5], pts: [[2, 4], [0, 1]] }),
            steps: [
              { q: '$g^{-1}(4)=$', type: 'num', a: 2, ex: '$g(2)=4$, so $g^{-1}(4)=2$.' },
              { q: '$g^{-1}(1)=$', type: 'num', a: 0, ex: '$g(0)=1$.' },
              { q: 'The graph of $g^{-1}$ passes through…', type: 'mc', c: ['$(4,2)$ and $(1,0)$', '$(2,4)$ and $(0,1)$', '$(-2,-4)$'], a: 0, ex: 'Swap each point.' },
            ],
          },
        ],
        independent: [
          { problem: 'Find the inverse of $h(x)=3^{2x}$.', type: 'mc', c: ['$\\frac12\\log_3 x$', '$2\\log_3 x$', '$\\log_3(2x)$', '$\\log_2 3x$'], a: 0, tip: 'Switch, then write in log form.', h: ['Switch: $x=3^{2y}$.', 'Log form: $\\log_3 x=2y$.', 'Divide by 2.'], steps: ['$x=3^{2y}$', '$\\log_3 x=2y$', '$h^{-1}(x)=\\frac12\\log_3 x$'], tag: 'Find exp/log inverses' },
          { problem: 'Find the inverse of $f(x)=\\log_2(\\log_5 x)$.', type: 'mc', c: ['$5^{2^x}$', '$2^{5^x}$', '$\\log_5(\\log_2 x)$', '$10^x$'], a: 0, tip: 'Undo the OUTSIDE log first.', h: ['Switch: $x=\\log_2(\\log_5 y)$.', 'Undo log base 2: $2^x=\\log_5 y$.', 'Undo log base 5: $y=5^{2^x}$.'], steps: ['$2^x=\\log_5 y$', '$y=5^{2^x}$'], tag: 'Find exp/log inverses' },
          { problem: '$k(x)=a^x$ has points $(0,1)$ and $(4,81)$. AROC of $y=\\log_a x$ on $[1,81]$? (fraction or decimal)', type: 'num', a: 0.05, tip: 'Swap the points.', h: ['Log points: $(1,0)$ and $(81,4)$.', '$\\frac{4-0}{81-1}$', '$\\frac4{80}$'], steps: ['$(1,0)$, $(81,4)$', '$\\frac{4}{80}=\\frac1{20}$'], tag: 'Log AROC' },
        ],
        quiz: [
          { q: 'Logs and exponentials are…', type: 'mc', c: ['Inverses', 'The same function', 'Unrelated'], a: 0, ex: 'Your notes.', tag: 'Exp-log inverses' },
          { q: 'Exponential tables: inputs ___, outputs ___', type: 'mc', c: ['add, multiply', 'multiply, add', 'add, add'], a: 0, ex: 'Like $f(x)$: x goes +2, y goes ×2.', tag: 'Log vs exponential tables' },
          { q: 'Log tables: inputs ___, outputs ___', type: 'mc', c: ['multiply, add', 'add, multiply', 'multiply, multiply'], a: 0, ex: 'Swapped from exponential.', tag: 'Log vs exponential tables' },
          { q: '$2^{\\log_2 x}=$', type: 'mc', c: ['$x$', '$2x$', '$\\log_2 x$'], a: 0, ex: 'They cancel.', tag: 'Exp-log inverses' },
          { q: 'Inverse of $y=10^x$?', type: 'mc', c: ['$\\log x$', '$\\ln x$', '$x^{10}$'], a: 0, ex: 'Base 10 log.', tag: 'Find exp/log inverses' },
          { q: 'Inverse of $y=e^x$?', type: 'mc', c: ['$\\ln x$', '$\\log x$', '$\\frac1{e^x}$'], a: 0, ex: '$\\ln$ is base $e$.', tag: 'Find exp/log inverses' },
          { q: 'Vertical asymptote of $y=\\log_4 x$?', type: 'mc', c: ['$x=0$', '$y=0$', '$x=4$', 'none'], a: 0, ex: 'Swap of the exponential’s $y=0$.', tag: 'Log graphs' },
          { q: '$y=\\log_b x$ always passes through…', type: 'mc', c: ['$(1,0)$', '$(0,1)$', '$(0,0)$'], a: 0, ex: '$\\log_b1=0$.', tag: 'Log graphs' },
          { q: 'True or false: $\\log_2(-8)$ is defined.', type: 'tf', a: false, ex: 'Logs only take positive inputs.', tag: 'Log graphs' },
        ],
      },
    ],
  });
})();

/* Help for each topic: s = plain-words explanation, h = 3 hints (small clue, more help, what to do next). */
COURSE.addTips('u2', {
  'Rate of change': { s: 'Rate of change means: how much does y change when x changes by 1? It is the same as slope.', h: ['Rate of change = change in y divided by change in x.', 'Find the two y-values first. Then subtract them. Then subtract the x-values the same way.', 'Use $\\dfrac{f(b)-f(a)}{b-a}$: top is (second y − first y), bottom is (second x − first x). Divide.'] },
  'Concavity': { s: 'Concavity tells you if the slope is getting bigger (concave up, like a cup ∪) or smaller (concave down, like a frown ∩).', h: ['Look at the slopes from left to right. Are they getting bigger or smaller?', 'Bigger slopes (like −3, −1, 2) mean concave up. Smaller slopes (like 5, 2, −1) mean concave down.', 'Write the slopes in order, check if they go up or down, then pick concave up (going up) or concave down (going down).'] },
  'Exponent rules': { s: 'Exponents count how many times you multiply. The rules are shortcuts for counting.', h: ['Is the base the same? Are you multiplying, dividing, or raising a power to a power?', 'Multiply same base → ADD exponents. Divide → SUBTRACT. Power of a power → MULTIPLY. Negative exponent → flip to a fraction.', 'Pick the one rule that matches, do the exponent math, then simplify the number.'] },
  'Identify sequence': { s: 'Arithmetic = you ADD the same number each time. Geometric = you MULTIPLY by the same number each time.', h: ['Subtract each term from the next one. Are the answers all the same?', 'If subtracting gives the same number → arithmetic. If not, try dividing each term by the one before it.', 'Same difference → arithmetic (that number is d). Same ratio → geometric (that number is r). Neither → neither.'] },
  'Arithmetic formula': { s: 'An arithmetic rule says: start at a term you know, then add d for every step you move.', h: ['First find d, the amount added each step.', 'd = (change in value) ÷ (number of steps between the two terms).', 'Plug into $a_n=a_k+(n-k)d$: use a term you know for $a_k$ and its position for k.'] },
  'Geometric formula': { s: 'A geometric rule says: start at a term you know, then multiply by r for every step you move.', h: ['First find r, the number you multiply by each step.', 'Divide the two terms you know. That gives r to the power of (number of steps). Take a root to undo it.', 'Plug into $a_n=a_k\\cdot r^{n-k}$, then work out the power first and multiply last.'] },
  'Sequence word problems': { s: 'Word problems hide a sequence. "Adds 3 each row" is arithmetic. "Grows by 40% each year" is geometric.', h: ['Is the story adding the same amount, or multiplying by the same amount?', 'Adding → arithmetic with that d. Multiplying → geometric with that r. Check if counting starts at 0 or 1.', 'Write the rule, then plug in the term number the question asks for.'] },
  'Growth vs decay': { s: 'In $a\\cdot b^x$, if b is bigger than 1 it grows. If b is between 0 and 1 it shrinks (decays).', h: ['Look only at b, the number being raised to the power.', 'b > 1 → growth. 0 < b < 1 → decay. For percent: grow r% → b = 1 + r. Lose r% → b = 1 − r.', 'Turn the percent into a decimal first (6% = 0.06), then add it to 1 or subtract it from 1.'] },
  'Linear vs exponential': { s: 'Linear = adds the same amount each step (a straight line). Exponential = multiplies by the same amount each step (a curve).', h: ['Check the x-steps are equal. Then look at how y changes.', 'Subtract neighbor y-values. Same answer → linear. If not, divide neighbor y-values. Same answer → exponential.', 'For linear the slope is the difference. For exponential the base is the ratio (if x jumps by 2, take a square root).'] },
  'Write function': { s: 'To write $f(x)=a\\cdot b^x$ you need two things: the starting value a (when x = 0) and the base b (what you multiply by each step).', h: ['What is the y-value when x = 0? That is a.', 'Divide the two y-values to see what you multiplied by. If they are more than 1 step apart, take a root.', 'Put the numbers into $a\\cdot b^x$ and check by plugging in one of the points.'] },
  'Exponential features': { s: 'Every $a\\cdot b^x$ graph crosses the y-axis at a, gets very close to y = 0 on one side, and never touches 0.', h: ['Put x = 0 in. What do you get?', 'Anything to the 0 power is 1, so $a\\cdot b^0=a$. The flat line it hugs is y = 0.', 'Use: y-intercept = a, asymptote y = 0, never crosses the x-axis.'] },
  'Inc/dec & concavity': { s: 'For $a\\cdot b^x$: the sign of a decides the bend (a > 0 cup, a < 0 frown). Then b decides up or down.', h: ['Is a positive or negative? That tells you the concavity.', 'a > 0 → concave up. a < 0 → concave down. b > 1 rises, 0 < b < 1 falls, but a negative a flips it.', 'Decide concavity from a, then decide increasing/decreasing from b, flipping if a is negative.'] },
  'End behavior': { s: 'End behavior means: what does y do when x goes super far right ($x\\to\\infty$) or super far left ($x\\to-\\infty$)?', h: ['Is b bigger than 1 or smaller than 1? Which side gets huge?', 'For b > 1 the right side gets huge and the left side goes to 0. For 0 < b < 1 it is the opposite.', 'The huge side goes to ∞ if a > 0 or −∞ if a < 0. The other side goes to 0.'] },
  'Product property': { s: 'When the exponent is x plus or minus a number, you can split it: $b^{x+k}=b^k\\cdot b^x$.', h: ['Is there a + or − with the x in the exponent?', 'Split it: $b^{x+k}=b^k\\cdot b^x$. Then work out $b^k$ as a plain number.', 'Multiply that number by whatever was already in front. That is your new a.'] },
  'Power property': { s: 'When x is multiplied or divided in the exponent, move that number into the base: $b^{cx}=(b^c)^x$.', h: ['Is x multiplied (like 2x) or divided (like x/3) in the exponent?', 'Multiplied → raise the base to that power. Divided by c → take the c-th root of the base.', 'Work out the new base as a number, then write $a\\cdot(\\text{new base})^x$.'] },
  'Combining': { s: 'Some problems need two rules: first split off the + or −, then move the multiplier into the base.', h: ['What makes the exponent not just x? List each thing.', 'Use the product property for + or −, the power property for × or ÷, and flip the base for a negative.', 'Do one move at a time, then multiply all the numbers in front together.'] },
  'Read a model': { s: 'In $y=a\\cdot b^x+k$: a is the start, b is what you multiply by each period, k shifts it up or down (and is the asymptote).', h: ['Which part of the model is the question asking about: a, b, or k?', 'Growth rate = b − 1 (as a percent). y-intercept = a + k. Asymptote = k.', 'Find the number in the model, then do that small step (subtract 1, add, or read it).'] },
  'Use a model': { s: 'Using a model means plugging in a time to get an amount, or finding the time that gives an amount.', h: ['Are you given the time (plug it in) or the amount (solve for time)?', 'Plug in: make sure the units match (hours → minutes?). Solve: graph both sides on a calculator and use intersect.', 'Type the model into the calculator and either evaluate it or intersect it with the target amount.'] },
  'Change units': { s: 'If the model counts weeks but you want days, the exponent must still count weeks. So use t/7.', h: ['What unit does the model use now? What unit do you want?', 'Smaller new unit (weeks → days): divide the exponent (t/7), which is a root of b. Bigger new unit (months → years): multiply (12t), which is b to a power.', 'Write the new exponent, or work out the new base with a calculator.'] },
  'Regression': { s: 'Regression is the calculator finding the curve that fits the data best. You read a and b from it.', h: ['What does b mean in this model?', 'b < 1 means it drops (1 − b) as a percent each period. b > 1 means it grows (b − 1).', 'Turn b into a percent change, or plug the model into the calculator to predict.'] },
  'Choose a model': { s: 'Linear = same difference. Quadratic = same second difference (or goes up then down). Exponential = same ratio.', h: ['Find the differences between neighbor y-values.', 'Same first differences → linear. Same second differences → quadratic. Same ratios → exponential.', 'Do the test that works, or use the story: fixed amount → linear, fixed percent → exponential, turns around → quadratic.'] },
  'Residuals': { s: 'A residual is how far off the model was: actual minus predicted.', h: ['First find what the model predicts by plugging in x.', 'Residual = actual − predicted. A negative residual means the model guessed too high.', 'Subtract (actual − predicted), then say overestimate (negative) or underestimate (positive).'] },
  'Residual plots': { s: 'A residual plot shows the leftover errors. Random dots = good model. A pattern = bad model.', h: ['Do the dots make a shape (curve, U, fan), or are they random?', 'Random scatter above and below → appropriate. Any clear pattern → not appropriate.', 'Decide pattern or no pattern, then pick appropriate (no pattern) or not appropriate (pattern).'] },
  'Evaluate compositions': { s: 'f(g(3)) means: do g first, then feed that answer into f. Inside first!', h: ['Which function is on the inside? Do that one first.', 'Plug the number into the inside function. Write down the answer.', 'Now plug that answer into the outside function.'] },
  'Compose expressions': { s: 'f(g(x)) means: in the rule for f, replace every x with the whole g(x), in parentheses.', h: ['Which function is outside? Write its rule.', 'Replace every x in that rule with (inside function), using parentheses.', 'Expand any squares like $(x-4)^2=x^2-8x+16$, then combine like terms.'] },
  'Tables & piecewise': { s: 'With tables, look up the inside first, then look up that answer for the outside. If it is not in the table, it is not defined.', h: ['Find the inside value in the top row of the table.', 'Read the number under it. Now look that number up for the outside function.', 'For piecewise functions, check which piece the input belongs to (less than, equal, or more than) before plugging in.'] },
  'Composite domain': { s: 'The domain is every x that works in BOTH steps: the inside function and then the outside function.', h: ['Is there a square root or a fraction anywhere?', 'Square roots need the inside ≥ 0. Fractions need the bottom ≠ 0. Check the inside function first.', 'Write the allowed x-values in interval notation. Do it before simplifying.'] },
  'Decomposition': { s: 'Decomposition is working backwards: find the inside chunk g(x), then whatever is done to it is f(x).', h: ['Look for a chunk inside parentheses, under a root, or inside | |.', 'That chunk is g(x). Now replace the chunk with x to get f(x).', 'Check: plug g into f and make sure you get the original function back.'] },
});
COURSE.addTips('u2', {
  'Inverse pairs': { s: 'An inverse runs the function backwards: if $f(a)=b$, then $f^{-1}(b)=a$. Just swap x and y.', h: ['What input and output are you given?', 'Swap them: the output becomes the input.', 'If $f(a)=b$, the answer for $f^{-1}(b)$ is $a$.'] },
  'Invertible': { s: 'A function has an inverse only if no output is hit twice. If the graph turns around, it is not invertible.', h: ['Does the graph only go up, or only go down?', 'If it turns around, two inputs give the same output.', 'Keep only one side of the turn to make it invertible.'] },
  'Inverse graphs': { s: 'The inverse graph is the original graph mirrored across the line $y=x$.', h: ['Find a few key points on $f$.', 'Swap each point’s x and y.', 'Plot the swapped points; it should look mirrored across $y=x$.'] },
  'Inverse equations': { s: 'To find $f^{-1}(x)$: swap x and y, then solve for y by undoing each step in reverse order.', h: ['Write $y=$ the function, then swap x and y.', 'Undo the adding/subtracting first.', 'Then undo the multiplying/dividing, and write $f^{-1}(x)=$.'] },
  'Rational inverses': { s: 'With x on top and bottom: swap, multiply by the bottom, move y terms left, factor out y, then divide.', h: ['Swap x and y, then multiply both sides by the bottom.', 'Distribute, then put every term with y on the left and everything else on the right.', 'Factor out y and divide by what is left with it.'] },
  'Verify inverses': { s: 'Two functions are inverses if plugging one into the other gives back just $x$, both ways.', h: ['Find $f(g(x))$ by plugging $g$ into $f$.', 'Simplify. Do you get exactly $x$?', 'Check $g(f(x))$ too. Both must be $x$.'] },
});
COURSE.addTips('u2', {
  'Log meaning': { s: 'A log asks: what power do I raise the base to? $\\log_2 8$ means “2 to what power is 8?” (answer: 3).', h: ['Find the base: the small number, or 10 if none is written ($e$ for ln).', 'Ask: base to what power gives the inside number?', 'That power is the answer of the log.'] },
  'Converting forms': { s: '$\\log_b c=a$ is the same as $b^a=c$. The base stays the base, and the log’s answer is the exponent.', h: ['Find the base, the exponent, and the result.', 'Log form: $\\log_{\\text{base}}(\\text{result})=\\text{exponent}$.', 'Exponential form: $\\text{base}^{\\text{exponent}}=\\text{result}$. No base means 10; ln means $e$.'] },
  'Evaluate logs': { s: 'To evaluate a log, find the power: base to what power equals the inside number? Fractions give negative answers.', h: ['Write it as base$^x$ = inside number.', 'If the numbers don’t match, write both as powers of the same small base (like 2 or 3).', 'Set the exponents equal and solve for $x$.'] },
  'Calculator logs': { s: 'LOG is base 10 and LN is base $e$. For another base, divide: $\\log_b c=\\dfrac{\\log c}{\\log b}$.', h: ['Which base is it? 10 → LOG, $e$ → LN.', 'Other base: type log(inside) ÷ log(base).', 'Round to 4 decimal places.'] },
  'Log scales': { s: 'On a log scale, 1, 10, 100, 1000 are equally spaced. Exponential data looks like a straight line.', h: ['Which two gridlines (powers of 10) is the number between?', 'Its height is $\\log$ of the number.', 'Straight line on a log scale → exponential growth.'] },
});
COURSE.addTips('u2', {
  'Log vs exponential tables': { s: 'Exponential: x adds the same amount while y multiplies. Logarithmic: x multiplies while y adds.', h: ['Look at the x-values first: are they adding or multiplying?', 'Now the y-values: adding or multiplying?', 'x adds & y multiplies → exponential. x multiplies & y adds → logarithmic. Otherwise → neither.'] },
  'Log graphs': { s: 'A log graph is the exponential graph mirrored over $y=x$. It passes through $(1,0)$ and has a vertical asymptote at $x=0$.', h: ['Take points from the exponential graph.', 'Swap each point’s x and y.', 'The asymptote $y=0$ becomes $x=0$.'] },
  'Exp-log inverses': { s: 'A log and an exponential with the same base undo each other: $b^{\\log_b x}=x$ and $\\log_b(b^x)=x$.', h: ['Plug one function into the other.', 'Cancel the log and the exponential with the same base.', 'If what’s left is exactly $x$ (both ways), they are inverses.'] },
  'Find exp/log inverses': { s: 'Switch x and y, then undo: turn an exponential into log form, or a log into exponential form.', h: ['Switch x and y.', 'Get the exponential part or the log part alone (divide out any number in front).', 'Change form: $b^y=x$ ↔ $y=\\log_b x$.'] },
  'Log AROC': { s: 'To get points on the log, swap the points from the exponential. Then use the AROC formula.', h: ['Swap each point: $(a,b)\\to(b,a)$.', 'AROC = (change in y) ÷ (change in x).', 'Simplify the fraction.'] },
});
