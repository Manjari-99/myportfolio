/* Small touches for the portfolio: count-up numbers, the coffee counter, footer year. */
(function () {
	'use strict';

	var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* Footer year */
	var year = document.getElementById('year');
	if (year) year.textContent = new Date().getFullYear();

	/* Count-up numbers: animate once, when they scroll into view */
	var counters = document.querySelectorAll('.mj-count');
	function format(value, decimals) { return value.toFixed(decimals); }

	if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
		counters.forEach(function (el) {
			el.textContent = format(0, parseInt(el.getAttribute('data-decimals') || '0', 10));
		});

		var observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				var el = entry.target;
				observer.unobserve(el);

				var target = parseFloat(el.getAttribute('data-to'));
				var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
				var duration = 1400;
				var start = null;

				function step(ts) {
					if (start === null) start = ts;
					var t = Math.min((ts - start) / duration, 1);
					var eased = 1 - Math.pow(1 - t, 3);
					el.textContent = format(target * eased, decimals);
					if (t < 1) requestAnimationFrame(step);
					else el.textContent = format(target, decimals);
				}
				requestAnimationFrame(step);
			});
		}, { threshold: 0.6 });

		counters.forEach(function (el) { observer.observe(el); });
	}

	/* Coffee cup: each tap is a refill */
	var button = document.getElementById('coffee');
	var count = document.getElementById('coffee-count');
	var note = document.getElementById('coffee-note');
	if (button && count && note) {
		var notes = [
			'Tap the cup to refill',
			 'A solid start.',
			 'Refill accepted.',
			'The model is converging.',
			'Drift detected. Maybe try water?',
			'Okay, I can stop any time.',
			'Someone please take the mug.'
		];
		var cups = 0;
		button.addEventListener('click', function () {
			cups += 1;
			count.textContent = cups;
			note.textContent = notes[Math.min(cups, notes.length - 1)];
			button.classList.remove('is-pour');
			void button.offsetWidth; /* restart the animation */
			button.classList.add('is-pour');
		});
	}
})();
