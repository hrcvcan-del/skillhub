// Mark Staff Attendance: when opened from a Monthly Summary cell, scroll to
// that person's row and put the cursor in the first empty time box so a
// missed In/Out entry can be typed straight away.
(function () {
  var row = document.querySelector('tr[data-focus-row]');
  if (!row) return;
  row.scrollIntoView({ block: 'center' });
  var inputs = row.querySelectorAll('input[type="time"]');
  var target = Array.prototype.find.call(inputs, function (i) { return !i.value; }) || inputs[0];
  if (target) target.focus();
})();
