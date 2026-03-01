import React, { useMemo } from 'react'
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, Trophy, Zap } from 'lucide-react'

export default function Stats() {
  // Генерируем примерные данные за последние 8 недель
  const weeklyData = useMemo(() => [
    { week: 'Неделя 1', completed: 5 },
    { week: 'Неделя 2', completed: 6 },
    { week: 'Неделя 3', completed: 4 },
    { week: 'Неделя 4', completed: 7 },
    { week: 'Неделя 5', completed: 6 },
    { week: 'Неделя 6', completed: 5 },
    { week: 'Неделя 7', completed: 7 },
    { week: 'Неделя 8', completed: 6 },
  ], [])

  const progressData = useMemo(() => [
    { name: 'Завершено', value: 65, fill: '#ff2a2a' },
    { name: 'Осталось', value: 35, fill: 'rgba(255, 42, 42, 0.2)' },
  ], [])

  const avgCompleted = useMemo(() => 
    Math.round(weeklyData.reduce((sum, w) => sum + w.completed, 0) / weeklyData.length),
    [weeklyData]
  )

  return (
    <>
      <section className="section" aria-label="Общая статистика">
        <div className="section__head">
          <div>
            <h2 className="section__title">
              <TrendingUp size={20} />
              Общая статистика
            </h2>
            <div className="section__sub">Прогресс и динамика за все время</div>
          </div>
          <div className="pill">Аналитика</div>
        </div>

        <div className="section__body">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-card__icon">📊</div>
              <div className="stat-card__title">Среднее за неделю</div>
              <div className="stat-card__value">{avgCompleted}/7</div>
              <div className="stat-card__sub">дней завершено</div>
            </div>

            <div className="stat-card">
              <div className="stat-card__icon">🔥</div>
              <div className="stat-card__title">Лучшая неделя</div>
              <div className="stat-card__value">7/7</div>
              <div className="stat-card__sub">дней подряд</div>
            </div>

            <div className="stat-card">
              <div className="stat-card__icon">⚡</div>
              <div className="stat-card__title">Общий прогресс</div>
              <div className="stat-card__value">65%</div>
              <div className="stat-card__sub">от всех целей</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="График недель">
        <div className="section__head">
          <div>
            <h2 className="section__title">
              <TrendingUp size={20} />
              График недель
            </h2>
            <div className="section__sub">Дни завершения по неделям</div>
          </div>
          <div className="pill">8 недель</div>
        </div>

        <div className="section__body">
          <div style={{width: '100%', height: '300px'}}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.1)" />
                <XAxis dataKey="week" stroke="rgba(233,238,247,.6)" />
                <YAxis stroke="rgba(233,238,247,.6)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,.8)',
                    border: '1px solid rgba(255,42,42,.3)',
                    borderRadius: '8px'
                  }}
                  labelStyle={{color: 'rgba(233,238,247,.9)'}}
                />
                <Bar dataKey="completed" fill="#ff2a2a" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Линейный график">
        <div className="section__head">
          <div>
            <h2 className="section__title">
              <Trophy size={20} />
              Тренд прогресса
            </h2>
            <div className="section__sub">Наглядный прогресс</div>
          </div>
          <div className="pill">Динамика</div>
        </div>

        <div className="section__body">
          <div style={{width: '100%', height: '250px'}}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.1)" />
                <XAxis dataKey="week" stroke="rgba(233,238,247,.6)" />
                <YAxis stroke="rgba(233,238,247,.6)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,.8)',
                    border: '1px solid rgba(255,42,42,.3)',
                    borderRadius: '8px'
                  }}
                  labelStyle={{color: 'rgba(233,238,247,.9)'}}
                />
                <Line 
                  type="monotone" 
                  dataKey="completed" 
                  stroke="#ff2a2a" 
                  strokeWidth={2}
                  dot={{fill: '#ff2a2a', r: 4}}
                  activeDot={{r: 6}}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Круговая диаграмма">
        <div className="section__head">
          <div>
            <h2 className="section__title">
              <Zap size={20} />
              Процент завершения
            </h2>
            <div className="section__sub">Окончание целей</div>
          </div>
          <div className="pill">Процент</div>
        </div>

        <div className="section__body">
          <div style={{width: '100%', height: '250px', display: 'flex', justifyContent: 'center'}}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={progressData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({name, value}) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {progressData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,.8)',
                    border: '1px solid rgba(255,42,42,.3)',
                    borderRadius: '8px'
                  }}
                  labelStyle={{color: 'rgba(233,238,247,.9)'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </>
  )
}
