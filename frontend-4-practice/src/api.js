const BASE_URL = "";

async function request(url) {
  const response = await fetch(BASE_URL + url);

  if (!response.ok) {
    throw new Error("Ошибка сети: " + response.status);
  }

  return response.json();
}

export async function fetchToday() {
  return request("/api/booking/today");
}

export async function fetchSlots(date) {
  const query =
    "day=" + date.day + "&month=" + date.month + "&year=" + date.year;

  return request("/api/slots?" + query);
}
