import type { carFetchType, carType } from "../utils/global";

const carURL = "http://localhost:3000/cars/";

export const addCar = async (body: carType) => {
    const res = await fetch(carURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });
    return res.ok;
}

export const fetchAllCars = async () => {
    const res = await fetch(carURL);
    return await res.json();
}

export const deleteCar = async (id: string) => {
    const res = await fetch(carURL + id, { method: "DELETE" });
    return res.ok;
}

export const fetchSingleCar = async (id: string) => {
    const res = await fetch(carURL + id, { method: "GET" });
    return await res.json();
}

export const updateCar = async (body: carFetchType) => {
    const res = await fetch(carURL + body.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });
    return res.ok;
}
