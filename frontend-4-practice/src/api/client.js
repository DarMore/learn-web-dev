export const fetchToday = () => fetch('/api/booking/today').then(res => res.json())

export const fetchSlots = ({ day, month, year }) =>
  fetch(`/api/slots?day=${day}&month=${month}&year=\${year}`)
    .then(res => res.json())
