import React from 'react'
import titles from './Data/data'
import './Css/Titles.css'

const Titles = () => {
  return (
    <div className='cards-container'>
      {titles.map((item, index) => (
        <div className='card' key={index}>

          <h3 className='card-title'>{item.title}</h3>

          {/* NORMAL POINTS AS CARDS */}
          {Array.isArray(item.points) && typeof item.points[0] === "string" && (
            <>
              <div className="points-container">
                {item.points.map((point, i) => (
                  <div key={i} className="point-card">
                    {point}
                  </div>
                ))}
              </div>

              {/* SHOW IMAGE IF PROVIDED */}
              {item.image && (
                <img src={item.image} alt="" className="fallback-img" />
              )}
            </>
          )}

          {/* NESTED POINTS */}
          {Array.isArray(item.points) && typeof item.points[0] === "object" && (
            <div className='nested-section'>
              {item.points.map((sub, i) => (
                <div key={i} className='nested-card'>
                  <h4 className='subtitle'>{sub.subtitle}</h4>
                  <ul className='nested-points'>
                    {sub.details.map((detail, j) => (
                      <li key={j}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

        </div>
      ))}
    </div>
  )
}

export default Titles
