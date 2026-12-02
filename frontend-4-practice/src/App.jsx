import { useEffect, useState } from "react";
import { fetchToday, fetchSlots } from "./api";
import Header from "./components/Header";
import Steps from "./components/Steps";
import Footer from "./components/Footer";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import BookingBottomBar from "./components/BookingBottomBar";

function App() {
  const [today, setToday] = useState(null);
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState(null);

  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);

  const [slots, setSlots] = useState(new Array());
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);

  const [selectedTime, setSelectedTime] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setTodayLoading(true);
        setTodayError(null);
        const data = await fetchToday();
        setToday(data);
        setYear(data.year);
        setMonth(data.month);
        setSelectedDay(data.day);
      } catch (err) {
        setTodayError(err.message);
      } finally {
        setTodayLoading(false);
      }
    }
    load();
  }, new Array());

  useEffect(() => {
    if (year === null || month === null || selectedDay === null) {
      return;
    }
    const date = { day: selectedDay, month: month, year: year };

    async function load() {
      try {
        setSlotsLoading(true);
        setSlotsError(null);
        setSlots(new Array());
        const data = await fetchSlots(date);
        if (
          data.date.day === selectedDay &&
          data.date.month === month &&
          data.date.year === year
        ) {
          setSlots(data.slots);
        }
      } catch (err) {
        setSlotsError(err.message);
      } finally {
        setSlotsLoading(false);
      }
    }
    load();
  }, [selectedDay, month, year]);

  function handleDayClick(cell) {
    setSelectedDay(cell.day);
    setSelectedTime(null);
  }

  function handlePrevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
    setSelectedDay(null);
    setSelectedTime(null);
    setSlots(new Array());
  }

  function handleNextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
    setSelectedDay(null);
    setSelectedTime(null);
    setSlots(new Array());
  }

  function handleTimeClick(slot) {
    setSelectedTime(slot.time);
  }

  if (todayLoading) {
    return (
      <div className="page">
        <main className="main">
          <p className="time-empty">Загрузка…</p>
        </main>
      </div>
    );
  }

  if (todayError) {
    return (
      <div className="page">
        <main className="main">
          <p className="time-empty">
            Не удалось загрузить данные: {todayError}
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="page">
      <Header />
      <Steps />
      <main className="main">
        <h1 className="page-title">Выбор даты и времени</h1>

        <div className="panels">
          <Calendar
            year={year}
            month={month}
            today={today}
            selectedDay={selectedDay}
            onDayClick={handleDayClick}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
          />
          <TimeSlots
            slots={slots}
            slotsLoading={slotsLoading}
            slotsError={slotsError}
            selectedTime={selectedTime}
            onTimeClick={handleTimeClick}
          />
        </div>

        <BookingBottomBar
          selectedDay={selectedDay}
          month={month}
          year={year}
          selectedTime={selectedTime}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
