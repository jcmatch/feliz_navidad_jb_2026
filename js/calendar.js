(function () {
	var STORAGE_KEY = "jb-advent-2026";
	var lines = [
		"I love you so much, Janet, and I fucking love how true it is.",
		"Your yassss is the bravest yes I know, and I love you for it.",
		"I love you under the rain and under the sun.",
		"Siempre: I love you in Hong Kong, in Ireland, and in whatever country we are in.",
		"One message from you and the whole day stands up straighter, and I love you for that.",
		"Thank you for being you, next to me.",
		"I love you increíble much.",
		"I loved you more at the top of Croagh Patrick, where you climbed like it was nothing.",
		"I love that we are two saps, and that we both mean it.",
		"Everything is mutual, Janet, and I love you for wanting it that way.",
		"I love you when the phone lights up and it is you.",
		"I love the socks, the surprises, and the wonderful things you keep making for us.",
		"I love that you stood beside redLapa as if the dream was yours too. Now, your Lapa is in the air",
		"I already love you in South Korea, saying yes to the next city with me.",
		"I love how you look in everything, and that you are still entirely you.",
		"We said it on the eighteenth of March, and I have loved you out loud ever since and before that.",
		"I love you playful, already jumping, already sure of us.",
		"I love your yassss, stretched out long, because it sounds like us.",
		"I love you in the rush of the day and in the long talk that ends it.",
		"Thank you for letting me into your world, where loving you is the easy part.",
		"I love you on the rooftop, where we decided to be sappies on purpose, even with the security cams.",
		"I love the life we made from Ireland, Costa Rica, and this city together.",
		"I am so grateful for you, Janet, in plain words that are still the truest ones.",
		"It is Christmas, wonderful Janet Brooks, and I love you, siempre."
	];

	var doorsEl = document.querySelector("[data-doors]");
	var statusEl = document.querySelector("[data-status]");

	function dayStart(date) {
		return new Date(date.getFullYear(), date.getMonth(), date.getDate());
	}

	function doorDate(day) {
		return new Date(2026, 11, day);
	}

	function todayStart() {
		return dayStart(new Date());
	}

	function readOpened() {
		try {
			var raw = localStorage.getItem(STORAGE_KEY);
			var parsed = raw ? JSON.parse(raw) : [];
			if (!Array.isArray(parsed)) {
				return [];
			}
			return parsed.filter(function (day) {
				return day >= 1 && day <= 24;
			});
		} catch (error) {
			return [];
		}
	}

	function writeOpened(days) {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
		} catch (error) {
			return;
		}
	}

	var opened = readOpened();

	function isOpen(day) {
		return opened.indexOf(day) !== -1 && doorDate(day).getTime() <= todayStart().getTime();
	}

	function isLocked(day) {
		return doorDate(day).getTime() > todayStart().getTime();
	}

	function ordinal(day) {
		return day + " December";
	}

	function paintStatus(note) {
		if (note) {
			statusEl.textContent = note;
			return;
		}
		var today = todayStart();
		var first = doorDate(1);
		var last = doorDate(24);
		if (today < first) {
			statusEl.textContent = "None of these open yet. The first door is 1 December 2026.";
			return;
		}
		var count = opened.filter(function (day) {
			return !isLocked(day);
		}).length;
		var kept = " On this computer, the ones you open stay open.";
		if (today > last) {
			statusEl.textContent = "All twenty-four doors are yours." + kept;
			return;
		}
		if (count === 0) {
			statusEl.textContent = "Open any door from 1 December up to today." + kept;
			return;
		}
		statusEl.textContent = "You have opened " + count + (count === 1 ? " door." : " doors.") + kept;
	}

	var marks = {
		2: '<svg viewBox="0 0 24 24"><path fill="#b8893d" d="M10.5 10h3v9h-3z"/><path fill="#c4452d" d="M12 2.5c1.4 2.4 2.6 3.8 2.6 5.5a2.6 2.6 0 1 1-5.2 0C9.4 6.3 10.6 4.9 12 2.5z"/><path fill="#e2a30b" d="M12 5c.7 1.1 1.2 1.8 1.2 2.6a1.2 1.2 0 1 1-2.4 0C10.8 6.8 11.3 6.1 12 5z"/></svg>',
		4: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2" fill="#d6e04a"/><path d="M5.8 8.2c2.8 1.2 4.8 3.8 5.2 7.2M18.2 8.2c-2.8 1.2-4.8 3.8-5.2 7.2" fill="none" stroke="#fbf8f2" stroke-width="1.5" stroke-linecap="round"/></svg>',
		5: '<svg viewBox="0 0 24 24"><circle cx="7" cy="16.5" r="2.3" fill="none" stroke="#0e4d3a" stroke-width="1.7"/><circle cx="17" cy="16.5" r="2.3" fill="none" stroke="#0e4d3a" stroke-width="1.7"/><path d="M8.6 15.1 15.8 6.2M15.4 15.1 8.2 6.2" fill="none" stroke="#0e4d3a" stroke-width="1.7" stroke-linecap="round"/></svg>',
		6: '<svg viewBox="0 0 24 24"><rect x="2.5" y="6.5" width="19" height="11" rx="1.6" fill="#b8893d"/><circle cx="12" cy="12" r="2.5" fill="none" stroke="#fbf8f2" stroke-width="1.4"/></svg>',
		7: '<svg viewBox="0 0 24 24"><path fill="#c4452d" d="M12 20.2s-6.8-4.2-6.8-8.7a3.9 3.9 0 0 1 6.8-2.1 3.9 3.9 0 0 1 6.8 2.1c0 4.5-6.8 8.7-6.8 8.7z"/></svg>',
		10: '<svg viewBox="0 0 24 24"><path fill="#c4452d" d="M12 2c1.2 3.4 4.6 4.8 4.6 9.1A4.6 4.6 0 0 1 7.4 11c0-1.4.7-2.6 1.4-3.8C8 8.8 7.6 11 8.8 13.2 9.3 11 10.5 8.6 12 2z"/><path fill="#e2a30b" d="M12 10.2c.8 1.6 2 2.3 2 3.8a2 2 0 1 1-4 0c0-.8.4-1.4.8-2-.5 1-.2 2 .3 2.6.3-1.2.9-2.2.9-4.4z"/></svg>',
		12: '<svg viewBox="0 0 24 24"><path fill="#0e4d3a" d="M2.2 13.4 21.5 4.8l-6.6 14.2-2.2-5.1-4.2 2.4.3-3.8-6.6.9z"/></svg>',
		13: '<svg class="door-flag" viewBox="0 0 24 16"><rect width="8" height="16" fill="#0055A4"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#EF4135"/><rect width="24" height="16" fill="none" stroke="rgba(8,40,31,.28)" stroke-width="0.8"/></svg>',
		21: '<svg viewBox="0 0 24 24"><circle cx="8.6" cy="5.6" r="2.3" fill="#0e4d3a"/><path fill="#0e4d3a" d="M4.4 20v-5.4A3.3 3.3 0 0 1 7.7 11.3h1.8a3.3 3.3 0 0 1 3.3 3.3V20H4.4z"/><circle cx="16.8" cy="9.2" r="1.7" fill="#c4452d"/><path fill="#c4452d" d="M13.8 20v-3.5a2.4 2.4 0 0 1 2.4-2.4h1.2a2.4 2.4 0 0 1 2.4 2.4V20h-6z"/></svg>',
		24: '<svg viewBox="0 0 24 24"><path fill="#e2a30b" d="M12 1.6 13.1 4h-2.2L12 1.6z"/><path fill="#0e4d3a" d="M12 4.2 7.2 11h2.6L6.2 17h11.6L14.2 11h2.6L12 4.2z"/><rect x="10.8" y="17" width="2.4" height="3.2" fill="#b8893d"/></svg>'
	};

	function doorHead(day, label) {
		var head = document.createElement("span");
		head.className = "door-head";
		var number = document.createElement("span");
		number.className = "door-num";
		number.textContent = label;
		head.appendChild(number);
		if (marks[day]) {
			var icon = document.createElement("span");
			icon.className = "door-icon";
			icon.setAttribute("aria-hidden", "true");
			icon.innerHTML = marks[day];
			head.appendChild(icon);
		}
		return head;
	}

	function render(focusDay) {
		doorsEl.innerHTML = "";
		for (var day = 1; day <= 24; day += 1) {
			var button = document.createElement("button");
			button.type = "button";
			button.className = "door";
			button.setAttribute("data-day", String(day));
			var meta = document.createElement("span");
			meta.className = "door-meta";
			if (isLocked(day)) {
				button.classList.add("is-locked");
				button.setAttribute("aria-disabled", "true");
				meta.textContent = "Tranquila, not yet";
				button.setAttribute("aria-label", ordinal(day) + ". Tranquila, not yet");
				button.appendChild(doorHead(day, String(day)));
				button.appendChild(meta);
			} else if (isOpen(day)) {
				button.classList.add("is-open");
				var line = document.createElement("p");
				line.className = "door-line";
				line.textContent = lines[day - 1];
				button.setAttribute("aria-label", ordinal(day) + ". " + lines[day - 1]);
				button.appendChild(doorHead(day, ordinal(day)));
				button.appendChild(line);
			} else {
				if (doorDate(day).getTime() === todayStart().getTime()) {
					button.classList.add("is-today");
					meta.textContent = "Okay, now you can open it";
					button.setAttribute("aria-label", ordinal(day) + ". Okay, now you can open it");
				} else {
					meta.textContent = "Open";
					button.setAttribute("aria-label", "Open " + ordinal(day));
				}
				button.appendChild(doorHead(day, String(day)));
				button.appendChild(meta);
			}
			doorsEl.appendChild(button);
		}
		if (focusDay) {
			var again = doorsEl.querySelector('[data-day="' + focusDay + '"]');
			if (again) {
				again.focus();
			}
		}
		paintStatus();
	}

	doorsEl.addEventListener("click", function (event) {
		var button = event.target.closest("button");
		if (!button || !doorsEl.contains(button)) {
			return;
		}
		var day = Number(button.getAttribute("data-day"));
		if (isLocked(day)) {
			paintStatus("This one opens on " + ordinal(day) + ".");
			return;
		}
		if (opened.indexOf(day) === -1) {
			opened.push(day);
			opened.sort(function (a, b) {
				return a - b;
			});
			writeOpened(opened);
		}
		render(day);
	});

	render();
})();
