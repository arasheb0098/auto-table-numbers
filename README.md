<h1 align="center">📰 Auto Table Numbers Plugin</h1>

<p align="center">
A <b>Lightweight Plugin</b> That Automatically Numbers <b>Table Rows</b> (Available In jQuery & Vanilla JavaScript) With Optional Options 
Like <b>BOLD Styling</b>, <b>Language Switching</b>, <b>Leading Zeros</b> & ETC. (With <b>Full Customization</b>)<br>
Works Seamlessly With <code>THEAD</code>, <code>TBODY</code> & Filtered Rows VIA <code>:VISIBLE</code>
</p>

<hr/>

<h2>📸 SCREENSHOT</h2>

<div align="center">
<img src="files/Auto_Table_Numbers.png" alt="Auto Table Numbers Plugin" title="Auto Table Numbers Plugin">
</div>

<hr/>

<h2>🚀 FEATURES</h2>

<ul>
<li>✅ <b>Auto Numbering</b> — Automatically Number Table Rows Based On <b>Visibility</b></li>
<li>✅ <b>THEAD/TBODY Friendly</b> — Supports Complex Table Structures With Headers & Bodies</li>
<li>✅ <b>BOLD Styling</b> — Toggle <b>BOLD</b> Numbers With A Single Option</li>
<li>✅ <b>Leading Zeros</b> — Optional Zero-Padded Numbering <code>(E.G, 01, 02, 03)</code></li>
<li>✅ <b>Selector Aware</b> — Works Even When Rows Are Filtered Or Hidden Using <code>:VISIBLE</code></li>
<li>✅ <b>Lightweight</b> — Simple To Use, No Dependencies & Also Available As A <b>jQuery</b> Plugin</li>
</ul>

<hr/>

<h2>⚙️ INPUT OPTIONS EXPLAINED</h2>

<div align="center">
<table>
<tr><th>Field</th><th>Description</th><th>Default</th></tr>
<tr><td>⚪ <b>Column</b></td><td align="center">Which Column Index To Place Numbers In (0 = FIRST COLUMN)</td><td align="center"><code>0</code></td></tr>
<tr><td>⚪ <b>Start</b></td><td align="center">Starting Number For The First Visible Row</td><td align="center"><code>1</code></td></tr>
<tr><td>⚪ <b>Selector</b></td><td align="center">CSS Selector For Rows To Number (Respects Visibility)</td><td align="center"><code>'TBODY TR:VISIBLE'</code></td></tr>
<tr><td>⚪ <b>Bold</b></td><td align="center">Display Numbers In Bold If <code>True</code></td><td align="center"><code>False</code></td></tr>
<tr><td>⚪ <b>Zero</b></td><td align="center">Pad Numbers With A Leading Zero If <code>True</code></td><td align="center"><code>False</code></td></tr>
</table>
</div>

<hr/>

<details>
<summary align="center"><b>🧭 The Project Structure : (Click To Expand)</b></summary><br>

```
├── 📁dist/
│   ├── 📄AutoTableNumbers.js
│   ├── 📄AutoTableNumbers.min.js
│   ├── 📄jquery.AutoTableNumbers.js
│   └── 📄jquery.AutoTableNumbers.min.js
├── 📁files/
│   └── 📄Auto_Table_Numbers.png
├── 📄package.json
└── 📄README.md
```
</details>

<hr/>

<details>
<summary align="center"><b>🧠 How This `App` Works (Click To Expand)</b></summary><br>

