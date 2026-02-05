import React from 'react'
import "./Cta.scss"
import ctaApi from './Cta'
function Cta() {
  return (
    <div className="cta-container">
      {ctaApi.map((ctaApi) =>
        <div className="cta-box" key={ctaApi.id}>
          <div className="cta-card-img">
            {ctaApi.ctaApiCardBrown.map((ctaApiCardBrown) =>
              <img src={ctaApiCardBrown.ctaApiBtnIcon} alt="" key={ctaApiCardBrown.ctaApiBtnIcon} />
            )}
          </div>
          {ctaApi.ctaApiTeachingCard.map((ctaApiTeachingCard) =>
            <div className="cta-card-item" key={ctaApiTeachingCard.id}>
              <h1>{ctaApiTeachingCard.ctaApiTeacingTitle}</h1>
              <div className="cta-card-item-con">

                {ctaApiTeachingCard.ctaApiNum.map((ctaApiNum) =>
                  <div className="cta-card-item-box" key={ctaApiNum.id}>
                    <div className="cta-card-item-num-box" style={{ backgroundColor: ctaApiNum.backColor }}>
                      <p style={{ color: ctaApiNum.numColor }}>{ctaApiNum.textNum}</p>
                    </div>
                    <p>{ctaApiNum.text}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Cta