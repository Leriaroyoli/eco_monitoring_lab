import React from 'react';
import './App.css';
import AirQualityTable from './AirQualityTable';
import AqiCalculator from './AqiCalculator';

function App() {
    return (
        <div className="App">
            <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
                <h1 style={{ textAlign: 'center' }}>Система екологічного моніторингу</h1>

                {/*калькулятор*/}
                <AqiCalculator />

                <hr style={{ margin: '40px 0', border: '1px solid #eee' }} />

                {/* таблиця */}
                <AirQualityTable />
            </div>
        </div>
    );
}

export default App;
