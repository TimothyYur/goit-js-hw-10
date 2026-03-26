import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';

import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const input = document.querySelector('input#datetime-picker');
const startBtn = document.querySelector('[data-start]');
const timerDisplay = {
  days: document.querySelector('[data-days]'),
  hours: document.querySelector('[data-hours]'),
  minutes: document.querySelector('[data-minutes]'),
  seconds: document.querySelector('[data-seconds]'),
};

let userSelectedDate;
let timerIntervalId = null;

function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor(((ms % day) % hour) / minute);
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}

function addLeadingZero(value) {
  return String(value).padStart(2, '0');
}

function updateTimerDisplay(timeObject) {
  timerDisplay.days.textContent = String(timeObject.days).padStart(2, '0');
  timerDisplay.hours.textContent = addLeadingZero(timeObject.hours);
  timerDisplay.minutes.textContent = addLeadingZero(timeObject.minutes);
  timerDisplay.seconds.textContent = addLeadingZero(timeObject.seconds);
}

function startTimer() {
  startBtn.disabled = true;
  input.disabled = true;

  timerIntervalId = setInterval(() => {
    const currentTime = new Date().getTime();
    const selectedTime = userSelectedDate.getTime();
    const timeRemaining = selectedTime - currentTime;

    if (timeRemaining <= 0) {
      clearInterval(timerIntervalId);
      updateTimerDisplay({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      input.disabled = false;
      return;
    }

    const timeObject = convertMs(timeRemaining);
    updateTimerDisplay(timeObject);
  }, 1000);
}

const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
    userSelectedDate = selectedDates[0];
    const currentTime = new Date().getTime();
    const selectedTime = userSelectedDate.getTime();

    if (selectedTime < currentTime) {
      iziToast.error({
        title: 'Error',
        message: 'Please choose a date in the future',
        position: 'topRight',
      });
      startBtn.disabled = true;
    } else {
      startBtn.disabled = false;
    }
  },
};

flatpickr(input, options);

startBtn.addEventListener('click', startTimer);

startBtn.disabled = true;
