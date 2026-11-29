/* Careers page: filter openings by experience and department */
(function () {
  var form = document.getElementById('jobFilter');
  if (!form) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll('#jobList .job'));
  var countEl = document.getElementById('jobCount');
  var foundEl = document.getElementById('jobFound');
  var emptyEl = document.getElementById('jobEmpty');
  var fMin = document.getElementById('fMin');
  var fMax = document.getElementById('fMax');
  var fDept = document.getElementById('fDept');

  function apply() {
    var min = fMin.value === '' ? null : +fMin.value;
    var max = fMax.value === '' ? null : +fMax.value;
    var dept = fDept.value;
    var total = 0;
    cards.forEach(function (c) {
      var cMin = +c.dataset.min, cMax = +c.dataset.max;
      // show when the job's experience range overlaps the chosen range
      var ok = (min === null || cMax >= min) && (max === null || cMin <= max) &&
               (!dept || c.dataset.dept === dept);
      c.hidden = !ok;
      if (ok) total += +c.dataset.openings;
    });
    countEl.textContent = total;
    foundEl.lastChild.nodeValue = total === 1 ? ' Job Found' : ' Jobs Found';
    emptyEl.hidden = total !== 0;
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); apply(); });
  form.addEventListener('reset', function () { setTimeout(apply, 0); });
  [fMin, fMax, fDept].forEach(function (el) { el.addEventListener('change', apply); });

  // tabs bar: highlight the section in view
  var links = Array.prototype.slice.call(document.querySelectorAll('.tabs-bar a'));
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      links.forEach(function (l) { l.classList.remove('on'); });
      a.classList.add('on');
    });
  });
})();
