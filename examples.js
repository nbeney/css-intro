window.CSSI_EXAMPLES = {
  'Basics': [
    {
      title: 'Element selectors',
      html: `<!DOCTYPE html>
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
      css: `h1 {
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
      html: `<!DOCTYPE html>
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
      css: `.note {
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
      html: `<!DOCTYPE html>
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
      css: `.a {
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
      html: `<!DOCTYPE html>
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
      css: `body {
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
      html: `<!DOCTYPE html>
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
      css: `h1 {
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
      html: `<!DOCTYPE html>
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
      css: `h2 {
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
      html: `<!DOCTYPE html>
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
      css: `.box {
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
      html: `<!DOCTYPE html>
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
      css: `.row {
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
      html: `<!DOCTYPE html>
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
      css: `.grid {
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
