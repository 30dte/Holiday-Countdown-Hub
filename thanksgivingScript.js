const daysThanksgivingObject = document.getElementById('daysThanksgiving');
const hoursThanksgivingObject = document.getElementById('hoursThanksgiving');
const minutesThanksgivingObject = document.getElementById('minutesThanksgiving');
const secondsThanksgivingObject = document.getElementById('secondsThanksgiving');

// 4th Thursday of November in a given year
function thanksgivingOf(year) {
	const nov1 = new Date(year, 10, 1);                      // 10 = November
	const daysToFirstThursday = (4 - nov1.getDay() + 7) % 7; // Thursday = 4
	return new Date(year, 10, 1 + daysToFirstThursday + 21); // +21 = three more weeks
}

function nextThanksgiving() {
	const now = new Date();
	let target = thanksgivingOf(now.getFullYear());
	if (now > target) {
		target = thanksgivingOf(now.getFullYear() + 1);
	}
	return target;
}

function thanksgivingCountdown() {
	const totalThanksgivingSeconds = (nextThanksgiving() - new Date()) / 1000;

	const daysThanksgiving = Math.floor(totalThanksgivingSeconds / 3600 / 24);
	
	const hoursThanksgiving = Math.floor(totalThanksgivingSeconds / 3600) % 24;

	const minutesThanksgiving = Math.floor(totalThanksgivingSeconds / 60) % 60;

	const secondsThanksgiving = Math.floor(totalThanksgivingSeconds) % 60;

	daysThanksgivingObject.innerHTML = daysThanksgiving;
	hoursThanksgivingObject.innerHTML = hoursThanksgiving;
	minutesThanksgivingObject.innerHTML = minutesThanksgiving;
	secondsThanksgivingObject.innerHTML = secondsThanksgiving;	
}

thanksgivingCountdown();
setInterval(thanksgivingCountdown, 1000);