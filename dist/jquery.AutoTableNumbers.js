/**
 * Auto Table Numbers (jQuery) V1.0.0
 * ---------------------------------------------------------------------------
 * Automatically Numbers Table Rows With:
 * - BOLD Styling
 * - Leading Zeros
 * - Language Switching (English / Persian-Arabic)
 * - Direction Control (Ascending / Descending)
 * ---------------------------------------------------------------------------
 * USAGE:
 * $('#MyTable').AutoTableNumbers();
 *              - OR -
 * $('#MyTable').AutoTableNumbers({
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

(function ($) {
	$.fn.AutoTableNumbers = function (OPTIONS) {
		// DEFAULT Settings
		var Settings = $.extend({
			column: 0,
			start: 1,
			selector: 'tbody tr:visible',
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

		return this.each(function () {
			var $Table = $(this);
			var $Rows = $Table.find(Settings.selector);
			var TotalRows = $Rows.length;

			$Rows.each(function (Index) {
				var $Cell = $(this).find('td').eq(Settings.column);
				var $CurrentNumber;

				// --- Direction Logic ---
				if (Settings.direction.toLowerCase() === 'descending') {
					$CurrentNumber = Settings.start + (TotalRows - Index - 1);
				} else {
					$CurrentNumber = Settings.start + Index;
				}

				// --- Add Leading Zero ---
				if (Settings.zero && $CurrentNumber < 10) {
					$CurrentNumber = '0' + $CurrentNumber;
				}

				// --- Language Conversion ---
				var $DisplayNumber;
				switch (Settings.language.toLowerCase()) {
					case 'fa':
					case 'ar':
						$DisplayNumber = ToPersianNumber($CurrentNumber);
						break;
					default:
						$DisplayNumber = ToEnglishNumber($CurrentNumber);
						break;
				}

				// --- Apply BOLD Styling ---
				if (Settings.bold) {
					$Cell.html('<b>' + $DisplayNumber + '</b>');
				} else {
					$Cell.text($DisplayNumber);
				}
			});
		});
	};
})(jQuery);