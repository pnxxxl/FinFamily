import { useEffect, useState } from "react";
import DonutChart from "../components/Charts/DonutChart";
import LineTrendChart from "../components/Charts/LineTrendChart";
import { api } from "../api/client";
import { formatCurrency } from "../utils/format";

export default function Reports() {
  const [period, setPeriod] = useState("month");
  const [dataType, setDataType] = useState("both");
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    api.analytics(period, dataType).then(setAnalytics);
  }, [period, dataType]);

  function downloadCsv() {
    const rows = analytics?.timeline || [];
    const csv = ["Период,Доходы,Расходы,Разница", ...rows.map((row) => `${row.period},${row.income},${row.expense},${row.difference}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `finfamily-${period}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const categories = (analytics?.categories || []).map((item) => ({
    name: item.category__name,
    total: Number(item.total),
  }));

  return (
    <div className="page-grid">
      <section className="panel">
        <div className="section-head spread">
          <div>
            <div className="eyebrow">Аналитика</div>
            <h1>Отчёты и визуализация</h1>
          </div>
          <button className="ghost-btn" onClick={downloadCsv}>Скачать CSV</button>
        </div>

        <div className="toolbar">
          <div className="segmented">
            <button className={period === "week" ? "active" : ""} onClick={() => setPeriod("week")}>Неделя</button>
            <button className={period === "month" ? "active" : ""} onClick={() => setPeriod("month")}>Месяц</button>
            <button className={period === "year" ? "active" : ""} onClick={() => setPeriod("year")}>Год</button>
            <button>Произвольный</button>
          </div>
          <div className="segmented">
            <button className={dataType === "expense" ? "active" : ""} onClick={() => setDataType("expense")}>Расходы</button>
            <button className={dataType === "income" ? "active" : ""} onClick={() => setDataType("income")}>Доходы</button>
            <button className={dataType === "both" ? "active" : ""} onClick={() => setDataType("both")}>Вместе</button>
          </div>
        </div>
      </section>

      <section className="content-grid two-columns">
        <div className="panel">
          <div className="section-head"><h2>Расходы по категориям</h2></div>
          <DonutChart data={categories.length ? categories : [{ name: "Нет данных", total: 1 }]} />
        </div>
        <div className="panel">
          <div className="section-head"><h2>Динамика</h2></div>
          <LineTrendChart data={analytics?.timeline || []} mode={dataType} />
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <h2>Детализация</h2>
        </div>
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Период</th>
                <th>Доходы</th>
                <th>Расходы</th>
                <th>Разница</th>
              </tr>
            </thead>
            <tbody>
              {(analytics?.timeline || []).map((row) => (
                <tr key={row.period}>
                  <td>{row.period}</td>
                  <td>{formatCurrency(row.income)}</td>
                  <td>{formatCurrency(row.expense)}</td>
                  <td>{formatCurrency(row.difference)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="report-note">
          Расходы изменились на {analytics?.comparison || 0}% по сравнению с прошлым аналогичным периодом.
        </p>
      </section>
    </div>
  );
}
