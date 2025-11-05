/**
 * Auto Table Numbers (Pure JavaScript) V1.0.0
 * ---------------------------------------------------------------------------
 * Automatically Numbers Table Rows With:
 * - BOLD Styling
 * - Leading Zeros
 * - Language Switching (English / Persian-Arabic)
 * - Direction Control (Ascending / Descending)
 * ---------------------------------------------------------------------------
 * USAGE:
 * AutoTableNumbers('#MyTable');
 *             - OR -
 * AutoTableNumbers('#MyTable', {
 *		column: 1,
 * 		start: 10,
 *		bold: true,
 *		zero: true,
 *		language: 'fa',
 *		direction: 'descending'
 * });
 * ---------------------------------------------------------------------------
 * OPTIONS:
 *   column      - Index Of The Column To Display Row Numbers (DEFAULT: 0)
 *   start       - Starting Number (DEFAULT: 1)
 *   selector    - Row Selector (DEFAULT: 'tbody tr')
 *   bold        - IF TRUE, Numbers Will Be BOLD (DEFAULT: FALSE)
 *   zero        - IF TRUE, Adds Zero To Single-Digit Numbers (DEFAULT: FALSE)
 *   language    - 'en' OR 'fa'/'ar' (DEFAULT: 'en')
 *   direction   - 'ascending' OR 'descending' (DEFAULT: 'ascending')
 * ---------------------------------------------------------------------------
 * AUTHOR: ArAsH
 * LICENSE: MIT
**/

function AutoTableNumbers(SELECTOR, OPTIONS = {}) {
	// DEFAULT Settings
	var Settings = Object.assign({
		column: 0,
		start: 1,
		selector: 'tbody tr',
		bold: false,
		zero: false,
		language: 'en',
		direction: 'ascending'
	}, OPTIONS);

	// --- Helper: Convert Digits To Persian/Arabic Function ---
	function ToPersianNumber(NUMBER) {
		return NUMBER.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹' [d]);
	}

	// --- Helper: Convert Digits To English Function ---
	function ToEnglishNumber(NUMBER) {
		return NUMBER.toString().replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
	}

	document.querySelectorAll(SELECTOR).forEach(Table => {
		var Rows = Table.querySelectorAll(Settings.selector);
		var TotalRows = Rows.length;

		Rows.forEach((Row, Index) => {
			var Cells = Row.querySelectorAll('td');
			if (Cells.length <= Settings.column) return;
			var Cell = Cells[Settings.column];
			var CurrentNumber;

			// --- Direction Logic ---
			if (Settings.direction.toLowerCase() === 'descending') {
				CurrentNumber = Settings.start + (TotalRows - Index - 1);
			} else {
				CurrentNumber = Settings.start + Index;
			}

			// --- Add Leading Zero ---
			if (Settings.zero && CurrentNumber < 10) {
				CurrentNumber = '0' + CurrentNumber;
			}

			// --- Language Conversion ---
			var DisplayNumber;
			switch (Settings.language.toLowerCase()) {
				case 'fa':
				case 'ar':
					DisplayNumber = ToPersianNumber(CurrentNumber);
					break;
				default:
					DisplayNumber = ToEnglishNumber(CurrentNumber);
					break;
			}

			// --- Apply BOLD Styling ---
			if (Settings.bold) {
				Cell.innerHTML = `<b>${DisplayNumber}</b>`;
			} else {
				Cell.textContent = DisplayNumber;
			}
		});
	});
}