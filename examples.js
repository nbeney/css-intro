// Shared guide snippet: a box model diagram built with inline styles (no external image needed)
const BOX_DIAGRAM = `
<div style="max-width:340px;margin:12px auto;font:12px sans-serif;color:#222;text-align:center;">
  <div style="background:#f9cc9d;border:1px dashed #555;padding:14px;">margin
    <div style="background:#fddd9b;border:4px solid #444;padding:14px;">border
      <div style="background:#c3d08b;padding:14px;">padding
        <div style="background:#8cb6c0;padding:16px;">content</div>
      </div>
    </div>
  </div>
</div>`;

window.CSSI_EXAMPLES = {

  /* ======================================================================
     1. GETTING STARTED
     ====================================================================== */
  '🚀 Getting started': [
    {
      title: 'Meet CSS (before)',
      guide: `
<h3>Welcome to CSS! 👋</h3>
<p><b>HTML</b> describes <i>what</i> is on a page: headings, paragraphs, lists, links. <b>CSS</b> (Cascading Style Sheets) describes <i>how it looks</i>: colors, fonts, spacing, layout, even animations.</p>
<p>Look at the Result pane. This page is pure HTML with no CSS at all. It works and it's readable, but it looks like a document from 1995. That "plain" look is the browser's default style.</p>
<h4>How this playground works</h4>
<ul>
<li><b>HTML</b> pane: the content of the page.</li>
<li><b>CSS</b> pane: the styles. They apply when the HTML links to them with <code>&lt;link rel="stylesheet" href="styles.css"&gt;</code>.</li>
<li><b>Result</b> pane: updates live as you type ⚡</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Change "Pixel the Cat" to your own name.</li>
<li>Add another <code>&lt;li&gt;</code> to the list.</li>
<li>Notice how the browser already styles things: big bold headings, bullets, blue underlined links. Those are default styles, and CSS lets you override all of them.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a third heading and a paragraph of your own.</li>
<li>Add a second link. Which default color and decoration does it get?</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Pixel the cat</title>
</head>
<body>
    <h1>Pixel the Cat</h1>
    <p>Hi! I am a small cat with big opinions about naps.</p>

    <h2>Favourite things</h2>
    <ul>
        <li>Sunny windowsills</li>
        <li>Cardboard boxes</li>
        <li>Anything on a high shelf</li>
    </ul>

    <h2>Contact</h2>
    <p>Want to say hello? <a href="https://example.com">Visit my website</a>.</p>
</body>
</html>
`,
      css: ``
    },
    {
      title: 'Meet CSS (after)',
      guide: `
<h3>The same page, with style ✨</h3>
<p>This is exactly the same HTML as the previous lesson. The only differences: one extra line in <code>&lt;head&gt;</code> that links a stylesheet, and some CSS in the CSS pane.</p>
<pre><code>&lt;link rel="stylesheet" href="styles.css"&gt;</code></pre>
<p>Don't worry about understanding every line yet. Over the next lessons you'll learn what each part does. For now, just play.</p>
<h4>Try it</h4>
<ol>
<li>Change the <code>background</code> value of <code>body</code> to another color, like <code>lavender</code>.</li>
<li>Change the <code>font-size</code> of the <code>h1</code>.</li>
<li>Delete the <code>&lt;link&gt;</code> line in the HTML pane. The styling vanishes. Put it back and it returns. That line is the bridge between HTML and CSS.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the heading <code>purple</code> instead of <code>tomato</code>.</li>
<li>Make the list items bigger using <code>font-size</code> on <code>li</code>.</li>
<li>Find a color name you like: <code>teal</code>, <code>coral</code>, <code>gold</code>, <code>hotpink</code>... there are 140 of them!</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Pixel the cat</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Pixel the Cat</h1>
    <p>Hi! I am a small cat with big opinions about naps.</p>

    <h2>Favourite things</h2>
    <ul>
        <li>Sunny windowsills</li>
        <li>Cardboard boxes</li>
        <li>Anything on a high shelf</li>
    </ul>

    <h2>Contact</h2>
    <p>Want to say hello? <a href="https://example.com">Visit my website</a>.</p>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    background: #fff8e7;
    color: #333;
    max-width: 600px;
    margin: 40px auto;
}

h1 {
    color: tomato;
    font-size: 48px;
}

h2 {
    color: darkslateblue;
}

a {
    color: teal;
}
`
    },
    {
      title: 'Inline styles',
      guide: `
<h3>Inline styles</h3>
<p>The simplest way to add CSS: put it directly on an element using the <code>style</code> attribute.</p>
<pre><code>&lt;h1 style="color: tomato; font-size: 48px;"&gt;Hello&lt;/h1&gt;</code></pre>
<p>Inside the quotes you write <b>declarations</b>. Each one is a <b>property</b>, a colon, a <b>value</b>, and a semicolon: <code>property: value;</code></p>
<p>Notice there's <b>no link to a stylesheet</b> in this page. Inline styles don't need one.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>tomato</code> to <code>royalblue</code>.</li>
<li>Add <code>text-align: center;</code> to the <code>h1</code>'s style.</li>
<li>Add a <code>style</code> attribute to the second <code>&lt;p&gt;</code>: <code>style="background-color: yellow;"</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the first paragraph <code>italic</code> using <code>font-style: italic;</code>.</li>
<li>Give the <code>&lt;body&gt;</code> a background color. Everything inside sits on it.</li>
<li>Style one <code>&lt;li&gt;</code> differently from the others.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Inline styles</title>
</head>
<body>
    <h1 style="color: tomato; font-size: 48px;">Pixel the Cat</h1>
    <p style="color: gray; font-size: 20px;">Hi! I am a small cat with big opinions about naps.</p>
    <p style="color: gray; font-size: 20px;">I accept treats as payment.</p>

    <h2 style="color: darkslateblue;">Favourite things</h2>
    <ul>
        <li>Sunny windowsills</li>
        <li>Cardboard boxes</li>
        <li>Anything on a high shelf</li>
    </ul>
</body>
</html>
`,
      css: ``
    },
    {
      title: 'Embedded styles',
      guide: `
<h3>Embedded styles: the <code>&lt;style&gt;</code> element</h3>
<p>Inline styles work, but look at the HTML: the same <code>color: gray; font-size: 20px;</code> is repeated on every paragraph. Imagine 200 paragraphs! 😱 Problems with inline styles:</p>
<ul>
<li><b>Repetition:</b> to change the look, you edit every element.</li>
<li><b>Mess:</b> content and styling are tangled together.</li>
<li><b>Limits:</b> inline styles can't do things like hover effects or media queries.</li>
</ul>
<p>The fix: write the rule <b>once</b> in a <code>&lt;style&gt;</code> element in the <code>&lt;head&gt;</code>:</p>
<pre><code>p {
    color: gray;
    font-size: 20px;
}</code></pre>
<p>Here <code>p</code> is a <b>selector</b> (which elements?) and what's inside <code>{ }</code> are the declarations (what to do to them). An <b>element selector</b> matches every element of that type.</p>
<p>The CSS pane is not used in this lesson, because the styles live inside the HTML.</p>
<h4>Try it</h4>
<ol>
<li>Change the color of <code>p</code>. All three paragraphs change at once.</li>
<li>Add a rule for <code>h2</code> with <code>color: seagreen;</code>.</li>
<li>Add a rule for <code>li</code> with <code>margin-bottom: 8px;</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Style <code>body</code> with a <code>background-color</code> and <code>font-family: Georgia, serif;</code>.</li>
<li>Give <code>h1</code> a <code>text-decoration: underline;</code>.</li>
<li>One paragraph still has an inline style. Which wins, the inline or the <code>&lt;style&gt;</code> rule? Experiment!</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Embedded styles</title>
    <style>
        h1 {
            color: tomato;
            font-size: 48px;
        }

        p {
            color: gray;
            font-size: 20px;
        }
    </style>
</head>
<body>
    <h1>Pixel the Cat</h1>
    <p>Hi! I am a small cat with big opinions about naps.</p>
    <p>I accept treats as payment.</p>
    <p>Please do not touch the tail.</p>

    <h2>Favourite things</h2>
    <ul>
        <li>Sunny windowsills</li>
        <li>Cardboard boxes</li>
        <li>Anything on a high shelf</li>
    </ul>
</body>
</html>
`,
      css: ``
    },
    {
      title: 'External stylesheets',
      guide: `
<h3>External stylesheets 📄</h3>
<p>Embedded styles are better, but they only work for <i>one</i> page. A real website has many pages that should look alike. The professional solution: put CSS in its own file (<code>styles.css</code>) and link to it from every page:</p>
<pre><code>&lt;link rel="stylesheet" href="styles.css"&gt;</code></pre>
<h4>Why it's usually the best option</h4>
<ul>
<li><b>One file, many pages:</b> change it once, the whole site updates.</li>
<li><b>Separation:</b> HTML is content, CSS is presentation. Easier to read both.</li>
<li><b>Caching:</b> browsers download the file once and reuse it.</li>
</ul>
<p>This is how the rest of the course works: the HTML pane holds the page, the CSS pane is <code>styles.css</code>.</p>
<h4>Try it</h4>
<ol>
<li>Edit the <code>h1</code> color in the CSS pane.</li>
<li>Remove the <code>&lt;link&gt;</code> line in the HTML and watch the styling disappear. Put it back.</li>
<li>Change <code>href="styles.css"</code> to <code>href="oops.css"</code>. The file doesn't exist, so nothing loads. A typo in the filename is a classic bug 🐛</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a rule for <code>a</code> that colors links <code>deeppink</code>.</li>
<li>Add a <code>border-bottom: 2px solid tomato;</code> to <code>h2</code>.</li>
<li>Add a second paragraph in the HTML. It's styled automatically, with no extra CSS!</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>External stylesheet</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Pixel the Cat</h1>
    <p>Hi! I am a small cat with big opinions about naps.</p>

    <h2>Favourite things</h2>
    <ul>
        <li>Sunny windowsills</li>
        <li>Cardboard boxes</li>
        <li>Anything on a high shelf</li>
    </ul>

    <h2>Contact</h2>
    <p>Say hello: <a href="https://example.com">my website</a></p>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    color: #333;
}

h1 {
    color: tomato;
    font-size: 48px;
}

h2 {
    color: darkslateblue;
}

li {
    margin-bottom: 6px;
}
`
    }
  ],

  /* ======================================================================
     2. SELECTOR BASICS
     ====================================================================== */
  '🎯 Selector basics': [
    {
      title: 'Classes and IDs',
      guide: `
<h3>Classes and IDs</h3>
<p>Element selectors style <i>everything</i> of one type. Often you want to style just <i>some</i> elements. Enter <b>classes</b> and <b>IDs</b>.</p>
<h4>Classes: reusable labels</h4>
<p>Add <code>class="done"</code> to any element, then select it with a dot: <code>.done { ... }</code>. Many elements can share a class, and one element can have several: <code>class="urgent done"</code>.</p>
<h4>IDs: unique names</h4>
<p>Add <code>id="main-title"</code> and select it with a hash: <code>#main-title { ... }</code>. An ID must be used <b>only once</b> per page.</p>
<p>💡 Rule of thumb: use <b>classes</b> for styling. Keep IDs for special unique things (and links to page sections).</p>
<h4>Try it</h4>
<ol>
<li>Add <code>class="done"</code> to the "Buy milk" item.</li>
<li>Add <code>class="urgent"</code> to "Call grandma".</li>
<li>Give one item both: <code>class="urgent done"</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Create a <code>.optional</code> class (gray and italic) and apply it to an item.</li>
<li>Give a heading an ID and style it with <code>#</code>.</li>
<li>Use a class to give one task a <code>background-color</code> highlight.</li>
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
    <h1 id="main-title">Today's to-do list</h1>
    <ul>
        <li>Buy milk</li>
        <li>Walk the dog</li>
        <li>Call grandma</li>
        <li>Learn CSS</li>
    </ul>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    font-size: 20px;
}

#main-title {
    color: darkslateblue;
}

.done {
    text-decoration: line-through;
    color: gray;
}

.urgent {
    color: crimson;
    font-weight: bold;
}
`
    },
    {
      title: 'Grouping and combinators',
      guide: `
<h3>Selecting smarter 🧠</h3>
<p>Selectors can be combined to be precise:</p>
<ul>
<li><code>h1, h2, h3 { }</code>: <b>grouping</b> with commas; the same rule for several selectors.</li>
<li><code>nav a { }</code>: <b>descendant</b> (a space); any <code>a</code> anywhere inside a <code>nav</code>.</li>
<li><code>ul &gt; li { }</code>: <b>child</b>; only <code>li</code> directly inside <code>ul</code> (not deeper).</li>
<li><code>h2 + p { }</code>: <b>adjacent sibling</b>; the <code>p</code> right after an <code>h2</code>.</li>
<li><code>.card.featured { }</code>: no space means <b>both classes</b> on the same element.</li>
</ul>
<p>The space matters a lot: <code>.card .title</code> (title <i>inside</i> card) is very different from <code>.card.title</code> (one element with both classes).</p>
<h4>Try it</h4>
<ol>
<li>The links in the nav are styled via <code>nav a</code>. The link in the article is not. Why?</li>
<li>Change <code>ul &gt; li</code> to <code>ul li</code>. What happens to the nested list items?</li>
<li>Add <code>h3</code> to the group <code>h1, h2</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Style only links inside <code>article</code> with <code>article a</code>.</li>
<li>Make the paragraph right after each <code>h2</code> bigger with <code>h2 + p</code>.</li>
<li>Make only the <i>direct</i> <code>li</code> children of the outer list bold.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Combinators</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav>
        <a href="#">Home</a>
        <a href="#">Blog</a>
        <a href="#">About</a>
    </nav>

    <article>
        <h1>Cat facts</h1>
        <h2>Sleeping</h2>
        <p>Cats sleep 12 to 16 hours a day.</p>
        <p>Read more on <a href="#">this page</a>.</p>
        <h2>Hobbies</h2>
        <p>Here are some favourites:</p>
        <ul>
            <li>Napping
                <ul>
                    <li>In the sun</li>
                    <li>In a box</li>
                </ul>
            </li>
            <li>Staring at walls</li>
        </ul>
    </article>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    max-width: 600px;
    margin: 20px auto;
}

h1, h2 {
    color: darkslateblue;
}

nav a {
    color: white;
    background: darkslateblue;
    padding: 6px 12px;
    text-decoration: none;
    border-radius: 4px;
}

ul > li {
    color: seagreen;
}
`
    }
  ],

  /* ======================================================================
     3. COLORS AND BACKGROUNDS
     ====================================================================== */
  '🎨 Colors and backgrounds': [
    {
      title: 'Colors',
      guide: `
<h3>Colors 🌈</h3>
<p>Two properties do most of the work: <code>color</code> (text color) and <code>background-color</code>. CSS offers several ways to write a color:</p>
<ul>
<li><b>Names:</b> <code>tomato</code>, <code>teal</code>, <code>rebeccapurple</code> (140 are available).</li>
<li><b>Hex:</b> <code>#ff6347</code>: red, green, blue as two hex digits each. <code>#f63</code> is a short form.</li>
<li><b>RGB:</b> <code>rgb(255, 99, 71)</code>: red, green, blue from 0 to 255.</li>
<li><b>HSL:</b> <code>hsl(9, 100%, 64%)</code>: hue (0-360° around the color wheel), saturation, lightness. Great for making variations: just change the lightness!</li>
<li><b>Transparency:</b> <code>rgb(0 0 0 / 50%)</code> or <code>hsl(9 100% 64% / 0.5)</code>: the last number is <b>alpha</b> (0 = invisible, 1 = solid).</li>
</ul>
<h4>♿ Contrast matters</h4>
<p>Light gray text on a white background looks stylish but is hard to read for many people. Aim for strong contrast between text and background.</p>
<h4>Try it</h4>
<ol>
<li>Change the hue in <code>.hsl</code> from <code>200</code> to <code>340</code> and watch it travel the color wheel.</li>
<li>Change the alpha in <code>.alpha</code> from <code>0.4</code> to <code>0.9</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Write the same orange four ways: name, hex, rgb, hsl.</li>
<li>Make three shades of one hue by changing only the lightness in <code>hsl()</code>: 30%, 50%, 80%.</li>
<li>Pick a text and background pair with good contrast for the <code>.swatch</code> boxes.</li>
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
    <div class="swatch named">Named: tomato</div>
    <div class="swatch hex">Hex: #2e8b57</div>
    <div class="swatch rgb">RGB: rgb(65, 105, 225)</div>
    <div class="swatch hsl">HSL: hsl(200, 80%, 45%)</div>
    <div class="swatch alpha">RGB with alpha: 40% black</div>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    background: #f4f4f4;
}

.swatch {
    padding: 16px;
    margin: 8px;
    color: white;
    font-size: 18px;
}

.named { background-color: tomato; }
.hex   { background-color: #2e8b57; }
.rgb   { background-color: rgb(65, 105, 225); }
.hsl   { background-color: hsl(200, 80%, 45%); }
.alpha { background-color: rgb(0 0 0 / 0.4); }
`
    },
    {
      title: 'Backgrounds and gradients',
      guide: `
<h3>Backgrounds</h3>
<p><code>background-color</code> is just the start. The <code>background-image</code> property can use an image file or a <b>gradient</b>, which is generated by the browser and needs no file at all:</p>
<ul>
<li><code>linear-gradient(to right, gold, tomato)</code>: a straight blend. You can use an angle: <code>135deg</code>.</li>
<li><code>radial-gradient(circle, white, steelblue)</code>: radiates from the center.</li>
</ul>
<p>For real images: <code>background-image: url("photo.jpg");</code> with these helpers:</p>
<ul>
<li><code>background-size: cover</code>: fill the box (may crop); <code>contain</code>: fit entirely.</li>
<li><code>background-repeat: no-repeat</code> | <code>repeat-x</code>...</li>
<li><code>background-position: center</code></li>
</ul>
<p>The <code>background</code> shorthand can combine them all into one line.</p>
<h4>Try it</h4>
<ol>
<li>Change the angle of the first gradient to <code>45deg</code>.</li>
<li>Add a third color to the sunset gradient.</li>
<li>Change <code>circle</code> to <code>ellipse</code> in the radial one.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Create your own gradient for the <code>.mine</code> box.</li>
<li>Try a hard edge: <code>linear-gradient(to right, tomato 50%, gold 50%)</code> makes two solid stripes.</li>
<li>Look up <code>repeating-linear-gradient</code> and make stripes 🦓</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Backgrounds</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="box sunset">Sunset</div>
    <div class="box orb">Orb</div>
    <div class="box mine">Your turn!</div>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 12px;
}

.box {
    height: 110px;
    margin-bottom: 12px;
    color: white;
    font-size: 28px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
}

.sunset {
    background: linear-gradient(to right, gold, tomato);
}

.orb {
    background: radial-gradient(circle, white, steelblue);
}

.mine {
    background: gray;
}
`
    }
  ],

  /* ======================================================================
     4. TEXT AND FONTS
     ====================================================================== */
  '✍️ Text and fonts': [
    {
      title: 'Styling text',
      guide: `
<h3>Typography basics</h3>
<p>Most of the web is text, so text styling pays off quickly:</p>
<ul>
<li><code>font-family</code>: a <b>stack</b> of fonts, ending with a generic one: <code>Georgia, "Times New Roman", serif</code>. The browser uses the first one available.</li>
<li><code>font-size</code>, <code>font-weight</code> (<code>normal</code>, <code>bold</code>, or 100-900), <code>font-style: italic</code></li>
<li><code>line-height</code>: space between lines. Try a unitless <code>1.5</code> for readable paragraphs.</li>
<li><code>letter-spacing</code>, <code>text-transform</code> (<code>uppercase</code>, <code>capitalize</code>), <code>text-decoration</code>, <code>text-align</code></li>
</ul>
<p>Generic families: <code>serif</code>, <code>sans-serif</code>, <code>monospace</code>, <code>cursive</code>.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>line-height</code> on <code>.story</code> from <code>1.6</code> to <code>1</code>, then <code>2.2</code>. Which is easiest to read?</li>
<li>Switch the heading's <code>font-family</code> to <code>"Courier New", monospace</code>.</li>
<li>Add <code>text-align: justify;</code> to the story.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the <code>.tagline</code> uppercase with wide <code>letter-spacing</code>.</li>
<li>Remove the underline from the link, then add it back only on hover (you'll learn <code>:hover</code> soon).</li>
<li>Style the first sentence differently using a <code>&lt;span&gt;</code> and a class.</li>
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
    <h1>The Lighthouse Keeper</h1>
    <p class="tagline">a short story</p>
    <p class="story">Every evening, as the sun slipped into the sea, the old keeper climbed the spiral stairs and lit the great lamp. Ships far out on the dark water turned toward its light and found their way home. Nobody ever thanked him, but he never minded.</p>
    <p class="story">Read more stories <a href="#">here</a>.</p>
</body>
</html>
`,
      css: `
body {
    font-family: Georgia, "Times New Roman", serif;
    max-width: 560px;
    margin: 30px auto;
    color: #2b2b2b;
}

h1 {
    font-size: 40px;
    text-align: center;
    margin-bottom: 0;
}

.tagline {
    text-align: center;
    color: gray;
    font-style: italic;
}

.story {
    font-size: 18px;
    line-height: 1.6;
}
`
    },
    {
      title: 'Web fonts (Google Fonts)',
      guide: `
<h3>Using web fonts 🔤</h3>
<p>Visitors only see fonts installed on their device, so <code>font-family: "Pacifico"</code> would fail for most people. <b>Web fonts</b> are downloaded by the browser on demand. <a href="https://fonts.google.com" target="_blank" rel="noopener">Google Fonts</a> is a free library of them.</p>
<h4>How to use one</h4>
<ol>
<li>Pick a font at fonts.google.com and copy the <code>&lt;link&gt;</code> snippet it gives you.</li>
<li>Paste it into your HTML <code>&lt;head&gt;</code> (look in the HTML pane for an example).</li>
<li>Use the font's name in <code>font-family</code>, <b>with fallbacks</b>: <code>"Pacifico", cursive</code>.</li>
</ol>
<p>Fallbacks matter: until the font loads, or if it fails, the browser uses the next font in the list.</p>
<p>⚡ Tip: only load the weights you use (e.g. <code>wght@400;700</code>). Each one costs download time.</p>
<p>🔒 Privacy note: loading from Google's servers shares visitors' IP addresses with Google. Some sites download the font files and host them themselves instead.</p>
<h4>Try it</h4>
<ol>
<li>Change the headline font to <code>"Nunito", sans-serif</code>. It's already loaded!</li>
<li>Change <code>700</code> to <code>400</code> in the <code>.title</code> rule's <code>font-weight</code> (for Nunito).</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Visit Google Fonts, pick a new font, and replace the <code>&lt;link&gt;</code> in the HTML. Use it for the heading.</li>
<li>Combine two fonts: a decorative one for headings, a readable one for body text.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Web fonts</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&family=Pacifico&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Sunny Day Bakery</h1>
    <p class="title">Fresh bread, warm cookies, happy mornings</p>
    <p>We bake everything from scratch before sunrise. Come say hello and take home something delicious!</p>
</body>
</html>
`,
      css: `
body {
    font-family: "Nunito", Arial, sans-serif;
    font-size: 20px;
    background: #fff4e0;
    color: #4a3426;
    max-width: 560px;
    margin: 30px auto;
}

h1 {
    font-family: "Pacifico", cursive;
    font-size: 52px;
    color: #d2691e;
    margin-bottom: 0;
}

.title {
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 2px;
}
`
    }
  ],

  /* ======================================================================
     5. THE BOX MODEL
     ====================================================================== */
  '📦 The box model': [
    {
      title: 'The box model',
      guide: `
<h3>Everything is a box 📦</h3>
<p>This is the most important idea in CSS: <b>every element is a rectangular box</b>, made of four layers:</p>
${BOX_DIAGRAM}
<ul>
<li><b>Content:</b> the text or image itself (<code>width</code> and <code>height</code>).</li>
<li><b>Padding:</b> space <i>inside</i> the box, between content and border.</li>
<li><b>Border:</b> the edge line.</li>
<li><b>Margin:</b> space <i>outside</i>, pushing other boxes away.</li>
</ul>
<h4>⚠️ The width gotcha</h4>
<p>By default, <code>width: 200px</code> sets the <i>content</i> width. Padding and border are added on top, so the box ends up wider than 200px. Confusing! Most developers fix this with:</p>
<pre><code>* { box-sizing: border-box; }</code></pre>
<p>Now <code>width</code> includes padding and border, which is what you'd expect. 🎉 (<code>*</code> selects every element.)</p>
<h4>Try it</h4>
<ol>
<li>Compare the two boxes. Both have <code>width: 200px</code> and the same padding and border, but the first looks wider. Why?</li>
<li>Add <code>box-sizing: border-box;</code> to the first box and watch it shrink to match.</li>
<li>Change <code>padding</code> and <code>margin</code> and see which is inside and which is outside.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add the universal <code>* { box-sizing: border-box; }</code> rule at the top.</li>
<li>Make a box exactly 300px wide <i>in total</i>, including a 10px border and 20px padding.</li>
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
    <div class="box content-box">content-box (default)</div>
    <div class="box border-box">border-box</div>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    background: #eee;
}

.box {
    width: 200px;
    padding: 20px;
    border: 6px solid darkslateblue;
    margin: 20px;
    background: white;
}

.border-box {
    box-sizing: border-box;
}
`
    },
    {
      title: 'Borders, radius, shadows',
      guide: `
<h3>Borders and shapes</h3>
<p>The <code>border</code> shorthand takes <b>width, style, color</b>:</p>
<pre><code>border: 3px solid tomato;</code></pre>
<p>Styles include <code>solid</code>, <code>dashed</code>, <code>dotted</code>, <code>double</code>. You can style one side only: <code>border-bottom</code>, <code>border-left</code>...</p>
<ul>
<li><code>border-radius</code>: rounded corners. <code>50%</code> on a square makes a circle ⭕</li>
<li><code>box-shadow: x y blur color</code>: e.g. <code>0 4px 10px rgb(0 0 0 / 0.3)</code>. Soft, subtle shadows look best.</li>
<li><code>outline</code>: like a border, but it doesn't take up space. Handy for focus rings and debugging.</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Change the radius of <code>.card</code> to <code>0</code>, then <code>30px</code>.</li>
<li>Make the shadow bigger: change <code>10px</code> blur to <code>30px</code>.</li>
<li>Change the avatar's <code>border-radius</code> from <code>50%</code> to <code>10px</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Give the <code>.badge</code> a <code>dashed</code> border and fully rounded ends (<code>border-radius: 999px</code>).</li>
<li>Give the card only a thick <b>left</b> border in an accent color.</li>
<li>Try two shadows separated by a comma for a "glow" effect.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Borders</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="card">
        <div class="avatar">🐱</div>
        <h2>Pixel</h2>
        <span class="badge">Professional napper</span>
        <p>Available for lap sitting, weekdays only.</p>
    </div>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #e9eef5;
    padding: 20px;
}

.card {
    width: 280px;
    margin: 0 auto;
    padding: 24px;
    background: white;
    border: 2px solid lightsteelblue;
    border-radius: 12px;
    box-shadow: 0 4px 10px rgb(0 0 0 / 0.2);
    text-align: center;
}

.avatar {
    width: 90px;
    height: 90px;
    margin: 0 auto 10px;
    font-size: 48px;
    line-height: 90px;
    background: gold;
    border-radius: 50%;
}

.badge {
    display: inline-block;
    padding: 4px 12px;
    background: lightsteelblue;
    border-radius: 4px;
    font-size: 14px;
}
`
    },
    {
      title: 'Margin and padding',
      guide: `
<h3>Spacing like a pro</h3>
<p><code>margin</code> and <code>padding</code> accept shorthand values:</p>
<ul>
<li><code>padding: 10px;</code>: all four sides</li>
<li><code>padding: 10px 20px;</code>: top &amp; bottom, then left &amp; right</li>
<li><code>padding: 10px 20px 30px;</code>: top, left &amp; right, bottom</li>
<li><code>padding: 10px 20px 30px 40px;</code>: top, right, bottom, left (clockwise 🕐)</li>
</ul>
<p>You can also target one side: <code>margin-top</code>, <code>padding-left</code>...</p>
<h4>Centering a block</h4>
<p>Give a block a <code>width</code> (or <code>max-width</code>) and set <code>margin: 0 auto;</code>. The browser splits the leftover horizontal space equally. This only works horizontally.</p>
<h4>Margin collapsing 🫠</h4>
<p>When vertical margins of two blocks touch, they <b>collapse</b> to the larger one instead of adding up. 20px under one box and 30px over the next gives a 30px gap, not 50px. Padding never collapses.</p>
<h4>Try it</h4>
<ol>
<li>Change the <code>.page</code> <code>max-width</code> and see it stay centered.</li>
<li>Look at the gap between the two <code>.note</code> boxes. Is it 20 + 30 = 50px? Measure it!</li>
<li>Add <code>padding: 10px 40px;</code> to <code>.note</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the gap between notes exactly 50px.</li>
<li>Give the page more breathing room at the top with <code>margin-top</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Margin and padding</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="page">
        <h1>Notes</h1>
        <div class="note first">First note</div>
        <div class="note second">Second note</div>
    </div>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #ddd;
    margin: 0;
}

.page {
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
    background: white;
}

.note {
    background: lightyellow;
    border: 1px solid goldenrod;
    padding: 16px;
}

.first {
    margin-bottom: 20px;
}

.second {
    margin-top: 30px;
}
`
    },
    {
      title: 'Display: block, inline, none',
      guide: `
<h3>How elements flow</h3>
<p>The <code>display</code> property decides how a box behaves:</p>
<ul>
<li><code>block</code>: starts on a new line, stretches full width; width, height, margin, padding all work. (<code>div</code>, <code>p</code>, <code>h1</code>...)</li>
<li><code>inline</code>: flows within text, only as wide as its content. <code>width</code>/<code>height</code> are ignored and vertical margins don't push. (<code>span</code>, <code>a</code>, <code>strong</code>...)</li>
<li><code>inline-block</code>: sits in line like text, but accepts width, height and margins. Perfect for buttons and badges.</li>
<li><code>none</code>: the element disappears completely, as if it weren't in the HTML.</li>
</ul>
<p>Later you'll meet <code>flex</code> and <code>grid</code>, the modern way to build layouts.</p>
<h4>Try it</h4>
<ol>
<li>The <code>span.tag</code> elements ignore their <code>width</code>. Change them to <code>display: inline-block</code>.</li>
<li>Change the links in the menu to <code>display: block</code>. They stack vertically.</li>
<li>Set <code>.secret</code> to <code>display: none</code> and then remove that line.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Turn the three links into a horizontal "button bar" using <code>inline-block</code> plus <code>padding</code>.</li>
<li>Make a <code>div</code> behave like inline text, and a <code>span</code> behave like a block.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Display</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <p>
        Tags:
        <span class="tag">css</span>
        <span class="tag">html</span>
        <span class="tag">fun</span>
    </p>

    <div class="menu">
        <a href="#">Home</a>
        <a href="#">Blog</a>
        <a href="#">Contact</a>
    </div>

    <p class="secret">🤫 You can't see me!</p>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    font-size: 18px;
    padding: 20px;
}

.tag {
    width: 80px;
    padding: 4px 10px;
    background: gold;
    border-radius: 4px;
}

.menu a {
    color: white;
    background: steelblue;
    padding: 8px 14px;
    text-decoration: none;
}

.secret {
    color: crimson;
}
`
    },
    {
      title: 'Sizes and units',
      guide: `
<h3>Units: how big is big?</h3>
<ul>
<li><code>px</code>: pixels. Fixed and predictable.</li>
<li><code>%</code>: relative to the parent. <code>width: 50%</code> is half of the container.</li>
<li><code>em</code>: relative to the <i>current</i> element's font size. <code>2em</code> = twice. They can compound when nested.</li>
<li><code>rem</code>: relative to the <i>root</i> (<code>html</code>) font size, usually 16px. Predictable and accessibility-friendly: if users enlarge their browser font, everything scales. ♿</li>
<li><code>vw</code> / <code>vh</code>: 1% of the viewport width/height.</li>
</ul>
<p>A common approach: <code>rem</code> for font sizes and spacing, <code>%</code> or <code>max-width</code> for flexible layouts, <code>px</code> for thin borders.</p>
<p>Handy properties: <code>max-width</code> (don't grow past this), <code>min-height</code> (at least this tall). Images: <code>max-width: 100%; height: auto;</code> keeps them from overflowing.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>html</code>'s <code>font-size</code> from <code>16px</code> to <code>24px</code>. Everything in <code>rem</code> grows!</li>
<li>Resize the Result pane. The <code>%</code> bar changes size, the <code>px</code> bar doesn't.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the <code>.vw</code> bar half the viewport width using <code>vw</code>.</li>
<li>Add a <code>max-width</code> to the <code>%</code> bar so it never exceeds 500px.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Units</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <p class="text">This text is 1.25rem</p>
    <div class="bar px">300px</div>
    <div class="bar percent">60%</div>
    <div class="bar rem">20rem</div>
    <div class="bar vw">?vw</div>
</body>
</html>
`,
      css: `
html {
    font-size: 16px;
}

body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 1rem;
}

.text {
    font-size: 1.25rem;
}

.bar {
    margin-bottom: 0.5rem;
    padding: 0.5rem;
    background: steelblue;
    color: white;
    box-sizing: border-box;
}

.px      { width: 300px; }
.percent { width: 60%; }
.rem     { width: 20rem; }
.vw      { width: auto; }
`
    }
  ],

  /* ======================================================================
     6. THE CASCADE
     ====================================================================== */
  '🧮 The cascade': [
    {
      title: 'Inheritance and the cascade',
      guide: `
<h3>The "C" in CSS</h3>
<p><b>Cascading</b> means that several rules can target the same element, and CSS has a system to decide which wins.</p>
<h4>1. Inheritance</h4>
<p>Some properties pass from parent to children automatically: <code>color</code>, <code>font-family</code>, <code>font-size</code>, <code>line-height</code>, <code>text-align</code>... That's why setting <code>font-family</code> on <code>body</code> styles the whole page. Others, like <code>border</code>, <code>margin</code>, <code>padding</code> and <code>background</code>, are <b>not</b> inherited. (You'd hate it if every child had its parent's border!)</p>
<p>You can force it: <code>border: inherit;</code></p>
<h4>2. Order</h4>
<p>If two rules are equally specific, the <b>later one wins</b>. Same for rules in different files: whichever is loaded last.</p>
<h4>3. Specificity</h4>
<p>More specific selectors beat less specific ones, regardless of order. That's the next lesson!</p>
<h4>Try it</h4>
<ol>
<li>Change the <code>color</code> on <code>.parent</code>. The child text changes too (inherited).</li>
<li>Add a <code>border</code> to <code>.parent</code>. The child doesn't get one.</li>
<li>Swap the order of the two <code>p</code> rules at the bottom. What changes?</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the whole page's font larger by editing just <b>one</b> rule.</li>
<li>Add <code>border: inherit</code> to <code>.child</code> to see the force-inherit effect.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Inheritance</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="parent">
        I'm the parent.
        <div class="child">I'm the child: I inherit the text color!</div>
    </div>
    <p>Which color am I?</p>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    font-size: 20px;
}

.parent {
    color: seagreen;
    padding: 16px;
    background: #eef;
}

.child {
    margin-top: 10px;
}

p {
    color: crimson;
}

p {
    color: royalblue;
}
`
    },
    {
      title: 'Specificity',
      guide: `
<h3>Specificity: the scoreboard 🏅</h3>
<p>When rules conflict, the browser compares selectors by "weight":</p>
<ol>
<li><b>Inline styles</b> (<code>style="..."</code>) beat everything below.</li>
<li><b>IDs</b> (<code>#intro</code>) are strong.</li>
<li><b>Classes, attributes, pseudo-classes</b> (<code>.big</code>, <code>[type]</code>, <code>:hover</code>) are medium.</li>
<li><b>Elements</b> (<code>p</code>, <code>h1</code>) are weak.</li>
</ol>
<p>Count them like a score: <code>p</code> = (0,0,1) &lt; <code>.note</code> = (0,1,0) &lt; <code>p.note</code> = (0,1,1) &lt; <code>#intro</code> = (1,0,0). It's compared column by column, not added up: one ID beats any number of classes.</p>
<h4>The <code>!important</code> trap ⚠️</h4>
<p><code>!important</code> overrides everything, which also makes future changes painful: the only way to beat it is another <code>!important</code>. Avoid it. If a style isn't applying, check specificity instead.</p>
<h4>💡 Good habits</h4>
<ul>
<li>Style mostly with classes, so specificity stays low and predictable.</li>
<li>Avoid long chains like <code>div.wrapper ul li a</code>.</li>
<li>Browser DevTools (right-click, Inspect) show crossed-out losing rules, which is great for debugging.</li>
</ul>
<h4>Try it</h4>
<ol>
<li>The paragraph has an element rule, a class rule and an ID rule. Which color shows? Delete rules one by one to see the order.</li>
<li>Add <code>!important</code> to the <code>p</code> rule. See it win, then remove it.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the <code>.note</code> paragraph orange without using <code>!important</code> or an ID.</li>
<li>Predict the color of each of the three paragraphs before looking.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Specificity</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <p id="intro" class="note">Paragraph A: id + class + element</p>
    <p class="note">Paragraph B: class + element</p>
    <p>Paragraph C: element only</p>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    font-size: 20px;
}

p {
    color: gray;
}

.note {
    color: royalblue;
}

#intro {
    color: crimson;
}
`
    }
  ],

  /* ======================================================================
     7. MORE SELECTORS
     ====================================================================== */
  '🔍 More selectors': [
    {
      title: 'Pseudo-classes',
      guide: `
<h3>Pseudo-classes: styling states</h3>
<p>A <b>pseudo-class</b> starts with a colon and targets an element in a particular <i>state</i> or <i>position</i>.</p>
<h4>User interaction</h4>
<ul>
<li><code>:hover</code>: the mouse is over it 🖱️</li>
<li><code>:focus</code>: it has keyboard focus (click or Tab into an input)</li>
<li><code>:active</code>: it's being pressed</li>
</ul>
<h4>Position</h4>
<ul>
<li><code>:first-child</code>, <code>:last-child</code></li>
<li><code>:nth-child(2)</code>, <code>:nth-child(odd)</code>, <code>:nth-child(3n)</code>: great for striped tables</li>
<li><code>:not(.x)</code>: everything <i>except</i> <code>.x</code></li>
</ul>
<p>♿ Never remove focus outlines without replacing them with something visible: keyboard users depend on them.</p>
<h4>Try it</h4>
<ol>
<li>Hover the button and the links.</li>
<li>Click into the input to see the <code>:focus</code> style.</li>
<li>Change <code>odd</code> to <code>even</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add an <code>:active</code> style that makes the button look pressed.</li>
<li>Make every 3rd list item bold with <code>:nth-child(3n)</code>.</li>
<li>Use <code>li:not(:last-child)</code> to add a bottom border to all items except the last.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Pseudo-classes</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <a href="#">A link</a>
    <button>Hover me</button>
    <br><br>
    <input type="text" placeholder="Click to focus">

    <ul>
        <li>Apples</li>
        <li>Bananas</li>
        <li>Cherries</li>
        <li>Dates</li>
        <li>Elderberries</li>
        <li>Figs</li>
    </ul>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    font-size: 18px;
    padding: 20px;
}

a {
    color: steelblue;
}

a:hover {
    color: tomato;
}

button {
    padding: 8px 16px;
    font-size: 16px;
    background: steelblue;
    color: white;
    border: none;
    border-radius: 4px;
}

button:hover {
    background: royalblue;
}

input {
    padding: 8px;
    border: 2px solid lightgray;
}

input:focus {
    border-color: tomato;
    outline: none;
}

ul {
    list-style: none;
    padding: 0;
    width: 220px;
}

li {
    padding: 8px 12px;
}

li:nth-child(odd) {
    background: #eef3fa;
}

li:first-child {
    font-weight: bold;
}
`
    },
    {
      title: 'Pseudo-elements',
      guide: `
<h3>Pseudo-elements: styling parts</h3>
<p>A <b>pseudo-element</b> (double colon) styles a <i>part</i> of an element, or even adds decoration without touching the HTML:</p>
<ul>
<li><code>::first-letter</code>: the first letter (drop caps!)</li>
<li><code>::first-line</code>: the first line of text</li>
<li><code>::selection</code>: text highlighted by the user</li>
<li><code>::before</code> and <code>::after</code>: insert generated content before/after an element. They need the <code>content</code> property, even if empty: <code>content: "";</code></li>
</ul>
<p>Pseudo-element content is decorative. Screen readers may or may not read it, so don't put essential information there.</p>
<h4>Try it</h4>
<ol>
<li>Change the <code>::before</code> content on list items from <code>"✔ "</code> to <code>"👉 "</code>.</li>
<li>Select some text with your mouse to see <code>::selection</code>.</li>
<li>Change the drop cap's <code>font-size</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a decorative <code>::after</code> on the <code>blockquote</code> with a closing quote mark.</li>
<li>Add <code>::after</code> to <code>h1</code> with <code>content: ""</code>, a <code>display: block</code>, a width, and a colored <code>height: 4px</code> to make an underline accent.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Pseudo-elements</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Pseudo-elements</h1>
    <p class="drop">Once upon a time, a stylesheet learned that it could decorate a page without touching a single line of HTML. It was very pleased with itself.</p>

    <blockquote>Simplicity is the ultimate sophistication.</blockquote>

    <ul class="checks">
        <li>Learn selectors</li>
        <li>Learn the box model</li>
        <li>Learn flexbox</li>
    </ul>
</body>
</html>
`,
      css: `
body {
    font-family: Georgia, serif;
    font-size: 18px;
    max-width: 520px;
    margin: 30px auto;
    line-height: 1.5;
}

.drop::first-letter {
    font-size: 56px;
    float: left;
    line-height: 1;
    margin-right: 8px;
    color: tomato;
}

::selection {
    background: gold;
    color: black;
}

blockquote {
    font-style: italic;
    color: #555;
    margin: 20px 0;
}

blockquote::before {
    content: "\\201C";
    color: tomato;
    font-size: 32px;
}

.checks {
    list-style: none;
    padding: 0;
}

.checks li::before {
    content: "✔ ";
    color: seagreen;
}
`
    },
    {
      title: 'Attribute selectors',
      guide: `
<h3>Selecting by attribute</h3>
<p>You can select elements based on their HTML attributes, with no extra classes needed:</p>
<ul>
<li><code>[disabled]</code>: has the attribute</li>
<li><code>input[type="email"]</code>: exact value</li>
<li><code>a[href^="https"]</code>: value <b>starts</b> with</li>
<li><code>a[href$=".pdf"]</code>: value <b>ends</b> with</li>
<li><code>a[href*="example"]</code>: value <b>contains</b></li>
</ul>
<p>This is handy for styling forms, or adding little icons to external or downloadable links, using <code>::after</code> from the previous lesson. 😉</p>
<h4>Try it</h4>
<ol>
<li>Notice how only secure (https) links get the green padlock.</li>
<li>Click into the different inputs. They have different styles based on their <code>type</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a 📄 emoji after links ending in <code>.pdf</code>.</li>
<li>Style <code>input[disabled]</code> with a gray background.</li>
<li>Style links containing <code>mailto:</code> differently.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Attribute selectors</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <ul>
        <li><a href="https://example.com">Secure site</a></li>
        <li><a href="http://example.org">Plain old site</a></li>
        <li><a href="menu.pdf">Download the menu</a></li>
        <li><a href="mailto:hi@example.com">Email us</a></li>
    </ul>

    <input type="text" placeholder="Your name"><br><br>
    <input type="email" placeholder="Your email"><br><br>
    <input type="text" placeholder="Disabled" disabled>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    font-size: 18px;
    padding: 20px;
}

a[href^="https"]::after {
    content: " 🔒";
}

input {
    padding: 8px;
    border: 2px solid lightgray;
    border-radius: 4px;
}

input[type="email"] {
    border-color: steelblue;
}
`
    }
  ],

  /* ======================================================================
     8. LAYOUT
     ====================================================================== */
  '🧱 Layout': [
    {
      title: 'Flexbox: the basics',
      guide: `
<h3>Flexbox: layout in one direction 💪</h3>
<p>Add <code>display: flex</code> to a <b>container</b>, and its direct children (the <b>items</b>) line up in a row. It's the go-to tool for navbars, toolbars, cards in a row, and centering things.</p>
<p>Flexbox has a <b>main axis</b> (the direction of the row, horizontal by default) and a <b>cross axis</b> (perpendicular).</p>
<ul>
<li><code>flex-direction</code>: <code>row</code> (default) or <code>column</code> (switches the main axis to vertical)</li>
<li><code>justify-content</code>: alignment along the <b>main</b> axis: <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>space-between</code>, <code>space-around</code>, <code>space-evenly</code></li>
<li><code>align-items</code>: alignment along the <b>cross</b> axis: <code>stretch</code> (default), <code>center</code>, <code>flex-start</code>, <code>flex-end</code></li>
<li><code>gap</code>: space between items (no more margin hacks!)</li>
</ul>
<h4>The famous centering trick 🎯</h4>
<pre><code>display: flex;
justify-content: center;
align-items: center;</code></pre>
<h4>Try it</h4>
<ol>
<li>Try each value of <code>justify-content</code>.</li>
<li>Switch <code>flex-direction</code> to <code>column</code>. Notice that <code>justify-content</code> now works vertically!</li>
<li>Change <code>align-items</code> to <code>center</code>, then <code>flex-end</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Center a single box perfectly in the middle of the container.</li>
<li>Make a navigation bar where the logo is left and links are right using <code>space-between</code>.</li>
<li>Add <code>gap: 20px</code> and remove any margins between items.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Flexbox basics</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <div class="item">1</div>
        <div class="item tall">2</div>
        <div class="item">3</div>
    </div>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 16px;
}

.container {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: stretch;
    gap: 10px;
    height: 250px;
    background: #e8eef7;
    border: 2px dashed steelblue;
}

.item {
    width: 80px;
    padding: 10px;
    background: steelblue;
    color: white;
    font-size: 24px;
}

.tall {
    height: 120px;
    background: tomato;
}
`
    },
    {
      title: 'Flexbox: sizing and wrapping',
      guide: `
<h3>Flexible items</h3>
<p>Items can also grow and shrink to fill the space:</p>
<ul>
<li><code>flex: 1</code>: shorthand that lets an item grow to share available space. If all items have <code>flex: 1</code>, they're equal; if one has <code>flex: 2</code>, it gets twice the share.</li>
<li><code>flex-wrap: wrap</code>: items move to a new line instead of squeezing.</li>
<li><code>align-self</code>: override <code>align-items</code> for one item.</li>
<li><code>margin-left: auto</code>: pushes an item (and those after it) to the far end. A neat navbar trick!</li>
<li><code>order</code>: change visual order (use with care: keyboard and screen reader order doesn't change).</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Give <code>.main</code> <code>flex: 2</code> and <code>.side</code> <code>flex: 1</code>: a 2:1 split.</li>
<li>Shrink the Result pane to see the card row wrap.</li>
<li>Remove <code>margin-left: auto</code> from the last nav link.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make four cards that wrap into 2 rows on narrow screens, using <code>flex: 1 1 150px</code> (grow, shrink, minimum size).</li>
<li>Make a footer stay at the bottom: make <code>body</code> a column flex container with <code>min-height: 100vh</code> and give <code>main</code> <code>flex: 1</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Flexbox sizing</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <nav class="nav">
        <strong>🐱 CatSite</strong>
        <a href="#">Home</a>
        <a href="#">Blog</a>
        <a href="#" class="last">Login</a>
    </nav>

    <div class="layout">
        <div class="main">Main content</div>
        <div class="side">Sidebar</div>
    </div>

    <div class="cards">
        <div class="card">Card 1</div>
        <div class="card">Card 2</div>
        <div class="card">Card 3</div>
        <div class="card">Card 4</div>
    </div>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 12px;
}

.nav {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px;
    background: darkslateblue;
    color: white;
}

.nav a {
    color: white;
    text-decoration: none;
}

.last {
    margin-left: auto;
}

.layout {
    display: flex;
    gap: 12px;
    margin: 12px 0;
}

.main, .side {
    padding: 20px;
    background: #e8eef7;
}

.main { flex: 1; }
.side { width: 150px; }

.cards {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.card {
    flex: 1 1 140px;
    padding: 20px;
    background: gold;
    text-align: center;
}
`
    },
    {
      title: 'Grid: the basics',
      guide: `
<h3>CSS Grid: layout in two dimensions 🟦</h3>
<p>Flexbox arranges items in one direction. <b>Grid</b> controls rows <i>and</i> columns at once. Rule of thumb: Flexbox for components, Grid for page layouts, though they work great together.</p>
<ul>
<li><code>display: grid</code> turns on grid for the container.</li>
<li><code>grid-template-columns: 200px 1fr 1fr;</code> defines columns. <code>fr</code> ("fraction") shares the leftover space.</li>
<li><code>repeat(3, 1fr)</code> is a shortcut for "three equal columns".</li>
<li><code>gap</code> sets the space between rows and columns.</li>
<li>An item can stretch across cells: <code>grid-column: span 2;</code></li>
</ul>
<p>Rows are created automatically as items are added. You can control them with <code>grid-auto-rows</code> or <code>grid-template-rows</code>.</p>
<h4>Try it</h4>
<ol>
<li>Change <code>repeat(3, 1fr)</code> to <code>repeat(4, 1fr)</code>.</li>
<li>Replace the columns with <code>100px 1fr 2fr</code>.</li>
<li>Make the <code>.wide</code> item <code>grid-column: span 3</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Build a photo gallery: 3 equal columns with a <code>10px</code> gap, and one big featured tile that spans 2 columns and 2 rows (<code>grid-row: span 2</code>).</li>
<li>Make the columns <code>1fr 3fr</code> and put a sidebar and content inside.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Grid basics</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="grid">
        <div>1</div>
        <div class="wide">2 (wide)</div>
        <div>3</div>
        <div>4</div>
        <div>5</div>
        <div>6</div>
        <div>7</div>
    </div>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 16px;
}

.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}

.grid div {
    padding: 24px;
    background: seagreen;
    color: white;
    font-size: 20px;
    text-align: center;
}

.wide {
    background: tomato;
    grid-column: span 2;
}
`
    },
    {
      title: 'Grid: areas and auto-fit',
      guide: `
<h3>Layouts that read like a drawing ✏️</h3>
<p>With <code>grid-template-areas</code> you literally sketch the layout with names:</p>
<pre><code>grid-template-areas:
    "header header"
    "nav    main"
    "footer footer";</code></pre>
<p>Then assign each element to an area: <code>header { grid-area: header; }</code>.</p>
<h4>Responsive cards with no media query ✨</h4>
<pre><code>grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));</code></pre>
<p>This says: "fit as many columns as possible, each at least 140px wide and sharing the remaining space". Resize the pane and watch the cards rearrange themselves.</p>
<h4>Try it</h4>
<ol>
<li>Swap <code>"nav main"</code> to <code>"main nav"</code> (and the column widths) to move the sidebar to the right.</li>
<li>Resize the Result pane to see <code>auto-fit</code> in action.</li>
<li>Change the <code>minmax</code> minimum from <code>140px</code> to <code>100px</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add an <code>aside</code> area to create a three-column layout.</li>
<li>Make the header area span the sidebar and main columns only, with the footer taking the full width.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Grid areas</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="page">
        <header>Header</header>
        <nav>Nav</nav>
        <main>
            Main
            <div class="gallery">
                <div>A</div><div>B</div><div>C</div><div>D</div><div>E</div>
            </div>
        </main>
        <footer>Footer</footer>
    </div>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 12px;
}

.page {
    display: grid;
    grid-template-columns: 100px 1fr;
    grid-template-areas:
        "header header"
        "nav    main"
        "footer footer";
    gap: 10px;
}

header { grid-area: header; background: tomato; }
nav    { grid-area: nav;    background: gold; }
main   { grid-area: main;   background: #e8eef7; }
footer { grid-area: footer; background: seagreen; color: white; }

.page > * {
    padding: 14px;
}

.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
    gap: 8px;
    margin-top: 10px;
}

.gallery div {
    padding: 20px;
    background: steelblue;
    color: white;
    text-align: center;
}
`
    },
    {
      title: 'Responsive design',
      guide: `
<h3>One page, every screen 📱💻</h3>
<p>People view your pages on phones, tablets, laptops and TVs. <b>Responsive design</b> makes layouts adapt. The key ingredients:</p>
<ol>
<li><b>The viewport meta tag</b> in the HTML head (mobile browsers need it): <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code></li>
<li><b>Flexible sizes:</b> <code>%</code>, <code>fr</code>, <code>max-width</code>, <code>flex-wrap</code> instead of fixed pixels. Images: <code>max-width: 100%;</code></li>
<li><b>Media queries:</b> rules that apply only under certain conditions:</li>
</ol>
<pre><code>@media (max-width: 600px) {
    .cards { flex-direction: column; }
}</code></pre>
<p>Many developers go <b>mobile-first</b>: write the simple one-column layout first, then add <code>@media (min-width: 600px) { ... }</code> for larger screens.</p>
<h4>Try it</h4>
<ol>
<li>Drag to make the Result pane narrower than 600px. The background turns to pink and the cards stack. (You can also resize your browser window.)</li>
<li>Change the breakpoint from <code>600px</code> to <code>900px</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a second breakpoint at <code>400px</code> that shrinks the <code>h1</code> font size.</li>
<li>Hide the <code>.extra</code> element on small screens with <code>display: none</code>.</li>
<li>Rewrite the page "mobile-first": make the column layout the default and use <code>min-width</code> to switch to a row.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Responsive</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Responsive cards</h1>
    <div class="cards">
        <div class="card">One</div>
        <div class="card">Two</div>
        <div class="card">Three <span class="extra">(wide screens only)</span></div>
    </div>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 16px;
    background: #e8f4ea;
}

.cards {
    display: flex;
    gap: 12px;
}

.card {
    flex: 1;
    padding: 24px;
    background: seagreen;
    color: white;
    font-size: 20px;
}

@media (max-width: 600px) {
    body {
        background: pink;
    }

    .cards {
        flex-direction: column;
    }
}
`
    }
  ],

  /* ======================================================================
     9. POSITIONING
     ====================================================================== */
  '📍 Positioning': [
    {
      title: 'Relative and absolute',
      guide: `
<h3>Taking control of placement</h3>
<p>Normally elements follow the document <b>flow</b>. The <code>position</code> property lets you break out of it:</p>
<ul>
<li><code>static</code>: default; normal flow. <code>top</code>/<code>left</code> do nothing.</li>
<li><code>relative</code>: stays in flow but can be nudged with <code>top</code>, <code>left</code>... Its original space is still reserved. Its other main job: acting as an <b>anchor</b> for absolute children.</li>
<li><code>absolute</code>: removed from the flow, and positioned relative to the nearest <b>positioned ancestor</b> (anything that isn't <code>static</code>). With none, it's positioned relative to the page.</li>
</ul>
<h4>The classic pattern</h4>
<pre><code>.card  { position: relative; }
.badge { position: absolute; top: 10px; right: 10px; }</code></pre>
<p>"Make the card an anchor, then pin the badge to its corner."</p>
<h4>Try it</h4>
<ol>
<li>Remove <code>position: relative</code> from <code>.card</code>. The badge flies off to the page corner!</li>
<li>Change <code>right: 10px</code> to <code>left: 10px</code>.</li>
<li>Add <code>top: 20px; left: 20px;</code> to <code>.nudged</code>, which is relative. Notice the gap it leaves.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Move the badge to the bottom-right corner.</li>
<li>Center something absolutely with <code>top: 50%; left: 50%; transform: translate(-50%, -50%);</code>.</li>
<li>Make a small "×" close button in the top-right of the card.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Positioning</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <p>Some text before the card.</p>

    <div class="card">
        <span class="badge">NEW</span>
        <h2>Fresh cookies</h2>
        <p>Baked this morning.</p>
    </div>

    <p>Some text after the card. <span class="nudged">(nudged)</span> The gap is still there!</p>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    padding: 20px;
}

.card {
    position: relative;
    width: 280px;
    padding: 24px;
    margin: 20px 0;
    background: #fff4e0;
    border: 2px solid goldenrod;
    border-radius: 8px;
}

.badge {
    position: absolute;
    top: 10px;
    right: 10px;
    padding: 4px 10px;
    background: crimson;
    color: white;
    font-size: 12px;
    font-weight: bold;
    border-radius: 999px;
}

.nudged {
    position: relative;
    background: yellow;
}
`
    },
    {
      title: 'Fixed, sticky and z-index',
      guide: `
<h3>Staying put 📌</h3>
<ul>
<li><code>fixed</code>: pinned to the browser window; it doesn't move when you scroll. Great for chat buttons and "back to top" links.</li>
<li><code>sticky</code>: behaves normally until you scroll to its threshold (like <code>top: 0</code>), then it sticks. Perfect for headers and table headings.</li>
</ul>
<h4>Stacking: z-index</h4>
<p>Positioned elements can overlap. <code>z-index</code> controls who's on top: a higher number is closer to the viewer. It only works on positioned elements (not <code>static</code>), and a parent that creates a "stacking context" can trap its children, so if z-index seems ignored, check the ancestors.</p>
<h4>Try it</h4>
<ol>
<li>Scroll the Result pane. The header sticks and the button stays fixed.</li>
<li>Change <code>position: sticky</code> to <code>position: static</code> and scroll again.</li>
<li>Swap the <code>z-index</code> values on <code>.a</code> and <code>.b</code> to change which overlaps which.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Move the fixed button to the bottom-left corner.</li>
<li>Give the sticky header a subtle shadow with <code>box-shadow</code>.</li>
<li>Make a third overlapping box that sits between <code>.a</code> and <code>.b</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Sticky and fixed</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>📌 I'm sticky</header>

    <div class="stack">
        <div class="a">A</div>
        <div class="b">B</div>
    </div>

    <p>Scroll down...</p>
    <p>There is plenty of room to scroll here, so keep going.</p>
    <p>The header stays glued to the top of the pane.</p>
    <p>And the round button stays at the bottom-right.</p>
    <p>More text...</p>
    <p>More text...</p>
    <p>More text...</p>
    <p>More text...</p>
    <p>More text...</p>
    <p>The end! 🎉</p>

    <button class="fab">⬆</button>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    margin: 0;
    font-size: 20px;
}

header {
    position: sticky;
    top: 0;
    padding: 14px;
    background: darkslateblue;
    color: white;
}

p {
    padding: 0 16px;
}

.stack {
    position: relative;
    height: 140px;
    margin: 20px 16px;
}

.a, .b {
    position: absolute;
    width: 120px;
    height: 90px;
    padding: 10px;
    color: white;
    font-size: 24px;
}

.a {
    top: 0;
    left: 0;
    background: tomato;
    z-index: 2;
}

.b {
    top: 30px;
    left: 50px;
    background: seagreen;
    z-index: 1;
}

.fab {
    position: fixed;
    bottom: 16px;
    right: 16px;
    width: 52px;
    height: 52px;
    border: none;
    border-radius: 50%;
    background: gold;
    font-size: 22px;
}
`
    }
  ],

  /* ======================================================================
     10. MOTION
     ====================================================================== */
  '✨ Motion': [
    {
      title: 'Transitions',
      guide: `
<h3>Smooth changes ⏱️</h3>
<p>By default, when a style changes (for example on <code>:hover</code>) it happens instantly. A <b>transition</b> smoothly animates between the old and the new value:</p>
<pre><code>transition: background-color 0.3s ease;</code></pre>
<p>This is shorthand for four properties:</p>
<ul>
<li><code>transition-property</code>: what to animate (<code>background-color</code>, <code>transform</code>, or <code>all</code>)</li>
<li><code>transition-duration</code>: how long (<code>0.3s</code> or <code>300ms</code>)</li>
<li><code>transition-timing-function</code>: the acceleration curve: <code>ease</code>, <code>linear</code>, <code>ease-in-out</code>...</li>
<li><code>transition-delay</code>: wait before starting</li>
</ul>
<p>⚠️ Put the <code>transition</code> on the <b>base</b> rule, not only on <code>:hover</code>, so it animates both in <i>and</i> out.</p>
<p>Not everything can be animated: colors, sizes, opacity and transforms can; <code>display: none</code> can't. Keep it subtle: 150-400ms is typically enough.</p>
<h4>Try it</h4>
<ol>
<li>Hover the button. Then change <code>0.3s</code> to <code>1s</code>.</li>
<li>Try <code>linear</code> vs <code>ease-in-out</code> on the box.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the box also change <code>border-radius</code> on hover (square to circle).</li>
<li>Add <code>transition-delay: 0.5s</code> and feel the lag.</li>
<li>Animate two properties with a comma: <code>transition: width 0.4s, background-color 0.4s;</code></li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Transitions</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <button class="btn">Hover me</button>
    <div class="box">Hover me too</div>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    padding: 20px;
}

.btn {
    padding: 12px 24px;
    font-size: 18px;
    color: white;
    background: steelblue;
    border: none;
    border-radius: 6px;
    transition: background-color 0.3s ease;
}

.btn:hover {
    background: tomato;
}

.box {
    width: 120px;
    height: 120px;
    margin-top: 24px;
    padding: 10px;
    background: seagreen;
    color: white;
    transition: width 0.5s ease-in-out;
}

.box:hover {
    width: 300px;
}
`
    },
    {
      title: 'Transforms',
      guide: `
<h3>Move, rotate, scale 🔄</h3>
<p><code>transform</code> changes how an element is <i>drawn</i> without disturbing the layout around it:</p>
<ul>
<li><code>translate(x, y)</code>: move</li>
<li><code>rotate(10deg)</code>: spin</li>
<li><code>scale(1.2)</code>: grow or shrink</li>
<li><code>skew(10deg)</code>: slant</li>
</ul>
<p>Combine several in one declaration, separated by spaces: <code>transform: translateY(-4px) rotate(2deg);</code></p>
<p>Transforms and <code>opacity</code> are very smooth to animate, because browsers can hand them to the graphics card. Prefer them over animating <code>top</code>/<code>left</code>/<code>width</code>.</p>
<p>The pivot point is <code>transform-origin</code> (default: center).</p>
<h4>Try it</h4>
<ol>
<li>Hover the cards. They lift, thanks to <code>transform</code> + <code>transition</code> combined.</li>
<li>Change <code>translateY(-8px)</code> to <code>scale(1.1)</code>.</li>
<li>Add <code>rotate(3deg)</code> to the hover effect.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Create a "polaroid" tilt: rotate the third card by <code>-4deg</code> permanently and straighten it on hover.</li>
<li>Make a button that gets slightly smaller (<code>scale(0.95)</code>) while pressed (<code>:active</code>).</li>
<li>Try <code>transform-origin: top left</code> with a rotate.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Transforms</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="cards">
        <div class="card">🐱</div>
        <div class="card">🐶</div>
        <div class="card">🐰</div>
    </div>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    padding: 30px;
}

.cards {
    display: flex;
    gap: 20px;
}

.card {
    width: 100px;
    height: 120px;
    font-size: 48px;
    line-height: 120px;
    text-align: center;
    background: white;
    border-radius: 10px;
    box-shadow: 0 2px 6px rgb(0 0 0 / 0.25);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 20px rgb(0 0 0 / 0.3);
}
`
    },
    {
      title: 'Keyframe animations',
      guide: `
<h3>Animations that run on their own 🎬</h3>
<p>Transitions need a trigger (like hover) and go from A to B. For more control, define <b>keyframes</b> and attach them with <code>animation</code>:</p>
<pre><code>@keyframes bounce {
    0%   { transform: translateY(0); }
    50%  { transform: translateY(-40px); }
    100% { transform: translateY(0); }
}

.ball { animation: bounce 1s ease-in-out infinite; }</code></pre>
<p>The <code>animation</code> shorthand: <code>name duration timing-function iteration-count</code>. Others to know: <code>animation-delay</code>, <code>animation-direction: alternate</code>, <code>animation-fill-mode: forwards</code>.</p>
<p>In keyframes, <code>from</code>/<code>to</code> are aliases for <code>0%</code>/<code>100%</code>.</p>
<h4>♿ Be kind</h4>
<p>Some people get dizzy or distracted by motion. Respect their system setting:</p>
<pre><code>@media (prefers-reduced-motion: reduce) {
    * { animation: none; }
}</code></pre>
<h4>Try it</h4>
<ol>
<li>Change the bounce duration from <code>1s</code> to <code>0.4s</code>, then <code>3s</code>.</li>
<li>Change the pulse's <code>scale(1.2)</code> to <code>scale(1.5)</code>.</li>
<li>Remove <code>infinite</code> from the ball: it plays once.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make the spinner spin the other way (hint: what does 360deg become?).</li>
<li>Create a <code>fade-in</code> animation (opacity 0 to 1) and apply it to the heading.</li>
<li>Delay the second ball by <code>0.3s</code> so they bounce in a wave.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Animations</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="row">
        <div class="ball"></div>
        <div class="ball second"></div>
        <div class="pulse">❤️</div>
        <div class="spinner"></div>
    </div>
</body>
</html>
`,
      css: `
body {
    font-family: Arial, sans-serif;
    padding: 60px 20px 20px;
}

.row {
    display: flex;
    align-items: flex-end;
    gap: 30px;
}

.ball {
    width: 40px;
    height: 40px;
    background: tomato;
    border-radius: 50%;
    animation: bounce 1s ease-in-out infinite;
}

.second {
    background: gold;
}

.pulse {
    font-size: 40px;
    animation: pulse 1s ease-in-out infinite;
}

.spinner {
    width: 40px;
    height: 40px;
    border: 5px solid lightgray;
    border-top-color: steelblue;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes bounce {
    0%   { transform: translateY(0); }
    50%  { transform: translateY(-40px); }
    100% { transform: translateY(0); }
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50%      { transform: scale(1.2); }
}

@keyframes spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
    * {
        animation: none;
    }
}
`
    }
  ],

  /* ======================================================================
     11. POWER TOOLS & PROJECT
     ====================================================================== */
  '🛠️ Power tools': [
    {
      title: 'CSS variables',
      guide: `
<h3>Custom properties (variables) 🎛️</h3>
<p>Repeating <code>#d2691e</code> thirty times is tedious: if you change your brand color, you must find them all. <b>CSS variables</b> fix this:</p>
<pre><code>:root {
    --brand: #d2691e;
    --radius: 8px;
}

.button {
    background: var(--brand);
    border-radius: var(--radius);
}</code></pre>
<ul>
<li>Names start with <code>--</code> and are case-sensitive.</li>
<li><code>:root</code> is the top of the page, so variables defined there are available everywhere.</li>
<li><code>var(--brand, orange)</code> accepts a fallback.</li>
<li>Variables <b>cascade and inherit</b>, so you can redefine them inside a part of the page. That's the foundation of <b>themes</b> like dark mode.</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Change <code>--brand</code> in <code>:root</code>. Everything using it updates!</li>
<li>Add <code>class="dark"</code> to the <code>&lt;body&gt;</code>. The theme switches by redefining variables.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a new variable <code>--space: 16px</code> and use it for padding in at least two places.</li>
<li>Create a <code>.ocean</code> class that redefines <code>--brand</code> and <code>--bg</code>, then apply it to the <code>.card</code> only.</li>
<li>Make the dark theme follow the visitor's system setting with <code>@media (prefers-color-scheme: dark) { :root { ... } }</code>.</li>
</ol>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>CSS variables</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="card">
        <h2>Themeable card</h2>
        <p>Everything here is colored by variables.</p>
        <button>Click me</button>
    </div>
</body>
</html>
`,
      css: `
:root {
    --brand: #d2691e;
    --bg: #fff8ee;
    --text: #3b2a1f;
    --radius: 12px;
}

.dark {
    --brand: #ffb35c;
    --bg: #1e1a17;
    --text: #f4e9dd;
}

body {
    font-family: Arial, sans-serif;
    background: var(--bg);
    color: var(--text);
    padding: 24px;
}

.card {
    max-width: 320px;
    padding: 24px;
    border: 2px solid var(--brand);
    border-radius: var(--radius);
}

h2 {
    color: var(--brand);
}

button {
    padding: 10px 20px;
    background: var(--brand);
    color: var(--bg);
    border: none;
    border-radius: var(--radius);
    font-size: 16px;
}
`
    },
    {
      title: 'Mini project: profile card',
      guide: `
<h3>🎉 Time to build!</h3>
<p>Let's combine what you've learned. The HTML for a profile card is ready, and the CSS has only a few starter rules. Your mission is to make it beautiful.</p>
<h4>Mission checklist</h4>
<ol>
<li><b>Page:</b> choose a background (color or gradient) and a font. Maybe a Google Font? Center the card.</li>
<li><b>Box model:</b> give the card <code>padding</code>, rounded corners, and a soft <code>box-shadow</code>.</li>
<li><b>Avatar:</b> make the emoji sit in a perfect circle (<code>border-radius: 50%</code>).</li>
<li><b>Typography:</b> style the name, the role (smaller, maybe uppercase with letter-spacing) and the bio (comfortable <code>line-height</code>).</li>
<li><b>Layout:</b> lay out the three stats in a row with Flexbox or Grid.</li>
<li><b>Interaction:</b> give the button a <code>:hover</code> and a smooth <code>transition</code>.</li>
<li><b>Polish:</b> move your colors into CSS variables.</li>
</ol>
<h4>🌟 Stretch goals</h4>
<ul>
<li>Lift the card slightly on hover with <code>transform</code>.</li>
<li>Add a pulsing "online" dot with <code>::after</code> and an animation.</li>
<li>Make it look good on a narrow screen.</li>
</ul>
<p>There's no single right answer. Experiment, break things, undo (Ctrl/Cmd+Z). 🧪</p>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Profile card</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="card">
        <div class="avatar">🐱</div>
        <h1 class="name">Pixel the Cat</h1>
        <p class="role">Professional napper</p>
        <p class="bio">I turn sunny afternoons into art. Available for lap sitting, box inspections and dramatic knocking-things-off-tables.</p>

        <div class="stats">
            <div><strong>12</strong><span>Naps</span></div>
        <div><strong>9</strong><span>Lives</span></div>
            <div><strong>240</strong><span>Treats</span></div>
        </div>

        <button class="follow">Follow</button>
    </div>
</body>
</html>
`,
      css: `
/* Starter styles. Make it yours! */

body {
    font-family: Arial, sans-serif;
}

.card {
    /* TODO: width, padding, background, radius, shadow... */
}

.avatar {
    font-size: 48px;
}

.stats {
    /* TODO: flex or grid? */
}

.follow {
    /* TODO: button style + hover + transition */
}
`
    }
  ],

  /* ======================================================================
     12. WHERE NEXT
     ====================================================================== */
  '🧭 Where next?': [
    {
      title: 'Resources and next steps',
      guide: `
<h3>You made it! 🎓</h3>
<p>You now know the core of CSS: selectors, the cascade, the box model, text and color, Flexbox, Grid, positioning, responsive design, and motion. That's a solid foundation. The rest is practice.</p>

<h4>📚 Documentation and reference</h4>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development" target="_blank" rel="noopener">MDN Web Docs</a>: the best reference on the web, plus free structured tutorials.</li>
<li><a href="https://web.dev/learn/css" target="_blank" rel="noopener">web.dev: Learn CSS</a>: a free course from the Chrome team.</li>
<li><a href="https://css-tricks.com" target="_blank" rel="noopener">CSS-Tricks</a>: guides and articles, including the famous "Complete Guide to Flexbox" and "Complete Guide to Grid".</li>
<li><a href="https://caniuse.com" target="_blank" rel="noopener">Can I use</a>: which browsers support which features.</li>
</ul>

<h4>🎮 Games and practice</h4>
<ul>
<li><a href="https://flexboxfroggy.com" target="_blank" rel="noopener">Flexbox Froggy</a> 🐸 and <a href="https://cssgridgarden.com" target="_blank" rel="noopener">Grid Garden</a> 🥕: learn layout by playing.</li>
<li><a href="https://flukeout.github.io" target="_blank" rel="noopener">CSS Diner</a>: master selectors by picking food.</li>
<li><a href="https://cssbattle.dev" target="_blank" rel="noopener">CSSBattle</a>: recreate target images with the shortest code.</li>
<li><a href="https://www.frontendmentor.io" target="_blank" rel="noopener">Frontend Mentor</a>: real design-to-code challenges.</li>
</ul>

<h4>🔍 Inspiration</h4>
<ul>
<li><a href="https://csszengarden.com" target="_blank" rel="noopener">CSS Zen Garden</a>: one HTML page, hundreds of designs.</li>
<li>Right-click any website, choose <b>Inspect</b>, and explore its CSS. Browser DevTools are your best teacher and debugger.</li>
</ul>

<h4>🧪 Topics to explore next</h4>
<ul>
<li><code>clamp()</code> and fluid typography</li>
<li><code>aspect-ratio</code>, <code>object-fit</code> for images and video</li>
<li><code>:has()</code>, <code>:is()</code>, <code>:where()</code>: powerful modern selectors</li>
<li>Native <b>CSS nesting</b> and <b>cascade layers</b> (<code>@layer</code>)</li>
<li><b>Container queries</b>: components that respond to their container, not the screen</li>
<li><code>overflow</code>, scroll snapping, <code>position: sticky</code> in depth</li>
<li>CSS architecture (BEM naming), preprocessors like Sass, utility frameworks like Tailwind, component libraries</li>
<li>Accessibility: contrast, focus styles, reduced motion, readable font sizes</li>
</ul>

<h4>💡 Advice for the road</h4>
<ol>
<li><b>Build real things.</b> A personal page, a menu for a friend's cafe, a recreation of a site you admire.</li>
<li><b>Embrace being confused.</b> Everyone fights with CSS sometimes. Use DevTools to see what's really happening.</li>
<li><b>Learn HTML structure well.</b> Good CSS starts with good markup.</li>
<li><b>Keep it simple.</b> Low specificity, few overrides, and reusable classes make styles easy to maintain.</li>
</ol>
<h4>🏆 Final challenge</h4>
<p>Pick a website you love and try to rebuild one section of it from scratch, without looking at its code. Come back and compare when you're done.</p>
<p>Happy styling! 🎨</p>
`,
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Certificate</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="certificate">
        <p class="small">This certifies that</p>
        <h1>YOU</h1>
        <p class="small">has bravely styled many a div and conquered the cascade</p>
        <p class="award">🏅 CSS Explorer 🏅</p>
        <p class="small">Now go build something awesome.</p>
    </div>
</body>
</html>
`,
      css: `
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 20px;
    font-family: Georgia, serif;
    background: linear-gradient(135deg, #fdf6e3, #f9d6a5);
    color: #4a3426;
}

.certificate {
    max-width: 480px;
    margin: 0 auto;
    padding: 36px 24px;
    text-align: center;
    background: white;
    border: 6px double goldenrod;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgb(0 0 0 / 0.2);
}

h1 {
    margin: 10px 0;
    font-size: 64px;
    letter-spacing: 6px;
    color: tomato;
}

.small {
    font-style: italic;
}

.award {
    display: inline-block;
    margin: 16px 0;
    padding: 10px 24px;
    font-size: 24px;
    font-weight: bold;
    background: gold;
    border-radius: 999px;
    animation: pulse 1.6s ease-in-out infinite;
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50%      { transform: scale(1.06); }
}

@media (prefers-reduced-motion: reduce) {
    .award {
        animation: none;
    }
}
`
    }
  ]
};
