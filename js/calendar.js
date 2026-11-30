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

	function render(focusDay) {
		doorsEl.innerHTML = "";
		for (var day = 1; day <= 24; day += 1) {
			var button = document.createElement("button");
			button.type = "button";
			button.className = "door";
			button.setAttribute("data-day", String(day));
			var number = document.createElement("span");
			number.className = "door-num";
			var meta = document.createElement("span");
			meta.className = "door-meta";
			if (isLocked(day)) {
				button.classList.add("is-locked");
				button.setAttribute("aria-disabled", "true");
				number.textContent = String(day);
				meta.textContent = "Tranquila, not yet";
				button.setAttribute("aria-label", ordinal(day) + ". Tranquila, not yet");
				button.appendChild(number);
				button.appendChild(meta);
			} else if (isOpen(day)) {
				button.classList.add("is-open");
				number.textContent = ordinal(day);
				var line = document.createElement("p");
				line.className = "door-line";
				line.textContent = lines[day - 1];
				button.setAttribute("aria-label", ordinal(day) + ". " + lines[day - 1]);
				button.appendChild(number);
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
				number.textContent = String(day);
				button.appendChild(number);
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
