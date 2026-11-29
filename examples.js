window.CSSI_EXAMPLES = {
  'Basics': [
    {
      title: 'Element selectors',
      guide: `
<h3>Element selectors</h3>
<p>A CSS rule has a <b>selector</b> (which elements to style) and <b>declarations</b> (how to style them). The selector <code>p</code> matches every <code>&lt;p&gt;</code> element on the page.</p>
<h4>Try it</h4>
<ol>
<li>In the CSS pane, change <code>darkblue</code> to <code>green</code> and watch the heading change.</li>
<li>Change <code>font-size: 20px</code> to <code>30px</code>. Both paragraphs grow, because one rule styles them all.</li>
<li>Add a new rule for <code>body</code> with <code>background: lightyellow;</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Element selectors</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Hello, CSS!</h1>
    <p>Styles can target every element of one type.</p>
    <p>Both paragraphs share the same rule.</p>
</body>
</html>
`,
      css: `
h1 {
    color: darkblue;
}

p {
    color: gray;
    font-size: 20px;
}
`
    },
    {
      title: 'Classes and IDs',
      guide: `
<h3>Classes and IDs</h3>
<p>To style only some elements, give them a name in the HTML. A <b>class</b> can be used on many elements and is selected with a dot (<code>.note</code>). An <b>ID</b> is used once and is selected with a hash (<code>#special</code>).</p>
<h4>Try it</h4>
<ol>
<li>In the HTML pane, add <code>class="note"</code> to the last paragraph. It joins the other notes.</li>
<li>Change the <code>border-left</code> colour from <code>orange</code> to <code>purple</code>.</li>
<li>Add <code>font-style: italic;</code> to <code>#special</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Classes and IDs</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <p class="note">A note, selected by class.</p>
    <p class="note">Another note.</p>
    <p id="special">One special paragraph, selected by ID.</p>
</body>
</html>
`,
      css: `
.note {
    background: lightyellow;
    border-left: 4px solid orange;
    padding: 8px;
}

#special {
    color: white;
    background: crimson;
    padding: 8px;
}
`
    }
  ],
  'Colors': [
    {
      title: 'Named colors and hex codes',
      guide: `
<h3>Colors</h3>
<p>CSS can describe a colour by name (<code>tomato</code>), by a hex code (<code>#2e8b57</code>: red, green and blue as two hex digits each) or with <code>rgb(red, green, blue)</code>, where each value goes from 0 to 255.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>tomato</code> to <code>gold</code>, then to <code>#ff69b4</code>.</li>
<li>In <code>rgb(70, 130, 180)</code>, set the last number to <code>0</code>. What colour do you get?</li>
<li>Add a <code>color:</code> declaration to <code>.a</code> to change its text colour.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Colors</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <p class="a">Named color: tomato</p>
    <p class="b">Hex color: #2e8b57</p>
    <p class="c">RGB color: rgb(70, 130, 180)</p>
</body>
</html>
`,
      css: `
.a {
    background: tomato;
}

.b {
    background: #2e8b57;
    color: white;
}

.c {
    background: rgb(70, 130, 180);
    color: white;
}

p {
    padding: 12px;
}
`
    },
    {
      title: 'Transparency and gradients',
      guide: `
<h3>Transparency and gradients</h3>
<p><code>linear-gradient()</code> blends two or more colours. <code>rgba()</code> adds a fourth value between 0 (invisible) and 1 (solid) to make a colour see-through, so the grey page shows through the blue box.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>to right</code> to <code>to bottom</code> to turn the gradient.</li>
<li>Add a third colour: <code>linear-gradient(to right, purple, orange, yellow)</code>.</li>
<li>Change <code>0.4</code> to <code>0.8</code>, then to <code>0.1</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Gradients</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="gradient">Gradient</div>
    <div class="see-through">Half transparent</div>
</body>
</html>
`,
      css: `
body {
    background: #ddd;
    font-family: sans-serif;
}

div {
    padding: 30px;
    margin-bottom: 10px;
    color: white;
    font-size: 24px;
}

.gradient {
    background: linear-gradient(to right, purple, orange);
}

.see-through {
    background: rgba(0, 0, 255, 0.4);
}
`
    }
  ],
  'Text': [
    {
      title: 'Fonts and sizes',
      guide: `
<h3>Fonts and sizes</h3>
<p><code>font-family</code> lists fonts in order of preference. The last one (<code>serif</code>, <code>sans-serif</code>, <code>monospace</code>) is a fallback in case the others are missing. <code>font-size</code> sets the size and <code>font-weight</code> the thickness.</p>
<h4>Try it</h4>
<ol>
<li>Change the heading font to <code>"Courier New", monospace</code>.</li>
<li>Change <code>font-weight: bold</code> to <code>normal</code>.</li>
<li>Make the heading <code>60px</code> tall.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Fonts</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>A serif heading</h1>
    <p>Body text in a sans-serif font.</p>
    <code>Monospace code</code>
</body>
</html>
`,
      css: `
h1 {
    font-family: Georgia, serif;
    font-size: 40px;
}

p {
    font-family: Arial, sans-serif;
    font-size: 18px;
    font-weight: bold;
}

code {
    font-family: monospace;
    font-style: italic;
}
`
    },
    {
      title: 'Alignment and decoration',
      guide: `
<h3>Alignment and decoration</h3>
<p>Text properties control how text is laid out: <code>text-align</code> moves it left, right or to the centre, <code>text-transform</code> changes its case, <code>letter-spacing</code> and <code>line-height</code> add space, and <code>text-decoration</code> adds or removes lines such as underlines.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>text-align: center</code> to <code>right</code>.</li>
<li>Set <code>line-height</code> to <code>1</code>, then to <code>3</code>.</li>
<li>Change the link to <code>text-decoration: underline;</code> and hover over it.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Text styling</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h2>Centered title</h2>
    <p class="loose">Wide letter spacing and tall lines of text that wrap over several lines when the window is narrow.</p>
    <a href="#">A link without underline</a>
</body>
</html>
`,
      css: `
h2 {
    text-align: center;
    text-transform: uppercase;
    text-decoration: underline;
}

.loose {
    letter-spacing: 2px;
    line-height: 2;
}

a {
    text-decoration: none;
    color: teal;
}
`
    }
  ],
  'Box model': [
    {
      title: 'Margin, border and padding',
      guide: `
<h3>The box model</h3>
<p>Every element is a box. From the inside out: the <b>content</b>, then <b>padding</b> (space inside the border), the <b>border</b>, and the <b>margin</b> (space outside the border).</p>
<h4>Try it</h4>
<ol>
<li>Change <code>padding: 20px</code> to <code>40px</code>. The content moves away from the border.</li>
<li>Change <code>margin: 30px</code> to <code>0</code>. The boxes move to the edge.</li>
<li>Change <code>border-radius</code> to <code>50px</code>.</li>
<li>Set <code>border: 5px dashed navy</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Box model</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="box">Content</div>
    <div class="box rounded">Rounded content</div>
</body>
</html>
`,
      css: `
.box {
    width: 200px;
    padding: 20px;
    border: 5px solid navy;
    margin: 30px;
    background: lightblue;
}

.rounded {
    border-radius: 20px;
    box-sizing: border-box;
}
`
    }
  ],
  'Layout': [
    {
      title: 'Flexbox row',
      guide: `
<h3>Flexbox</h3>
<p><code>display: flex</code> turns an element into a flex container and lays its children out in a row. <code>justify-content</code> spaces them along the row and <code>align-items</code> lines them up across it.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>space-between</code> to <code>center</code>, then <code>flex-end</code>.</li>
<li>Add <code>flex-direction: column;</code> to <code>.row</code> to stack the items.</li>
<li>In the HTML pane, copy one <code>&lt;div class="item"&gt;</code> line to add a fourth item.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Flexbox</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="row">
        <div class="item">1</div>
        <div class="item">2</div>
        <div class="item">3</div>
    </div>
</body>
</html>
`,
      css: `
.row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    background: #eee;
    padding: 10px;
}

.item {
    background: steelblue;
    color: white;
    padding: 20px;
    font-size: 24px;
}
`
    },
    {
      title: 'Grid',
      guide: `
<h3>Grid</h3>
<p><code>display: grid</code> lays children out in rows and columns. <code>repeat(3, 1fr)</code> means "three columns of equal width", where <code>fr</code> is a share of the available space.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>repeat(3, 1fr)</code> to <code>repeat(2, 1fr)</code>. The six items now make three rows.</li>
<li>Try <code>grid-template-columns: 2fr 1fr 1fr;</code> for a wide first column.</li>
<li>Change <code>gap</code> to <code>30px</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Grid</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="grid">
        <div>A</div>
        <div>B</div>
        <div>C</div>
        <div>D</div>
        <div>E</div>
        <div>F</div>
    </div>
</body>
</html>
`,
      css: `
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}

.grid div {
    background: seagreen;
    color: white;
    padding: 24px;
    text-align: center;
}
`
    }
  ]
};
