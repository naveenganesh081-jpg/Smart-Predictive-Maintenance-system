export default function PredictiveMaintenanceDashboard() {
  const stats = [
    { title: 'Total Machines', value: '1,000+' },
    { title: 'Prediction Accuracy', value: '98%' },
    { title: 'Hazards Detected', value: '27' },
    { title: 'Safe Machines', value: '973' },
  ];

  const recentPredictions = [
    {
      machine: 'Machine A12',
      status: 'Safe',
      temp: '298 K',
      vibration: 'Normal',
    },
    {
      machine: 'Machine B07',
      status: 'Hazard',
      temp: '325 K',
      vibration: 'High',
    },
    {
      machine: 'Machine C21',
      status: 'Safe',
      temp: '301 K',
      vibration: 'Normal',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">
              Predictive Maintenance System
            </h1>
            <p className="text-gray-500 mt-2 text-lg">
              Machine Failure Prediction using Machine Learning
            </p>
          </div>

          <button className="mt-4 md:mt-0 bg-black text-white px-6 py-3 rounded-2xl text-lg hover:scale-105 transition">
            Generate Report
          </button>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h2 className="text-gray-500 text-lg">{item.title}</h2>
              <p className="text-4xl font-bold mt-3 text-gray-800">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Prediction Form */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Machine Input Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Air Temperature"
                className="p-3 border rounded-2xl outline-none"
              />

              <input
                type="number"
                placeholder="Process Temperature"
                className="p-3 border rounded-2xl outline-none"
              />

              <input
                type="number"
                placeholder="Rotational Speed"
                className="p-3 border rounded-2xl outline-none"
              />

              <input
                type="number"
                placeholder="Torque"
                className="p-3 border rounded-2xl outline-none"
              />

              <input
                type="number"
                placeholder="Tool Wear"
                className="p-3 border rounded-2xl outline-none"
              />
            </div>

            <button className="w-full mt-6 bg-black text-white py-3 rounded-2xl text-lg hover:scale-105 transition">
              Predict Machine Condition
            </button>
          </div>

          {/* Result Card */}
          <div className="bg-white rounded-3xl shadow-lg p-6 flex flex-col justify-center items-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Prediction Result
            </h2>

            <div className="w-40 h-40 rounded-full bg-green-100 flex items-center justify-center text-3xl font-bold text-green-700">
              SAFE
            </div>

            <p className="text-gray-500 text-lg mt-5 text-center">
              Machine is running in safe condition.
            </p>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-gray-800">
              Recent Predictions
            </h2>

            <input
              type="text"
              placeholder="Search Machine"
              className="border p-2 rounded-xl outline-none"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-4">Machine</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Temperature</th>
                  <th className="p-4">Vibration</th>
                </tr>
              </thead>

              <tbody>
                {recentPredictions.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-4 font-medium">{item.machine}</td>
                    <td className="p-4">
                      <span
                        className={`px-4 py-1 rounded-full text-sm font-semibold ${
                          item.status === 'Safe'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4">{item.temp}</td>
                    <td className="p-4">{item.vibration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
