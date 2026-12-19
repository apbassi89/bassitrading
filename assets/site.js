// Keep the copyright year current.
document.getElementById("year").textContent = new Date().getFullYear();

// Filter the parts tables as you type.
var filter = document.querySelector(".filter");
if (filter) {
	var rows = document.querySelectorAll(".content tbody tr");
	var empty = document.querySelector(".no-results");
	filter.addEventListener("input", function () {
		var q = filter.value.toLowerCase().replace(/\s+/g, "");
		var shown = 0;
		rows.forEach(function (row) {
			var match = row.textContent.toLowerCase().replace(/\s+/g, "").indexOf(q) !== -1;
			row.hidden = !match;
			if (match) shown++;
		});
		empty.hidden = shown > 0;
		// Hide a table, and the heading above it, once nothing in it matches.
		document.querySelectorAll(".content .table-wrap").forEach(function (wrap) {
			var none = !wrap.querySelector("tbody tr:not([hidden])");
			wrap.hidden = none;
			var h = wrap.previousElementSibling;
			if (h && h.tagName === "H2") h.hidden = none;
		});
	});
}
