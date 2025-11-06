const reminderText = document.getElementById("reminderText");
const reminderArabic = document.getElementById("reminderArabic");
const nextBtn = document.getElementById("nextBtn");
const todayDate = document.getElementById("todayDate");

const reminders = [
  {
    arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    text: "নিশ্চয়ই কষ্টের সাথেই স্বস্তি আছে। (সূরা ইনশিরাহ ৯৬:৬)",
  },
  {
    arabic: "اللّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ",
    text: "আল্লাহ আসমান ও জমিনের আলো। (সূরা নূর ২৪:৩৫)",
  },
  {
    arabic: "مَن تَوَكَّلَ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
    text: "যে আল্লাহর উপর ভরসা করে, আল্লাহই তার জন্য যথেষ্ট। (সূরা তালাক ৬৫:৩)",
  },
];

function showRandomReminder() {
  const randomIndex = Math.floor(Math.random() * reminders.length);
  const reminder = reminders[randomIndex];
  reminderArabic.textContent = reminder.arabic;
  reminderText.textContent = reminder.text;
}

nextBtn.addEventListener("click", showRandomReminder);
showRandomReminder();

//Namzer Time

const prayerTimes = {
  fajr: "4:45 AM",
  dhuhr: "12:30 PM",
  asr: "4:15 PM",
  maghrib: "5:25 PM",
  isha: "8:30 PM",
};

function showPrayerTimes() {
  document.getElementById("fajrTime").textContent = prayerTimes.fajr;
  document.getElementById("dhuhrTime").textContent = prayerTimes.dhuhr;
  document.getElementById("asrTime").textContent = prayerTimes.asr;
  document.getElementById("maghribTime").textContent = prayerTimes.maghrib;
  document.getElementById("ishaTime").textContent = prayerTimes.isha;
}

showPrayerTimes();

nextBtn.addEventListener("click", () => {
  console.log("New reminder shown!");
});

//arabic font
function showRandomReminder() {
  reminderArabic.style.opacity = 0;

  setTimeout(() => {
    const randomIndex = Math.floor(Math.random() * reminders.length);
    const reminder = reminders[randomIndex];
    reminderArabic.textContent = reminder.arabic;
    reminderText.textContent = reminder.text;
    reminderArabic.style.opacity = 1;
  }, 200);
}

//date
const today = new Date();
const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
};
todayDate.textContent = today.toLocaleDateString("bn-BD", options);