🔵 The Plugin Now Comes In <b>Two</b> Versions:
<ul>
<li><b>Vanilla JS Version</b> — Use <code>AutoTableNumbers('#MyTable', { ...OPTIONS })</code></li>
<li><b>jQuery Version</b> — Use <code>$('#MyTable').AutoTableNumbers({ ...OPTIONS })</code></li>
</ul>
🔴 1. Include The <b>AutoTableNumbers Plugin</b> VIA <b>CDN</b> OR Import With <b>NPM</b><br>
🔴 2. Prepare Your Table & Ensure There's A Target Column For Numbering (E.G, The First Column)<br>
🔴 3. Initialize The Plugin: <code>AutoTableNumbers('#MyTable', { ...OPTIONS })</code> (OR You Can Use <b>jQuery Version</b>)<br>
🔴 4. The Plugin Finds Rows Matching <code>SELECTOR</code>, Then Writes Numbers Into The Specified <code>COLUMN</code> Starting From <code>START</code><br>
🔴 5. If Rows Are Filtered/Hidden, Simply Run The Plugin Again To Re-Number The <b>VISIBLE</b> Rows
</details>

<hr/>

<details>
<summary align="center"><b>🖥 Example Output HTML (Click To Expand)</b></summary><br>
🔴 1. Add A Number Column In Your Table Header (E.G, <code>#</code>)<br>
🔴 2. Include The Plugin VIA <b>CDN</b> OR Import With <b>NPM</b><br>
<br>
🔵 <b>Basic Usage:</b><br>
<br>
<blockquote>
✔ Vanila JS Version:
</blockquote>

```html
<script>
$(function () {
	AutoTableNumbers('#MyTable');
});
</script>
```

<blockquote>
✔ jQuery Version:
</blockquote>

```html
<script>
$(function () {
	$('#MyTable').AutoTableNumbers();
});
</script>
```
<hr/>
🔵 <b>With Options:</b><br>
<br>
<blockquote>
✔ Vanila JS Version:
</blockquote>

```html
<script>
$(function () {
	AutoTableNumbers('.table', {
		column: 0, // Which Column To Place Numbers (0 = First)
		start: 1, // Starting Number
		bold: true, // Display Numbers In BOLD
		zero: true, // Display Numbers With A Leading Zero
		selector: 'tbody tr:visible' // Only Visible Rows Are Numbered
	});
});
</script>
```

<blockquote>
✔ jQuery Version:
</blockquote>

```html
<script>
$(function () {
	$('#MyTable').AutoTableNumbers({
		column: 0, // Which Column To Place Numbers (0 = First)
		start: 1, // Starting Number
		bold: true, // Display Numbers In BOLD
		zero: true, // Display Numbers With A Leading Zero
		selector: 'tbody tr:visible' // Only Visible Rows Are Numbered
	});
});
</script>
```
<hr/>
🔵 <b>Output Example:</b><br>
<br>

<div align="center">
<table>
<thead>
<tr><th>#</th><th>Name</th><th>Email</th><th>Country</th><th>Join Date</th></tr>
</thead>
<tbody>
<tr align="center"><td><b>01</b></td><td>ARASH</td><td>ARASH.1@EXAMPLE.COM</td><td>Turkey</td><td>2022-01-01</td></tr>
<tr align="center"><td><b>02</b></td><td>MARIA</td><td>MARIA.2@EXAMPLE.COM</td><td>France</td><td>2023-01-01</td></tr>
<tr align="center"><td><b>03</b></td><td>JOHNY</td><td>JOHNY.3@EXAMPLE.COM</td><td>Greece</td><td>2024-01-01</td></tr>
<tr align="center"><td><b>04</b></td><td>ELENA</td><td>ELENA.4@EXAMPLE.COM</td><td>Cyprus</td><td>2025-01-01</td></tr>
<tr align="center"><td><b>05</b></td><td>DAVID</td><td>DAVID.5@EXAMPLE.COM</td><td>Guinea</td><td>2026-01-01</td></tr>
</tbody>
</table>
</div>

```html
<table>
	<thead>
		<tr><th>#</th><th>Name</th><th>Email</th><th>Country</th><th>Join Date</th></tr>
	</thead>
	<tbody>
		<tr><td><b>01</b></td><td>ARASH</td><td>ARASH.1@EXAMPLE.COM</td><td>Turkey</td><td>2022-01-01</td></tr>
		<tr><td><b>02</b></td><td>MARIA</td><td>MARIA.2@EXAMPLE.COM</td><td>France</td><td>2023-01-01</td></tr>
		<tr><td><b>03</b></td><td>JOHNY</td><td>JOHNY.3@EXAMPLE.COM</td><td>Greece</td><td>2024-01-01</td></tr>
		<tr><td><b>04</b></td><td>ELENA</td><td>ELENA.4@EXAMPLE.COM</td><td>Cyprus</td><td>2025-01-01</td></tr>
		<tr><td><b>05</b></td><td>DAVID</td><td>DAVID.5@EXAMPLE.COM</td><td>Guinea</td><td>2026-01-01</td></tr>
	</tbody>
</table>
```
</details>

<hr/>

<details>
<summary align="center"><b>🛠 FULL Installation Guide (Click To Expand)</b></summary><br>
<blockquote>
✔ <b>Vanila JS Version</b>
</blockquote>
🔵 <b>OPTION 1 — CDN (RECOMMENDED):</b><br>
<br>
    
```html
<!-- AutoTableNumbers Plugin (MINIFIED - RECOMMENDED) -->
<script src="https://cdn.jsdelivr.net/npm/auto-table-numbers@latest/dist/AutoTableNumbers.min.js"></script>
```

```html
<!-- AutoTableNumbers Plugin (UNMINIFIED) -->
<script src="https://cdn.jsdelivr.net/npm/auto-table-numbers@latest/dist/AutoTableNumbers.js"></script>
```
🔵 <b>OPTION 2 — NPM:</b>
<br>

```bash
npm install auto-table-numbers
```

```js
import 'auto-table-numbers';
```
<br>

🔴 <b>Use & Initialize The Plugin:</b>
```js
AutoTableNumbers('table');
```

<hr/>

<blockquote>
✔ <b>jQuery Version</b>
</blockquote>
🔵 <b>OPTION 1 — CDN (RECOMMENDED):</b><br>
<br>
    
```html
<!-- jQuery -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

<!-- AutoTableNumbers Plugin (MINIFIED - RECOMMENDED) -->
<script src="https://cdn.jsdelivr.net/npm/auto-table-numbers@latest/dist/jquery.AutoTableNumbers.min.js"></script>
```

```html
<!-- jQuery -->
<script src="https://code.jquery.com/jquery-3.7.1.js"></script>

<!-- AutoTableNumbers Plugin (UNMINIFIED) -->
<script src="https://cdn.jsdelivr.net/npm/auto-table-numbers@latest/dist/jquery.AutoTableNumbers.js"></script>
```
🔵 <b>OPTION 2 — NPM:</b>
<br>

```bash
npm install jquery.auto-table-numbers
```

```js
import 'jquery.auto-table-numbers';
```
<br>

🔴 <b>Use & Initialize The Plugin:</b>
```js
$('table').AutoTableNumbers();
```
</details>

<hr/>

<h2>💡 TECH STACK</h2>

<ul>
<li>⚙️ <b>JavaScript</b> — Core Library</li>
<li>⚙️ <b>jQuery</b> — Core Library</li>
<li>🌐 <b>CDN</b> &nbsp;— Package Distribution</li>
<li>🌐 <b>NPM</b> — Package Distribution</li>
</ul>

<hr/>

<h2>📝‍ AUTHOR</h2>

<p>
By : <b>ArAsH</b><br>
<blockquote>
🔗 <a href="https://github.com/arasheb0098">My GitHub!</a><br>
🔗 <a href="https://github.com/arasheb0098/auto-table-numbers">GitHub Link</a><br>
🔗 <a href="https://www.npmjs.com/package/auto-table-numbers">NPMJS Link</a>
</blockquote>
</p>

<hr/>

<h2>⭐ SUPPORT</h2>

<p>If You Find This Project Helpful, Please <b>Give It A STAR ⭐ On GitHub</b> (It Really Helps & Means A Lot To Me! 💖)</p>

<blockquote>
“Simple Tools Make Complex Tasks Easy!”<br>
— <i>Auto Table Numbers</i>
</blockquote>