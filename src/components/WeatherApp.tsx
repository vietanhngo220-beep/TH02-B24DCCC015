import axios from "axios";
import { useState } from "react";

export default function WeatherApp() {
    const [city, setCity] = useState("");
    const [temp, setTemp] = useState("");
    const [desc, setDesc] = useState("");

    const getWeather = async () => {
        try {
            const res = await axios.get(`https://wttr.in/${city}?format=j1`);
            const info = res.data.current_condition[0];
            setTemp(info.temp_C);
            setDesc(info.weatherDesc[0].value);
        } catch {
            alert("Không tìm thấy thành phố!");
        }
    };

    return (
        <div>
            <h2>Bài 1: Ứng dụng thời tiết</h2>
            <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Nhập tên thành phố"
            />
            <button onClick={getWeather}>Xem</button>

            {temp && (
                <p>Nhiệt độ: {temp}°C - {desc}</p>
            )}
        </div>
    );
}
