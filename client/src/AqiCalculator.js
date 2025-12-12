import React, { useState } from 'react';
import axios from 'axios';

const AqiCalculator = () => {
    const [inputs, setInputs] = useState({ pm25: '', pm10: '' });
    const [result, setResult] = useState(null);

    // Генерація випадкових даних
    const handleGenerate = () => {
        const randomPm25 = (Math.random() * 145 + 5).toFixed(1);
        // PM10: від 10 до 200
        const randomPm10 = (Math.random() * 190 + 10).toFixed(1);

        setInputs({
            pm25: randomPm25,
            pm10: randomPm10
        });
        setResult(null);
    };

    const handleCalculate = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/aqi/calc', {
                pm25: Number(inputs.pm25),
                pm10: Number(inputs.pm10)
            });
            setResult(response.data.data);
        } catch (err) {
            alert('Помилка розрахунку');
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0', borderRadius: '8px', backgroundColor: '#fff' }}>
            <h3>🧮 Калькулятор Індексу Якості Повітря (AQI)</h3>

            <div style={{ marginBottom: '15px' }}>
                <p style={{ fontSize: '0.9em', color: '#666' }}>Введіть дані або згенеруйте випадкові:</p>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <input
                        type="number"
                        placeholder="PM2.5 (мкг/м³)"
                        value={inputs.pm25}
                        onChange={(e) => setInputs({...inputs, pm25: e.target.value})}
                        style={{ padding: '8px', width: '120px' }}
                    />
                    <input
                        type="number"
                        placeholder="PM10 (мкг/м³)"
                        value={inputs.pm10}
                        onChange={(e) => setInputs({...inputs, pm10: e.target.value})}
                        style={{ padding: '8px', width: '120px' }}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
                <button
                    onClick={handleCalculate}
                    style={{ background: '#007BFF', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Розрахувати
                </button>

                {/*КНОПКа*/}
                <button
                    onClick={handleGenerate}
                    style={{ background: '#6c757d', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer' }}
                >
                    🎲 Згенерувати дані
                </button>
            </div>

            {result && (
                <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderLeft: `6px solid ${result.color}`, borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    <h4 style={{ margin: '0 0 10px 0' }}>Результат аналізу:</h4>
                    <p style={{ fontSize: '1.2em' }}>
                        Загальний індекс AQI: <strong>{result.aqi}</strong>
                    </p>
                    <p style={{ fontSize: '1.2em' }}>
                        Категорія: <span style={{ color: result.color, fontWeight: 'bold', textTransform: 'uppercase' }}>{result.category}</span>
                    </p>

                    <div style={{ marginTop: '10px', fontSize: '0.9em' }}>
                        <strong>Деталі розрахунку:</strong>
                        <ul style={{ paddingLeft: '20px', marginTop: '5px' }}>
                            {Object.entries(result.subIndices).map(([key, val]) => (
                                <li key={key}>
                                    {key.toUpperCase()}: індекс {val}
                                    {val === result.aqi ? <b> (визначальний)</b> : ''}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AqiCalculator;